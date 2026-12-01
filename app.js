const levels = [
  { name: "РОБОТЫН СТАНЦ", category: "ҮЙЛДЛИЙН ДАРААЛАЛ", title: "Алгог сэрээцгээе", hint: "Цэнэг оруулахгүйгээр түвшнийг шалгах, асаах хоёр боломжтой юу?", scene: "station" },
  { name: "ШУГАМАН ГҮҮР", category: "ШУГАМАН АЛГОРИТМ", title: "Гүүрээр нэг нэгээр гаръя", hint: "Нэг команд дараагийнхаа өмнө биелэх дарааллыг шалгаарай.", scene: "bridge" },
  { name: "САЛААЛСАН ОЙ", category: "САЛААЛСАН АЛГОРИТМ", title: "Нөхцөлөө шалгаад замаа сонго", hint: "Нөхцөл үнэн эсэхийг бодоод тохирох салааг сонгоорой.", scene: "forest" },
  { name: "САНСРЫН БУУДАЛ", category: "БАТАТГАЛ · ҮНЭЛГЭЭ", title: "Хөлгийг гэрт нь хүргэ", hint: "Асуултын нөхцөл, блок схемийн сумыг анхааралтай ажигла.", scene: "spaceport" }
];

const orderActions = [
  { id: "charger", label: "Цэнэглэгчийг холбох", icon: "ϟ" },
  { id: "check", label: "Цэнэгийг шалгах", icon: "◉" },
  { id: "power", label: "Роботыг асаах", icon: "⏻" }
];
const correctOrder = ["charger", "check", "power"];

const commandInfo = {
  forward: { label: "Урагш алхах", icon: "↑" },
  left: { label: "Зүүн эргэх", icon: "↶" },
  right: { label: "Баруун эргэх", icon: "↷" },
  jump: { label: "Үсрэх", icon: "⤒" },
  stop: { label: "Зогсох", icon: "■" }
};
const correctCommands = ["forward", "forward", "right", "forward", "jump", "stop"];

const branchTasks = [
  {
    condition: "Зам чөлөөтэй юу?",
    fact: "Энэ хэсгийн зам чөлөөтэй байна.",
    yes: "Урагш яв",
    no: "Өөр замаар яв",
    answer: "forward",
    explanation: "Зам чөлөөтэй учраас ТИЙМ салаагаар урагш явлаа."
  },
  {
    condition: "Алгод түлхүүр байна уу?",
    fact: "Алгод хаалганы түлхүүр алга.",
    yes: "Хаалгыг нээ",
    no: "Түлхүүр хай",
    answer: "search",
    explanation: "Түлхүүр байхгүй учраас ҮГҮЙ салаагаар түлхүүр хайхаар явлаа."
  }
];

const reviewQuestions = [
  {
    id: "review-order",
    topic: "Үйлдлийн дараалал",
    question: "Хөлөг хөөргөхдөө ямар дараалал зөв бэ?",
    options: ["Хөөрөх → хөдөлгүүр шалгах → цэнэг шалгах", "Хөдөлгүүр шалгах → цэнэг шалгах → хөөрөх", "Цэнэг шалгах → хөөрөх → хөдөлгүүр шалгах"],
    answer: 1,
    explanation: "Эхлээд хөдөлгүүр, дараа нь цэнэгээ шалгаад хөөрнө."
  },
  {
    id: "review-linear",
    topic: "Шугаман алгоритм",
    question: "Аль жишээ тушаалуудыг нөхцөл шалгалгүй, нэг нэгээр нь гүйцэтгэх вэ?",
    options: ["Хэрэв зам чөлөөтэй бол урагшлах", "Эхлэх → урагш алхах → зогсох", "Түлхүүр байвал хаалга нээх"],
    answer: 1,
    explanation: "Эхлэх, алхах, зогсох командууд дарааллаараа ажиллаж байна."
  },
  {
    id: "review-branch",
    topic: "Салаалсан алгоритм",
    question: "Салаалсан алгоритм ямар шинжтэй вэ?",
    options: ["Команд бүрийг ямар ч нөхцөлгүй нэг удаа ажиллуулна", "Нөхцөлийг шалгаад үр дүнгээс хамаарч үйлдэл сонгоно", "Ижил үйлдлийг үргэлж давтана"],
    answer: 1,
    explanation: "Нөхцөлийн үнэн эсэхээс хамаарч өөр өөр салаа сонгож байна."
  },
  {
    id: "review-flowchart",
    topic: "Блок схем",
    question: "Блок схемийн “Цэнэг хүрэлцэх үү?” нөхцөлд ТИЙМ салаа юу хийх вэ?",
    options: ["Хөлгийг хөөргөх", "Зайг цэнэглэх", "Хөдөлгүүрийг унтраах"],
    answer: 0,
    explanation: "Цэнэг хүрэлцвэл хөөрөх үйлдлийг сонгоно."
  },
  {
    id: "review-fix",
    topic: "Алдаатай алгоритмыг засах",
    question: "Алдаатай “Асаах → цэнэглэгч холбох → цэнэг шалгах” зааврыг яаж засах вэ?",
    options: ["Цэнэглэгч холбох → цэнэг шалгах → асаах", "Цэнэг шалгах → асаах → цэнэглэгч холбох", "Асаах → цэнэг шалгах → цэнэглэгч холбох"],
    answer: 0,
    explanation: "Эхлээд цэнэглэж, цэнэгээ шалгасны дараа асаана."
  },
  {
    id: "review-condition",
    topic: "Нөхцөлд тохирох үйлдэл",
    question: "Түлхүүр олдсон бол хаалттай хаалганы дэргэд юу хийх вэ?",
    options: ["Түлхүүр хайх", "Өөр зам сонгох", "Түлхүүрээр хаалгыг нээх"],
    answer: 2,
    explanation: "Түлхүүр байгаа нөхцөлд хаалгыг нээх салааг сонгоно."
  }
];

const screens = {
  intro: document.querySelector("#intro"),
  map: document.querySelector("#map"),
  lesson: document.querySelector("#lesson"),
  complete: document.querySelector("#complete")
};
const locations = [...document.querySelectorAll(".location")];
const robotElements = [...document.querySelectorAll("[data-robot]")];
const settings = { voice: true, sound: true };
const storageKey = "algo-quest-progress-v2";
const $ = (selector) => document.querySelector(selector);

function freshState() {
  return {
    playerName: "",
    startedAt: null,
    completedAt: null,
    currentLevel: 0,
    completedLevels: [],
    solvedTasks: [],
    xp: 0,
    attempts: 0,
    correctAnswers: 0,
    errors: [],
    levelStats: levels.map(() => ({ attempts: 0, correct: 0, errors: 0, stars: 0 })),
    assessment: {},
    draft: { order: ["power", "charger", "check"], orderSelection: 0, commands: [], commandSelection: -1, branchIndex: 0, reviewIndex: 0, reviewSelection: null }
  };
}

