class GestureCamera {
  constructor({ video, onGesture, onStatus, onState }) {
    this.video = video;
    this.onGesture = onGesture;
    this.onStatus = onStatus;
    this.onState = onState;
    this.stream = null;
    this.recognizer = null;
    this.frame = 0;
    this.lastFrameAt = 0;
    this.lastGesture = "";
    this.lastGestureAt = 0;
  }

  get active() {
    return Boolean(this.stream && this.recognizer);
  }

  async start() {
    if (this.stream) return;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      throw new Error("Камер зөвхөн HTTPS эсвэл localhost дээр ажиллана. Энэ сайтад камераа ашиглахгүйгээр mouse, keyboard-аар тоглож болно.");
    }

    this.onStatus("Камерын зөвшөөрөл хүлээж байна…");
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 12, max: 15 } }
    });

    try {
      this.video.srcObject = this.stream;
      await this.video.play();
      this.onStatus("MediaPipe ачаалж байна. Камерын дүрс энэ төхөөрөмжөөс гарахгүй…");
      const vision = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/vision_bundle.mjs");
      const fileset = await vision.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm");
      this.recognizer = await vision.GestureRecognizer.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
          delegate: "CPU"
        },
        runningMode: "VIDEO",
        numHands: 1,
        minHandDetectionConfidence: 0.45,
        minHandPresenceConfidence: 0.45,
        minTrackingConfidence: 0.45
      });
    } catch (error) {
      this.stop();
      throw error;
    }

    this.lastFrameAt = 0;
    this.lastGesture = "";
    this.onState(true);
    this.onStatus("Камер асаалттай. Дүрс хадгалагдахгүй, зөвхөн таны төхөөрөмж дээр боловсруулагдана.");
    this.frame = requestAnimationFrame((timestamp) => this.recognizeFrame(timestamp));
  }

  stop() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    if (this.recognizer) {
      try {
        this.recognizer.close();
      } catch (error) {
        console.warn("MediaPipe-ийн удирдлагыг хааж чадсангүй.", error);
      }
      this.recognizer = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.video) this.video.srcObject = null;
    this.onState(false);
  }

  recognizeFrame(timestamp) {
    if (!this.recognizer || !this.stream) return;
    if (this.video.readyState >= 2 && timestamp - this.lastFrameAt >= 180) {
      this.lastFrameAt = timestamp;
      try {
        const result = this.recognizer.recognizeForVideo(this.video, timestamp);
        const handDetected = Boolean(result.landmarks?.length);
        const gesture = result.gestures?.[0]?.[0];
        const categoryName = gesture?.categoryName;
        const name = categoryName && categoryName !== "None" && gesture.score >= 0.55 ? categoryName : "";
        const confidence = gesture ? ` (${Math.round(gesture.score * 100)}%)` : "";
        this.onStatus(name
          ? `Илэрсэн хөдөлгөөн: ${this.gestureName(name)}${confidence}.`
          : handDetected && categoryName && categoryName !== "None"
            ? `Гар илэрлээ, гэхдээ дохио сул байна: ${this.gestureName(categoryName)}${confidence}. Гараа камер луу харуулж, дохиогоо тод барина уу.`
            : handDetected
              ? "Гар илэрлээ. Дэмждэг дохионы нэгийг тод барина уу."
              : "Гар илрээгүй байна. Гараа камерын хүрээнд ойртуулж, гэрэл сайтай газар дохио үзүүлнэ үү.");
        if (name && (name !== this.lastGesture || timestamp - this.lastGestureAt > 1300)) {
          this.lastGesture = name;
          this.lastGestureAt = timestamp;
          this.onGesture(name);
        } else if (!name) {
          this.lastGesture = "";
        }
      } catch (error) {
        console.warn("Гарын хөдөлгөөнийг таньж чадсангүй.", error);
        this.stop();
        this.onStatus("Гарын хөдөлгөөнийг танихад алдаа гарлаа. Камерыг дахин асаах эсвэл гарын удирдлага ашиглана уу.", true);
        return;
      }
    }
    this.frame = requestAnimationFrame((nextTimestamp) => this.recognizeFrame(nextTimestamp));
  }

  gestureName(name) {
    return ({
      Pointing_Up: "УРАГШ / ДАРААГИЙН АЛХАМ",
      Victory: "ЗҮҮН ЭРГЭХ / ДЭЭШ ЗӨӨХ",
      Thumb_Down: "БАРУУН ЭРГЭХ",
      Thumb_Up: "ШАЛГАХ / АЛХМААР АЖИЛЛУУЛАХ",
      Open_Palm: "ҮСРЭХ",
      Closed_Fist: "ЗОГСООХ"
    })[name] || name;
  }
}