function restoreState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!stored || stored.version !== 2 || !stored.progress) return freshState();
    const restored = Object.assign(freshState(), stored.progress);
    restored.completedLevels = Array.isArray(restored.completedLevels) ? restored.completedLevels : [];
    restored.solvedTasks = Array.isArray(restored.solvedTasks) ? restored.solvedTasks : [];
    restored.errors = Array.isArray(restored.errors) ? restored.errors : [];
    restored.levelStats = levels.map((_, index) => Object.assign({ attempts: 0, correct: 0, errors: 0, stars: 0 }, restored.levelStats?.[index]));
    restored.assessment = restored.assessment || {};
    restored.draft = Object.assign(freshState().draft, restored.draft || {});
    return restored;
  } catch (error) {
    console.warn("Хадгалсан явцыг уншиж чадсангүй.", error);
    notify("Өмнөх явцыг уншихад алдаа гарлаа. Шинэ аялал эхлүүлж болно.");
    return freshState();
  }
}

let state = restoreState();
let typewriterTimer = 0;
let fullDialogue = "";
let simulationRunning = false;
let simulationCursor = 0;
let simulationRunToken = 0;
let sleepTimer = 0;
let suppressCommandClick = false;
const gestureCamera = new GestureCamera({
  video: $("#gesture-video"),
  onGesture: handleGesture,
  onStatus: cameraStatus,
  onState(active) {
    $("#camera-indicator").classList.toggle("camera-on", active);
    $("#camera-stop").disabled = !active;
    $("#camera-start").disabled = active;
  }
});

function notify(message) {
  let notice = $("#app-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "app-notice";
    notice.setAttribute("role", "status");
    document.body.append(notice);
  }
  notice.textContent = message;
  notice.classList.add("visible");
  window.clearTimeout(notice.hideTimer);
  notice.hideTimer = window.setTimeout(() => notice.classList.remove("visible"), 6000);
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ version: 2, progress: state }));
    return true;
  } catch (error) {
    console.warn("Хичээлийн явцыг хадгалж чадсангүй.", error);
    notify("Явцыг энэ төхөөрөмжид хадгалж чадсангүй. Хөтчийн хадгалах зайг шалгана уу.");
    return false;
  }
}

function showScreen(name) {
  Object.entries(screens).forEach(([screenName, element]) => element.classList.toggle("active", screenName === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setRobotState(name, duration = 0) {
  window.clearTimeout(sleepTimer);
  const status = $("#algo-status-text");
  const labels = {
    greeting: "САЙН УУ, АЯЛАГЧ АА", speaking: "АЛГО ЯРЬЖ БАЙНА", thinking: "АЛГО БОДОЖ БАЙНА",
    surprised: "АЛГО ГАЙХЛАА", error: "ДАХИН ОРОЛДЪЁ", happy: "АЛГО БАЯРТАЙ БАЙНА",
    sleeping: "АЛГО АМАРЧ БАЙНА", victory: "АЛГО ЯЛАЛТ БАЙГУУЛЛАА"
  };
  if (status && labels[name]) status.textContent = labels[name];
  robotElements.forEach((robot) => {
    robot.classList.remove("state-greeting", "state-speaking", "state-thinking", "state-surprised", "state-error", "state-happy", "state-sleeping", "state-victory");
    robot.classList.add(`state-${name}`);
    if (duration) window.setTimeout(() => robot.classList.remove(`state-${name}`), duration);
  });
  const stageRobot = $("#stage-robot");
  if (stageRobot) {
    stageRobot.classList.toggle("thinking", name === "thinking");
    stageRobot.classList.toggle("error", name === "error");
  }
}

function scheduleRobotSleep() {
  window.clearTimeout(sleepTimer);
  sleepTimer = window.setTimeout(() => {
    if (screens.map.classList.contains("active")) setRobotState("sleeping");
  }, 45000);
}

function speak(text) {
  if (!settings.voice || !("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  const mongolianVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith("mn"));
  if (!mongolianVoice) {
    $("#dialogue-voice-note").textContent = "МОНГОЛ ДУУ ХООЛОЙ АЛГА · ТЕКСТЭЭР";
    return;
  }
  $("#dialogue-voice-note").textContent = "МОНГОЛ ДУУ ХООЛОЙ";
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = mongolianVoice;
  utterance.lang = mongolianVoice.lang;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    if (window.speechSynthesis.getVoices().some((voice) => voice.lang.toLowerCase().startsWith("mn"))) {
      $("#dialogue-voice-note").textContent = settings.voice ? "МОНГОЛ ДУУ ХООЛОЙ БЭЛЭН" : "ДУУГҮЙ ГОРИМ";
    }
  });
}

function beep(frequency = 640, duration = 0.075) {
  if (!settings.sound) return;
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.04, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + duration);
    oscillator.onended = () => audio.close();
  } catch (error) {
    console.warn("Туслах дууг тоглуулж чадсангүй.", error);
  }
}

function typeDialogue(text, readAloud = true) {
  window.clearTimeout(typewriterTimer);
  fullDialogue = text;
  const target = $("#lesson-dialogue");
  target.textContent = "";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    target.textContent = text;
  } else {
    let position = 0;
    const typeNext = () => {
      position += 1;
      target.textContent = text.slice(0, position);
      if (position < text.length) typewriterTimer = window.setTimeout(typeNext, 15);
    };
    typeNext();
  }
  if (readAloud) speak(text);
}

function skipDialogue() {
  window.clearTimeout(typewriterTimer);
  $("#lesson-dialogue").textContent = fullDialogue;
}

function setDialogue(text, readAloud = true) {
  typeDialogue(text, readAloud);
  setRobotState("speaking", 2200);
}

function highestUnlockedLevel() {
  return Math.min(state.completedLevels.length, levels.length - 1);
}

function openMap() {
  updateMap();
  showScreen("map");
  $("#map-greeting").textContent = `Тавтай морил, ${state.playerName || "Аялагч"} аа. Дараагийн дохиог хамт олъё.`;
  setRobotState("greeting");
  scheduleRobotSleep();
  beep(560);
}

function updateMap() {
  const completed = state.completedLevels.length;
  const attempts = state.attempts;
  const accuracy = attempts ? Math.round((state.correctAnswers / attempts) * 100) : null;
  $("#progress-value").textContent = `${Math.round(completed / levels.length * 100)}%`;
  $("#progress-fill").style.width = `${completed / levels.length * 100}%`;
  $("#crystal-count").textContent = `◇ ${completed} / 4 энергийн талст`;
  $("#map-xp").textContent = `${state.xp} XP`;
  $("#map-stars").textContent = state.levelStats.reduce((sum, level) => sum + level.stars, 0);
  $("#map-attempts").textContent = attempts;
  $("#map-accuracy").textContent = accuracy === null ? "—" : `${accuracy}%`;
  $("#view-results").hidden = completed !== levels.length;
  locations.forEach((location, index) => {
    const done = state.completedLevels.includes(index);
    const unlocked = done || index <= completed;
    location.disabled = !unlocked;
    location.classList.toggle("done", done);
    location.classList.toggle("locked", !unlocked);
    location.classList.toggle("active", !done && index === completed);
    const status = location.querySelector(".location-state");
    status.textContent = done ? `${"★".repeat(state.levelStats[index].stars)} ✓ БИЕЛСЭН` : unlocked ? "● НЭЭЛТТЭЙ" : "";
  });
  const mapRobot = $(".map-robot");
  const positions = [["13%", "39%"], ["34%", "6%"], ["58%", "42%"], ["81%", "16%"], ["84%", "11%"]];
  const [left, top] = positions[Math.min(completed, 4)];
  mapRobot.style.left = left;
  mapRobot.style.top = top;
}

function defaultDraft() {
  return { order: ["power", "charger", "check"], orderSelection: 0, commands: [], commandSelection: -1, branchIndex: 0, reviewIndex: 0, reviewSelection: null };
}

function startLevel(index) {
  if (index > state.completedLevels.length) return;
  const resumingDraft = state.currentLevel === index && !state.completedLevels.includes(index);
  window.clearTimeout(sleepTimer);
  simulationRunning = false;
  simulationRunToken += 1;
  state.currentLevel = index;
  if (state.completedLevels.includes(index)) state.draft = defaultDraft();
  if (index === 0 && !Array.isArray(state.draft.order)) state.draft.order = defaultDraft().order;
  $("#lesson-location-label").textContent = levels[index].name;
  $("#challenge-kicker").textContent = levels[index].category;
  $("#lesson-title").textContent = levels[index].title;
  $("#lesson-hint-text").textContent = levels[index].hint;
  $("#lesson-step-indicator").textContent = `БАЙРШИЛ ${String(index + 1).padStart(2, "0")} / 04`;
  $("#bag-count").textContent = `${state.completedLevels.length} / 4 талст`;
  $("#bag-crystals").innerHTML = Array.from({ length: 4 }, (_, crystalIndex) =>
    `<span aria-hidden="true" style="opacity:${crystalIndex < state.completedLevels.length ? 1 : .2}">◆</span>`
  ).join("");
  $("#challenge-feedback").textContent = "";
  $("#challenge-feedback").className = "challenge-feedback";
  $("#challenge-submit").hidden = false;
  $("#challenge-submit").disabled = false;
  $("#challenge-submit").classList.remove("next-step");
  $("#challenge-submit").textContent = index === 0 ? "ДАРААЛЛЫГ ШАЛГАХ →" : "ХАРИУЛТАА ШАЛГАХ →";
  $("#challenge-step").hidden = index !== 1;
  $("#challenge-run").hidden = index !== 1;
  $("#challenge-stop").hidden = true;
  $("#command-list")?.querySelectorAll(".running-command").forEach((item) => item.classList.remove("running-command"));
  $("#algorithm-definition").hidden = true;
  $("#flowchart").hidden = true;
  $("#challenge-panel")?.classList.remove("success");
  $("#adventure-stage").dataset.scene = levels[index].scene;
  $("#adventure-stage").classList.remove("powered", "running", "launching");
  $("#stage-caption").textContent = `${levels[index].name} · ${levels[index].category}`;
  const stageObject = $("#stage-object");
  stageObject.textContent = index === 0 ? "ϟ" : index === 1 ? "⚒" : index === 2 ? "◇" : "◈";
  stageObject.classList.toggle("hidden", index === 0);
  $("#stage-robot").classList.toggle("sleeping", index === 0 && !state.completedLevels.includes(index));
  if (index === 0) {
    $("#challenge-description").textContent = "Алго цэнэггүй болжээ. Гурван үйлдлийг чирж зөв дараалалд байрлуулах эсвэл сумтай товчлуураар зөөгөөрэй.";
    renderOrderTask();
    setDialogue("Өө үгүй ээ! Миний цэнэг дуусчихлаа. Намайг сэрээхийн тулд үйлдлүүдийг зөв дарааллаар байрлуулаарай.");
  } else if (index === 1) {
    $("#challenge-description").textContent = "Командын блокуудыг дарааллаар угсар. Чирж зөөх, товшиж нэмэх, эсвэл сумтай товчоор эрэмбэлж болно.";
    renderCommandTask();
    setDialogue("Гүүрний хавтангууд команд хүлээж байна! Команд бүрийг байрлуулаад, алхам алхмаар туршиж үзье.");
  } else if (index === 2) {
    if (!resumingDraft) state.draft.branchIndex = 0;
    $("#challenge-description").textContent = "Нөхцөлийг уншаад яг энэ мөчийн нөхцөлд тохирох үйлдлийг сонго. ТИЙМ, ҮГҮЙ салаа өөр өөр харагдана.";
    renderBranchTask();
    setDialogue("Энэ ойд зам салаалж байна. Би чамд нөхцөл хэлнэ, харин чи нөхцөл үнэн эсэхийг бодоод зөв салаагаар зам заагаарай.");
  } else {
    $("#challenge-description").textContent = "Өмнөх гурван байршлын мэдлэгээ ашигла. Зургаан асуултад хариулж, сансрын хөлгийг хөөргөөрэй.";
    if (!resumingDraft) {
      state.draft.reviewIndex = 0;
      state.draft.reviewSelection = null;
    }
    renderReviewTask();
    setDialogue("Бид гэртээ харихад бэлэн боллоо! Өмнө сурсан дараалал, шугаман болон салаалсан алгоритмаа хамтдаа бататгая.");
  }
  showScreen("lesson");
  persist();
}

function renderOrderTask() {
  const order = state.draft.order;
  $("#task-progress").textContent = "1 үйлдлийн дараалал · 1 талст";
  $("#challenge-content").innerHTML = `
    <div class="order-builder">
      <div class="task-instructions">↕ Үйлдэл дээр товшоод сонго. Чирэх эсвэл ↑ / ↓ товчоор байрлалыг өөрчил.</div>
      <ol class="order-list" id="order-list" aria-label="Алгог сэрээх үйлдлийн дараалал"></ol>
    </div>`;
  const list = $("#order-list");
  list.innerHTML = order.map((id, index) => {
    const action = orderActions.find((item) => item.id === id);
    return `<li class="order-item${state.draft.orderSelection === index ? " selected" : ""}" data-order-index="${index}" tabindex="0" aria-label="${index + 1}-р үйлдэл: ${action.label}">
      <span class="order-index">${String(index + 1).padStart(2, "0")}</span><span class="order-icon">${action.icon}</span><span class="order-label">${action.label}</span>
      <span class="move-controls"><button type="button" class="mini-control" data-order-move="-1" aria-label="Дээш зөөх" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" class="mini-control" data-order-move="1" aria-label="Доош зөөх" ${index === order.length - 1 ? "disabled" : ""}>↓</button></span>
    </li>`;
  }).join("");
  wireSortableList(list, ".order-item", (from, to) => {
    const next = [...state.draft.order];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    state.draft.order = next;
    state.draft.orderSelection = to;
    persist();
    renderOrderTask();
  });
  list.querySelectorAll(".order-item").forEach((item) => {
    item.addEventListener("click", (event) => {
      const move = event.target.closest("[data-order-move]");
      if (move) {
        moveOrder(Number(item.dataset.orderIndex), Number(move.dataset.orderMove));
        return;
      }
      state.draft.orderSelection = Number(item.dataset.orderIndex);
      renderOrderTask();
    });
    item.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        moveOrder(Number(item.dataset.orderIndex), event.key === "ArrowUp" ? -1 : 1);
      }
    });
  });
}

function moveOrder(index, direction) {
  const target = index + direction;
  if (target < 0 || target >= state.draft.order.length) return;
  const order = [...state.draft.order];
  [order[index], order[target]] = [order[target], order[index]];
  state.draft.order = order;
  state.draft.orderSelection = target;
  persist();
  renderOrderTask();
}

function wireSortableList(list, selector, onMove) {
  list.querySelectorAll(selector).forEach((item) => { item.draggable = false; });
  list.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button")) return;
    const item = event.target.closest(selector);
    if (!item) return;
    const sourceIndex = Number(item.dataset.orderIndex ?? item.dataset.commandIndex);
    let active = false;
    let targetIndex = sourceIndex;
    const move = (pointerEvent) => {
      if (pointerEvent.pointerId !== event.pointerId) return;
      if (!active && Math.hypot(pointerEvent.clientX - event.clientX, pointerEvent.clientY - event.clientY) < 6) return;
      active = true;
      pointerEvent.preventDefault();
      const target = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY)?.closest(selector);
      list.querySelectorAll(".drop-target").forEach((element) => element.classList.remove("drop-target"));
      if (target) {
        targetIndex = Number(target.dataset.orderIndex ?? target.dataset.commandIndex);
        target.classList.add("drop-target");
      }
      item.classList.add("dragging");
    };
    const finish = (pointerEvent) => {
      if (pointerEvent.pointerId !== event.pointerId) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", cancel);
      list.querySelectorAll(".drop-target").forEach((element) => element.classList.remove("drop-target"));
      item.classList.remove("dragging");
      if (active && targetIndex !== sourceIndex) onMove(sourceIndex, targetIndex);
    };
    const cancel = (pointerEvent) => {
      if (pointerEvent.pointerId !== event.pointerId) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", cancel);
      list.querySelectorAll(".drop-target").forEach((element) => element.classList.remove("drop-target"));
      item.classList.remove("dragging");
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", cancel);
  });
}

function renderCommandTask() {
  const commands = state.draft.commands;
  $("#task-progress").textContent = `${commands.length} / ${correctCommands.length} команд`;
  $("#challenge-content").innerHTML = `
    <div class="command-builder">
      <div class="command-palette" aria-label="Командын сан">
        ${Object.entries(commandInfo).map(([id, command]) => `<button type="button" class="command-chip" draggable="true" data-command="${id}" aria-label="${command.label} нэмэх"><b>${command.icon}</b>${command.label}<span>＋</span></button>`).join("")}
      </div>
      <div class="program-label"><span>УГСАРСАН АЛГОРИТМ</span><small>Дахин урагш алхах бол командыг дахин нэмнэ.</small></div>
      <ol id="command-list" class="command-list" aria-label="Алгоритмын командууд"></ol>
      <div class="bridge-meter" aria-hidden="true"><span id="bridge-progress"></span></div>
    </div>`;
  const list = $("#command-list");
  if (!commands.length) list.innerHTML = `<li class="empty-slot">Командыг энд чирэх эсвэл дээр нь товшиж эхлүүлээрэй</li>`;
  else list.innerHTML = commands.map((id, index) => `
    <li class="command-item${state.draft.commandSelection === index ? " selected" : ""}" data-command-index="${index}" tabindex="0">
      <span class="order-index">${String(index + 1).padStart(2, "0")}</span><span class="command-icon">${commandInfo[id].icon}</span><span class="command-label">${commandInfo[id].label}</span>
      <span class="move-controls"><button type="button" class="mini-control" data-command-move="-1" aria-label="Дээш зөөх" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" class="mini-control" data-command-move="1" aria-label="Доош зөөх" ${index === commands.length - 1 ? "disabled" : ""}>↓</button><button type="button" class="mini-control remove-command" data-command-remove aria-label="Команд хасах">×</button></span>
    </li>`).join("");
  document.querySelectorAll(".command-chip").forEach((chip) => {
    chip.draggable = false;
    chip.addEventListener("click", () => {
      if (!suppressCommandClick) addCommand(chip.dataset.command);
    });
    chip.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const startX = event.clientX;
      const startY = event.clientY;
      let dragging = false;
      const move = (pointerEvent) => {
        if (pointerEvent.pointerId !== event.pointerId) return;
        if (!dragging && Math.hypot(pointerEvent.clientX - startX, pointerEvent.clientY - startY) < 7) return;
        dragging = true;
        pointerEvent.preventDefault();
        chip.classList.add("dragging");
      };
      const finish = (pointerEvent) => {
        if (pointerEvent.pointerId !== event.pointerId) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", finish);
        window.removeEventListener("pointercancel", cancel);
        chip.classList.remove("dragging");
        if (!dragging) return;
        suppressCommandClick = true;
        window.setTimeout(() => { suppressCommandClick = false; }, 0);
        const target = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY)?.closest("#command-list");
        if (target) addCommand(chip.dataset.command);
      };
      const cancel = (pointerEvent) => {
        if (pointerEvent.pointerId !== event.pointerId) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", finish);
        window.removeEventListener("pointercancel", cancel);
        chip.classList.remove("dragging");
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", finish);
      window.addEventListener("pointercancel", cancel);
    });
  });
  list.querySelectorAll(".command-item").forEach((item) => {
    item.addEventListener("click", (event) => {
      const index = Number(item.dataset.commandIndex);
      const move = event.target.closest("[data-command-move]");
      if (move) {
        moveCommand(index, Number(move.dataset.commandMove));
      } else if (event.target.closest("[data-command-remove]")) {
        state.draft.commands.splice(index, 1);
        state.draft.commandSelection = -1;
        simulationCursor = 0;
        persist();
        renderCommandTask();
      } else {
        state.draft.commandSelection = index;
        renderCommandTask();
      }
    });
    item.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        moveCommand(Number(item.dataset.commandIndex), event.key === "ArrowUp" ? -1 : 1);
      }
    });
  });
  wireSortableList(list, ".command-item", (from, to) => {
    const next = [...state.draft.commands];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    state.draft.commands = next;
    state.draft.commandSelection = to;
    simulationCursor = 0;
    persist();
    renderCommandTask();
  });
}

function addCommand(id) {
  if (state.draft.commands.length >= correctCommands.length || simulationRunning) return;
  state.draft.commands.push(id);
  state.draft.commandSelection = state.draft.commands.length - 1;
  simulationCursor = 0;
  $("#challenge-feedback").textContent = "";
  renderCommandTask();
  persist();
}

function moveCommand(index, direction) {
  const target = index + direction;
  if (target < 0 || target >= state.draft.commands.length) return;
  const commands = [...state.draft.commands];
  [commands[index], commands[target]] = [commands[target], commands[index]];
  state.draft.commands = commands;
  state.draft.commandSelection = target;
  simulationCursor = 0;
  persist();
  renderCommandTask();
}

function runCommandStep() {
  const commands = state.draft.commands;
  if (commands.length !== correctCommands.length) {
    showFeedback(`Одоогоор ${commands.length} команд байна. Гүүрэнд 6 алхам хэрэгтэй. Ямар команд дутаж байгааг гүүрийн тэмдэглэгээнээс ажиглаарай.`, true);
    return false;
  }
  if (simulationCursor >= commands.length) simulationCursor = 0;
  const active = simulationCursor;
  const listItem = $("#command-list").children[active];
  listItem?.classList.add("running-command");
  $("#bridge-progress").style.width = `${(active / correctCommands.length) * 100}%`;
  const robot = $("#stage-robot");
  robot.classList.remove("step-forward", "step-left", "step-right", "step-jump");
  robot.classList.add(`step-${commands[active]}`);
  $("#stage-caption").textContent = `ГҮЙЦЭТГЭЖ БУЙ ${active + 1} / ${commands.length} · ${commandInfo[commands[active]].label}`;
  if (commands[active] !== correctCommands[active]) {
    recordAttempt(1, "linear-bridge", false, "Шугаман алгоритм");
    simulationRunning = false;
    $("#challenge-run").disabled = false;
    $("#challenge-step").disabled = false;
    $("#challenge-stop").hidden = true;
    $("#adventure-stage").classList.remove("running");
    showFeedback(`Алго ${active + 1}-р команд дээр зогслоо. Гүүрний тэмдэглэгээг дахин ажиглаад командыг засаж үзэх үү?`, true);
    setRobotState("error");
    return false;
  }
  simulationCursor += 1;
  $("#bridge-progress").style.width = `${(simulationCursor / correctCommands.length) * 100}%`;
  if (simulationCursor === commands.length) {
    $("#command-list").querySelectorAll(".command-item").forEach((item) => item.classList.remove("running-command"));
    recordAttempt(1, "linear-bridge", true, "Шугаман алгоритм");
    completeLevel(1, "Үйлдлүүд нэг нэгээрээ дараалан гүйцэтгэгддэг алгоритмыг шугаман алгоритм гэдэг.");
    return true;
  }
  return true;
}

async function runCommandSequence(stepOnly) {
  if (simulationRunning) return;
  if (state.draft.commands.length !== correctCommands.length) {
    runCommandStep();
    return;
  }
  simulationRunning = !stepOnly;
  $("#challenge-run").disabled = simulationRunning;
  $("#challenge-step").disabled = simulationRunning;
  $("#challenge-stop").hidden = stepOnly;
  $("#adventure-stage").classList.add("running");
  if (!stepOnly) {
    simulationCursor = 0;
    $("#command-list").querySelectorAll(".command-item").forEach((item) => item.classList.remove("running-command"));
  }
  const runToken = ++simulationRunToken;
  do {
    const succeeded = runCommandStep();
    if (!succeeded || simulationCursor >= correctCommands.length || runToken !== simulationRunToken) break;
    if (stepOnly) break;
    await new Promise((resolve) => window.setTimeout(resolve, 620));
  } while (simulationRunning);
  if (runToken === simulationRunToken) {
    simulationRunning = false;
    $("#challenge-run").disabled = false;
    $("#challenge-step").disabled = false;
    $("#challenge-stop").hidden = true;
    $("#adventure-stage").classList.remove("running");
  }
}

function renderBranchTask() {
  const index = state.draft.branchIndex;
  if (index >= branchTasks.length) return;
  const task = branchTasks[index];
  $("#task-progress").textContent = `НӨХЦӨЛ ${index + 1} / ${branchTasks.length}`;
  $("#challenge-content").innerHTML = `
    <div class="branch-task">
      <div class="branch-fact"><span>◉ БАЙДАЛ</span><b>${task.fact}</b></div>
      <div class="flowchart interactive-flow" role="group" aria-label="Нөхцөлт алгоритмын блок схем">
        <div class="flow-node terminal">ЭХЛЭХ</div><div class="flow-arrow">↓</div>
        <div class="flow-node decision">${task.condition}</div>
        <div class="branch-arms"><button class="branch-choice yes" type="button" data-branch-action="${task.yes === "Урагш яв" ? "forward" : "open"}"><b>ТИЙМ</b><span>${task.yes}</span></button><button class="branch-choice no" type="button" data-branch-action="${task.no === "Өөр замаар яв" ? "alternate" : "search"}"><b>ҮГҮЙ</b><span>${task.no}</span></button></div>
        <div class="flow-node terminal">ҮРГЭЛЖЛҮҮЛЭХ</div>
      </div>
      <p class="branch-prompt">Энэ нөхцөлд Алго аль үйлдлийг хийх вэ?</p>
    </div>`;
  $("#challenge-content").querySelectorAll("[data-branch-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.branchAction;
      const isCorrect = selected === task.answer;
      recordAttempt(2, `branch-${index}`, isCorrect, "Салаалсан алгоритм");
      $("#challenge-content").querySelectorAll(".branch-choice").forEach((choice) => choice.classList.toggle("branch-active", choice === button));
      if (!isCorrect) {
        showFeedback("Алго чамайг дагахаас өмнө түр зогслоо. Нөхцөл үнэн үү, худал уу гэдгийг дахин шалгаад аль салаа таарахыг олъё.", true);
        setRobotState("thinking");
        return;
      }
      $("#challenge-content").querySelectorAll(".branch-choice").forEach((choice) => { choice.disabled = true; });
      button.classList.add("branch-correct");
      $("#adventure-stage").classList.toggle("route-yes", button.classList.contains("yes"));
      $("#adventure-stage").classList.toggle("route-no", button.classList.contains("no"));
      $("#stage-caption").textContent = `АЛГО ${button.textContent.trim()} САЛААГААР ЯВЛАА`;
      showFeedback(task.explanation);
      setRobotState("happy", 1000);
      window.setTimeout(() => {
        state.draft.branchIndex += 1;
        persist();
        if (state.draft.branchIndex >= branchTasks.length) completeLevel(2, "Тодорхой нөхцөлийг шалгаж, үр дүнгээс нь хамааран өөр өөр үйлдэл гүйцэтгэхийг салаалсан алгоритм гэдэг.");
        else renderBranchTask();
      }, 750);
    });
  });
}

function renderReviewTask() {
  const index = state.draft.reviewIndex;
  const question = reviewQuestions[index];
  if (!question) return;
  $("#task-progress").textContent = `БАТАТГАЛ ${index + 1} / ${reviewQuestions.length}`;
  $("#challenge-description").textContent = "Сургасан ойлголтуудаа хэрэглээд хамгийн зөв хариултыг сонго.";
  $("#challenge-content").innerHTML = `
    <div class="review-task">
      <div class="review-topic">${question.topic}</div><h3>${question.question}</h3>
      <div class="option-list" role="radiogroup" aria-label="${question.question}">${question.options.map((option, optionIndex) => `<button class="answer-option${state.draft.reviewSelection === optionIndex ? " selected" : ""}" type="button" role="radio" aria-checked="${state.draft.reviewSelection === optionIndex}" data-review-option="${optionIndex}"><span class="option-key">${optionIndex + 1}</span><span class="option-text">${option}</span></button>`).join("")}</div>
    </div>`;
  $("#challenge-content").querySelectorAll("[data-review-option]").forEach((button) => {
    button.addEventListener("click", () => {
      state.draft.reviewSelection = Number(button.dataset.reviewOption);
      $("#challenge-content").querySelectorAll(".answer-option").forEach((option) => {
        const selected = option === button;
        option.classList.toggle("selected", selected);
        option.setAttribute("aria-checked", String(selected));
      });
      $("#challenge-feedback").textContent = "";
      $("#challenge-feedback").classList.remove("error");
    });
  });
  $("#challenge-submit").textContent = "ХАРИУЛТАА ШАЛГАХ →";
}

function recordAttempt(levelIndex, taskId, correct, topic) {
  state.attempts += 1;
  state.levelStats[levelIndex].attempts += 1;
  if (correct) {
    state.correctAnswers += 1;
    state.levelStats[levelIndex].correct += 1;
    if (!state.solvedTasks.includes(taskId)) {
      state.solvedTasks.push(taskId);
      state.xp += 10;
      spawnConfetti();
    }
  } else {
    state.levelStats[levelIndex].errors += 1;
    state.errors.push({ level: levelIndex + 1, topic, task: taskId, at: new Date().toISOString() });
  }
  updateMap();
  persist();
}

function completeLevel(index, explanation) {
  $("#algorithm-definition").textContent = explanation;
  $("#algorithm-definition").hidden = false;
  if (index === 1) {
    const commandNodes = correctCommands.map((command) =>
      `<span class="flow-arrow">↓</span><div class="flow-node">${commandInfo[command].label.toLocaleUpperCase("mn-MN")}</div>`
    ).join("");
    $("#flowchart").innerHTML = `<div class="flowchart-linear" aria-label="Шугаман алгоритмын блок схем"><div class="flow-node terminal">ЭХЛЭХ</div>${commandNodes}<span class="flow-arrow">↓</span><div class="flow-node terminal">ДУУСАХ</div></div>`;
    $("#flowchart").hidden = false;
  }
  if (state.completedLevels.includes(index)) {
    showFeedback(`${explanation} Энэ байршлыг дахин амжилттай давлаа!`, false);
    $("#challenge-submit").textContent = index === 3 ? "ХӨЛГИЙГ ХӨӨРГӨХ →" : "ГАЗРЫН ЗУРАГ РУУ ҮРГЭЛЖЛҮҮЛЭХ →";
    $("#challenge-submit").classList.add("next-step");
    $("#challenge-step").hidden = true;
    $("#challenge-run").hidden = true;
  } else {
    state.completedLevels.push(index);
    state.completedLevels.sort((a, b) => a - b);
    state.xp += 40;
    state.levelStats[index].stars = state.levelStats[index].errors === 0 ? 3 : state.levelStats[index].errors <= 2 ? 2 : 1;
    $("#bag-count").textContent = `${state.completedLevels.length} / 4 талст`;
    $("#bag-crystals").innerHTML = Array.from({ length: 4 }, (_, crystalIndex) =>
      `<span aria-hidden="true" style="opacity:${crystalIndex < state.completedLevels.length ? 1 : .2}">◆</span>`
    ).join("");
    updateMap();
    $("#challenge-step").hidden = true;
    $("#challenge-run").hidden = true;
    $("#challenge-stop").hidden = true;
    showFeedback(`${explanation} ${state.playerName} аа, чи ${"★".repeat(state.levelStats[index].stars)} од, 40 XP, энергийн талст авлаа!`, false);
    if (index === 1) {
      $("#challenge-content").querySelectorAll(".command-chip, [data-command-move], [data-command-remove]").forEach((button) => { button.disabled = true; });
    }
    $("#lesson-step-indicator").textContent = `◇ ТАЛСТ ОЛДЛОО · ${"★".repeat(state.levelStats[index].stars)}`;
    $("#challenge-submit").textContent = index === 3 ? "ХӨЛГИЙГ ХӨӨРГӨХ →" : "ГАЗРЫН ЗУРАГ РУУ ҮРГЭЛЖЛҮҮЛЭХ →";
    $("#challenge-submit").classList.add("next-step");
    $("#challenge-submit").disabled = false;
    $("#challenge-submit").hidden = false;
    $("#adventure-stage").classList.add("powered");
    if (index === 0) {
      $("#stage-robot").classList.remove("sleeping");
      $("#stage-robot").classList.add("wake-up");
    }
    if (index === 3) $("#adventure-stage").classList.add("launching");
    setRobotState(index === 3 ? "victory" : "happy", 1700);
    beep(790, 0.13);
    typeDialogue(`${state.playerName} аа, ${explanation} Чи энергийн талстаа оллоо!`, true);
    persist();
  }
}

function showFeedback(message, isError = false) {
  const feedback = $("#challenge-feedback");
  feedback.textContent = message;
  feedback.classList.toggle("error", isError);
  if (isError) setRobotState("error", 1100);
}

function submitChallenge() {
  if (state.completedLevels.includes(state.currentLevel) && $("#challenge-submit").classList.contains("next-step")) {
    advanceLevel();
    return;
  }
  if (state.currentLevel === 0) {
    const correct = state.draft.order.join("|") === correctOrder.join("|");
    recordAttempt(0, "wake-sequence", correct, "Үйлдлийн дараалал");
    if (correct) completeLevel(0, "Тодорхой зорилгод хүрэхийн тулд гүйцэтгэх ойлгомжтой, дараалсан үйлдлүүдийг алгоритм гэдэг.");
    else {
      showFeedback("Алго хараахан сэрсэнгүй. Цэнэгийг шалгахаас өмнө цэнэглэгчийг холбох хэрэгтэй юу? Аль үйлдэл эхэнд байх бол?", true);
      setRobotState("thinking");
    }
  } else if (state.currentLevel === 1) {
    runCommandSequence(false);
  } else if (state.currentLevel === 3) {
    const question = reviewQuestions[state.draft.reviewIndex];
    if (state.draft.reviewSelection === null) {
      showFeedback("Нэг хариулт сонгоод шалгаарай.", true);
      return;
    }
    const correct = state.draft.reviewSelection === question.answer;
    recordAttempt(3, question.id, correct, question.topic);
    if (!correct) {
      showFeedback(`Алго бодох хугацаа өглөө. ${state.draft.reviewIndex + 1}-р асуултын нөхцөлийг дахин уншаад үзээрэй.`, true);
      return;
    }
    showFeedback(question.explanation);
    setRobotState("happy", 900);
    const next = state.draft.reviewIndex + 1;
    if (next >= reviewQuestions.length) {
      completeLevel(3, "Чи үйлдлийн дараалал, шугаман болон салаалсан алгоритмыг бататгаж чадлаа.");
      return;
    }
    $("#challenge-submit").disabled = true;
    window.setTimeout(() => {
      state.draft.reviewIndex = next;
      state.draft.reviewSelection = null;
      persist();
      renderReviewTask();
      $("#challenge-submit").disabled = false;
      $("#challenge-feedback").textContent = "";
    }, 850);
  }
}

function advanceLevel() {
  if (state.currentLevel === 3) {
    $("#challenge-submit").disabled = true;
    $("#adventure-stage").classList.add("launching");
    window.setTimeout(showComplete, 1500);
    return;
  }
  const nextLevel = state.currentLevel + 1;
  state.draft = defaultDraft();
  updateMap();
  persist();
  openMap();
  $("#map-greeting").textContent = `${levels[nextLevel].name} нээгдлээ, ${state.playerName} аа. Замд гарцгаая!`;
}

function accuracy() {
  return state.attempts ? Math.round(state.correctAnswers / state.attempts * 100) : 0;
}

function showComplete() {
  showScreen("complete");
  if (!state.completedAt) state.completedAt = Date.now();
  const seconds = state.startedAt ? Math.max(0, Math.floor((state.completedAt - state.startedAt) / 1000)) : 0;
  const duration = `${Math.floor(seconds / 60)} мин ${seconds % 60} сек`;
  $("#complete-dialogue").textContent = `“Бид чадлаа! Чиний алгоритмын мэдлэгийн ачаар би гэртээ харьж чадлаа. Баярлалаа, ${state.playerName} аа!”`;
  $("#result-summary").innerHTML = `
    <div><b>${state.playerName}</b><small>АЯЛАГЧ</small></div>
    <div><b>${state.xp} XP</b><small>НИЙТ ОНОО</small></div>
    <div><b>4 / 4</b><small>ЭНЕРГИЙН ТАЛСТ</small></div>
    <div><b>${accuracy()}%</b><small>ЗӨВ ХАРИУЛТ</small></div>
    <div><b>${state.attempts}</b><small>НИЙТ ОРОЛДЛОГО</small></div>
    <div><b>${duration}</b><small>ЗАРЦУУЛСАН ХУГАЦАА</small></div>`;
  const badgeNames = ["САНАХ ОЙН СЭРГЭЭГЧ", "ШУГАМАН ГҮҮРЧИН", "ОЙН ЗАМЧИН", "САНСРЫН НИСГЭГЧ"];
  $("#achievement-badges").innerHTML = levels.map((level, index) => `<span class="achievement-badge${state.completedLevels.includes(index) ? " earned" : ""}"><b>${state.completedLevels.includes(index) ? "★" : "◇"}</b>${badgeNames[index]}</span>`).join("");
  $("#level-results").innerHTML = levels.map((level, index) => {
    const stats = state.levelStats[index];
    return `<div><span>${level.name}</span><b>${stats.stars ? "★".repeat(stats.stars) : "—"}</b><small>${stats.correct}/${stats.attempts} зөв · ${stats.errors} алдаа</small></div>`;
  }).join("");
  const taskLabels = {
    "wake-sequence": "Алгог сэрээх үйлдлийн дараалал",
    "linear-bridge": "Шугаман гүүрний командын дараалал",
    "branch-0": "Зам чөлөөтэй эсэх нөхцөлийн салаа",
    "branch-1": "Түлхүүр байгаа эсэх нөхцөлийн салаа"
  };
  const errorRows = state.errors.map((error) =>
    `<li>${levels[error.level - 1].name}: ${taskLabels[error.task] || reviewQuestions.find((question) => question.id === error.task)?.question || error.topic}</li>`
  );
  $("#error-details").innerHTML = errorRows.length
    ? `<b>АЛДААТАЙ ДААЛГАВАР · ${errorRows.length}</b><ul>${errorRows.join("")}</ul>`
    : "<b>АЛДААТАЙ ДААЛГАВАР</b><p>Бүртгэгдсэн алдаа байхгүй. Сайхан ажиллалаа!</p>";
  document.querySelectorAll("[data-assessment]").forEach((input) => {
    input.checked = Boolean(state.assessment[input.dataset.assessment]);
  });
  persist();
}

function spawnConfetti() {
  const stage = $("#adventure-stage");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#38BDF8", "#8B5CF6", "#FBBF24", "#22C55E"];
  for (let index = 0; index < 14; index += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--confetti-x", `${Math.round(Math.random() * 180 - 90)}px`);
    piece.style.setProperty("--confetti-delay", `${Math.random() * 180}ms`);
    stage.append(piece);
    window.setTimeout(() => piece.remove(), 1500);
  }
}

function reportText() {
  const endTime = state.completedAt || Date.now();
  const seconds = state.startedAt ? Math.max(0, Math.floor((endTime - state.startedAt) / 1000)) : 0;
  const duration = `${Math.floor(seconds / 60)} минут ${seconds % 60} секунд`;
  const assessmentLabels = {
    algorithm: "Алгоритм гэж тайлбарлаж чадна",
    linear: "Шугаман алгоритм зохиож чадна",
    branching: "Салаалсан алгоритмыг ялгаж чадна"
  };
  const weakTopics = [...new Set(state.errors.map((error) => error.topic))];
  return [
    "ALGO QUEST — ХИЧЭЭЛИЙН ҮР ДҮН",
    `Сурагч: ${state.playerName}`,
    `Нийт оноо: ${state.xp} XP`,
    `Энергийн талст: ${state.completedLevels.length}/4`,
    `Зөв хариулт: ${accuracy()}%`,
    `Нийт оролдлого: ${state.attempts}`,
    `Зарцуулсан хугацаа: ${duration}`,
    `Амжилтын тэмдэг: ${state.completedLevels.map((index) => ["Санах ойн сэргээгч", "Шугаман гүүрчин", "Ойн замчин", "Сансрын нисгэгч"][index]).join(", ") || "Одоогоор байхгүй"}`,
    `Алдаатай даалгавар: ${state.errors.map((error) => `${levels[error.level - 1].name} — ${error.topic}`).join("; ") || "Алдаа бүртгэгдээгүй"}`,
    "",
    "ТҮВШИНГИЙН ГҮЙЦЭТГЭЛ",
    ...levels.map((level, index) => {
      const result = state.levelStats[index];
      return `${level.name}: ${result.stars} од, ${result.correct}/${result.attempts} зөв, ${result.errors} алдаа`;
    }),
    "",
    `Дахин бататгах мэдлэг: ${weakTopics.length ? weakTopics.join(", ") : "Одоогоор тэмдэглэгдсэн алдаа байхгүй."}`,
    `Өөрийн үнэлгээ: ${Object.entries(assessmentLabels).map(([key, label]) => `${label}: ${state.assessment[key] ? "Тийм" : "Дахин давтана"}`).join(" | ")}`,
    "",
    "Хичээлд амжилт хүсье!"
  ].join("\n");
}

function downloadReport() {
  const blob = new Blob([reportText()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `algo-quest-${(state.playerName || "suragch").replace(/[^\p{L}\p{N}-]/gu, "-")}-tailan.txt`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function cameraStatus(message, isError = false) {
  $("#gesture-status").textContent = message;
  $("#gesture-status").classList.toggle("error", isError);
}

async function startCamera() {
  const startButton = $("#camera-start");
  startButton.disabled = true;
  try {
    await gestureCamera.start();
  } catch (error) {
    stopCamera();
    const message = error.name === "NotAllowedError"
      ? "Камерын зөвшөөрөл өгөөгүй байна. Зөвшөөрлийг тохиргооноос нээх эсвэл mouse, keyboard-аар үргэлжлүүлнэ үү."
      : error.name === "NotFoundError"
        ? "Камер олдсонгүй. Mouse, keyboard-аар бүх даалгаврыг гүйцэтгэж болно."
        : error.message || "Камер эхлүүлэх үед алдаа гарлаа. Камергүйгээр үргэлжлүүлж болно.";
    cameraStatus(message, true);
  } finally {
    startButton.disabled = gestureCamera.active;
  }
}

function handleGesture(name) {
  const isBridge = screens.lesson.classList.contains("active") && state.currentLevel === 1;
  const bridgeCommands = {
    Pointing_Up: "forward",
    Victory: "left",
    Thumb_Down: "right",
    Open_Palm: "jump"
  };
  if (isBridge && bridgeCommands[name]) {
    addCommand(bridgeCommands[name]);
    return;
  }
  if (isBridge && name === "Closed_Fist") {
    if (simulationRunning) stopSequence();
    else addCommand("stop");
    return;
  }
  if (name === "Closed_Fist") {
    stopSequence();
    return;
  }
  if (name === "Pointing_Up") {
    if (screens.map.classList.contains("active")) {
      const location = locations[highestUnlockedLevel()];
      if (!location.disabled) startLevel(highestUnlockedLevel());
    } else if (state.currentLevel === 0) {
      state.draft.orderSelection = (state.draft.orderSelection + 1) % state.draft.order.length;
      renderOrderTask();
    } else if (state.currentLevel === 2) {
      $("#challenge-content").querySelector(".branch-choice.yes")?.click();
    } else if (state.currentLevel === 3) {
      const next = ((state.draft.reviewSelection ?? -1) + 1) % 3;
      $("#challenge-content").querySelector(`[data-review-option="${next}"]`)?.click();
    }
    return;
  }
  if (name === "Victory") {
    if (state.currentLevel === 0) moveOrder(state.draft.orderSelection, -1);
    else if (state.currentLevel === 2) $("#challenge-content").querySelector(".branch-choice.no")?.click();
    else if (state.currentLevel === 3) {
      const current = state.draft.reviewSelection ?? 0;
      const previous = (current + 2) % 3;
      $("#challenge-content").querySelector(`[data-review-option="${previous}"]`)?.click();
    }
    return;
  }
  if (name === "Thumb_Up") {
    if (state.currentLevel === 1 && !screens.map.classList.contains("active")) runCommandSequence(true);
    else submitChallenge();
  }
}

function stopSequence() {
  simulationRunning = false;
  simulationRunToken += 1;
  $("#challenge-stop").hidden = true;
  $("#challenge-run").disabled = false;
  $("#challenge-step").disabled = false;
  $("#adventure-stage").classList.remove("running");
  cameraStatus(gestureCamera.active ? "Ажиллуулалт зогслоо. Камер ажиллаж байна." : "Ажиллуулалт зогслоо.");
}

function stopCamera() {
  gestureCamera.stop();
  $("#camera-start").disabled = false;
}

function initSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("algo-quest-settings") || "null");
    if (saved) Object.assign(settings, saved);
  } catch (error) {
    console.warn("Тохиргоог уншиж чадсангүй.", error);
  }
  $("#voice-setting").checked = settings.voice;
  $("#sound-setting").checked = settings.sound;
}

function saveSettings() {
  try {
    localStorage.setItem("algo-quest-settings", JSON.stringify(settings));
  } catch (error) {
    console.warn("Тохиргоог хадгалж чадсангүй.", error);
    notify("Тохиргоог хадгалахад алдаа гарлаа.");
  }
}

$("#start-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#player-name").value.trim();
  state.playerName = name || "Аялагч";
  if (!state.startedAt) state.startedAt = Date.now();
  persist();
  openMap();
});
$("#join-button").addEventListener("click", () => {
  state.playerName = $("#player-name").value.trim() || "Аялагч";
  if (!state.startedAt) state.startedAt = Date.now();
  persist();
  openMap();
});
locations.forEach((location) => location.addEventListener("click", () => startLevel(Number(location.dataset.level))));
$("#challenge-submit").addEventListener("click", submitChallenge);
$("#challenge-step").addEventListener("click", () => runCommandSequence(true));
$("#challenge-run").addEventListener("click", () => runCommandSequence(false));
$("#challenge-stop").addEventListener("click", stopSequence);
$("#back-to-map").addEventListener("click", () => {
  window.speechSynthesis?.cancel();
  openMap();
});
$("#return-to-map").addEventListener("click", openMap);
$("#view-results").addEventListener("click", showComplete);
$("#dialogue-skip").addEventListener("click", skipDialogue);
$("#dialogue-replay").addEventListener("click", () => typeDialogue(fullDialogue, true));
document.querySelectorAll("[data-assessment]").forEach((input) => {
  input.addEventListener("change", () => {
    state.assessment[input.dataset.assessment] = input.checked;
    persist();
  });
});
$("#download-report").addEventListener("click", downloadReport);
$("#print-report").addEventListener("click", () => window.print());
$("#restart-game").addEventListener("click", () => {
  if (!window.confirm("Шинээр эхлүүлбэл энэ төхөөрөмжид хадгалсан явц арилна. Үнэхээр эхлүүлэх үү?")) return;
  state = freshState();
  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    console.warn("Өмнөх явцыг устгаж чадсангүй.", error);
    notify("Өмнөх явцыг хөтчийн хадгалалтаас арилгаж чадсангүй.");
  }
  $("#player-name").value = "";
  showScreen("intro");
  updateMap();
});
document.querySelector("[data-home]").addEventListener("click", (event) => {
  event.preventDefault();
  showScreen(state.startedAt ? "map" : "intro");
  if (state.startedAt) updateMap();
  setRobotState("greeting");
});

const settingsDialog = $("#settings-dialog");
document.querySelector(".settings-toggle").addEventListener("click", () => settingsDialog.showModal());
$("#voice-setting").addEventListener("change", (event) => {
  settings.voice = event.target.checked;
  saveSettings();
  if (!settings.voice && "speechSynthesis" in window) window.speechSynthesis.cancel();
});
$("#sound-setting").addEventListener("change", (event) => {
  settings.sound = event.target.checked;
  saveSettings();
});
$("#gesture-toggle").addEventListener("click", () => {
  const panel = $("#gesture-panel");
  panel.hidden = !panel.hidden;
  $("#gesture-toggle").setAttribute("aria-expanded", String(!panel.hidden));
});
$("#gesture-close").addEventListener("click", () => {
  stopCamera();
  $("#gesture-panel").hidden = true;
  $("#gesture-toggle").setAttribute("aria-expanded", "false");
});
$("#camera-start").addEventListener("click", startCamera);
$("#camera-stop").addEventListener("click", stopCamera);

document.addEventListener("keydown", (event) => {
  if (settingsDialog.open || event.target.matches("input,textarea,select") || event.target.closest("button")) return;
  if (event.key === "Escape" && screens.lesson.classList.contains("active")) {
    openMap();
    return;
  }
  if (screens.lesson.classList.contains("active")) {
    if (/^[1-3]$/.test(event.key)) {
      if (state.currentLevel === 0) {
        state.draft.orderSelection = Math.min(Number(event.key) - 1, state.draft.order.length - 1);
        renderOrderTask();
      } else if (state.currentLevel === 3) {
        $("#challenge-content").querySelector(`[data-review-option="${Number(event.key) - 1}"]`)?.click();
      } else if (state.currentLevel === 2) {
        $("#challenge-content").querySelectorAll(".branch-choice")[Number(event.key) - 1]?.click();
      }
    }
    if (event.key === "Enter") submitChallenge();
    if (!event.target.matches(".order-item, .command-item")) {
      if (state.currentLevel === 0 && event.key === "ArrowUp") moveOrder(state.draft.orderSelection, -1);
      if (state.currentLevel === 0 && event.key === "ArrowDown") moveOrder(state.draft.orderSelection, 1);
      if (state.currentLevel === 1 && event.key === "ArrowUp" && state.draft.commandSelection >= 0) moveCommand(state.draft.commandSelection, -1);
      if (state.currentLevel === 1 && event.key === "ArrowDown" && state.draft.commandSelection >= 0) moveCommand(state.draft.commandSelection, 1);
    }
  } else if (screens.map.classList.contains("active") && /^[1-4]$/.test(event.key)) {
    const location = locations[Number(event.key) - 1];
    if (!location.disabled) startLevel(Number(event.key) - 1);
  } else if (screens.intro.classList.contains("active") && event.key === "Enter") {
    $("#start-form").requestSubmit();
  }
});

initSettings();
if (state.playerName && state.startedAt) {
  $("#player-name").value = state.playerName === "Аялагч" ? "" : state.playerName;
  $("#start-form button").textContent = "АЯЛЛАА ҮРГЭЛЖЛҮҮЛЭХ →";
  openMap();
} else {
  setRobotState("greeting");
}

window.addEventListener("pagehide", stopCamera);
