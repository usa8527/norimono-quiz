(function () {
  "use strict";

  /** 画像フォルダ（images/〇〇.png を差し替え可能） */
  var IMAGES_DIR = "images/";

  /** のりもの一覧（ひらがな・ID・背景テーマ・ずかん用説明） */
  var VEHICLES = [
    {
      name: "しんかんせん",
      id: "shinkansen",
      theme: "water",
      desc: "とても はやい でんしゃ。えきとえきを つないで くれるよ。",
    },
    {
      name: "ばす",
      id: "bus",
      theme: "bus",
      desc: "たくさんの ひとを のせて まちを はしる のりもの。",
    },
    {
      name: "きゅうきゅうしゃ",
      id: "ambulance",
      theme: "emergency",
      desc: "びょうきや けがを した ひとを びょういんへ はやく はこぶよ。",
    },
    {
      name: "しょうぼうしゃ",
      id: "firetruck",
      theme: "emergency",
      desc: "かじが おこった ときに いそいで かけつける のりもの。",
    },
    {
      name: "ぱとかー",
      id: "police",
      theme: "emergency",
      desc: "まちの あんぜんを まもる くるま。パトランプが ついているよ。",
    },
    {
      name: "ひこうき",
      id: "airplane",
      theme: "sky",
      desc: "そらを とぶ のりもの。とおい ところへ いけるよ。",
    },
    {
      name: "ふね",
      id: "ship",
      theme: "sea",
      desc: "うみを すすむ のりもの。はこぶりょうが おおいよ。",
    },
    {
      name: "でんしゃ",
      id: "train",
      theme: "water",
      desc: "レールの うえを はしる でんしゃ。まちの なかも とおるよ。",
    },
    {
      name: "たくしー",
      id: "taxi",
      theme: "taxi",
      desc: "きいろい くるま。のりたい ところまで つれていって くれるよ。",
    },
    {
      name: "しょべるかー",
      id: "excavator",
      theme: "construction",
      desc: "じめんを ほる のりもの。けんせつ げんばで つかうよ。",
    },
    {
      name: "へりこぷたー",
      id: "helicopter",
      theme: "sky",
      desc: "ふゆうきで そらを とぶ のりもの。とちらくで いどう できるよ。",
    },
    {
      name: "ろけっと",
      id: "rocket",
      theme: "sky",
      desc: "うちゅうへ とびだす のりもの。とても はやく のぼるよ。",
    },
    {
      name: "ごみしゅうしゅうしゃ",
      id: "garbage",
      theme: "city",
      desc: "まちの ごみを あつめて はこぶ くるま。まいにち まちを きれいにするよ。",
    },
    {
      name: "くれーんしゃ",
      id: "crane",
      theme: "construction",
      desc: "おもい ものを つりあげる くるま。けんせつ げんばで つかうよ。",
    },
    {
      name: "とらくたー",
      id: "tractor",
      theme: "construction",
      desc: "のうちや ばたけで つかう くるま。たいりょうの ものを はこべるよ。",
    },
    {
      name: "ものれーる",
      id: "monorail",
      theme: "water",
      desc: "レールが １ほうの せんろの でんしゃ。まちの なかを はしるよ。",
    },
    {
      name: "ばいく",
      id: "bike",
      theme: "road",
      desc: "２つの タイヤで はしる のりもの。",
    },
  ];

  /** 1回のクイズの問題数 */
  var TOTAL = 10;

  /** 画像がないときのフォールバック絵文字 */
  var VEHICLE_EMOJI = {
    shinkansen: "🚄",
    bus: "🚌",
    ambulance: "🚑",
    firetruck: "🚒",
    police: "🚓",
    airplane: "✈️",
    ship: "🚢",
    train: "🚃",
    taxi: "🚕",
    excavator: "🚜",
    helicopter: "🚁",
    rocket: "🚀",
    garbage: "🚛",
    crane: "🏗️",
    tractor: "🚜",
    monorail: "🚝",
    bike: "🚲",
  };

  function getVehicleImagePath(id) {
    return IMAGES_DIR + id + ".png";
  }

  function getVehicleById(id) {
    var i;
    for (i = 0; i < VEHICLES.length; i += 1) {
      if (VEHICLES[i].id === id) {
        return VEHICLES[i];
      }
    }
    return null;
  }

  function getVehicleNameById(id) {
    var v = getVehicleById(id);
    return v ? v.name : "のりもの";
  }

  /**
   * 画像 + 絵文字フォールバックを container に表示
   * @param {HTMLElement} container
   * @param {string} id
   * @param {{ mini?: boolean }} options
   */
  function mountVehicleMedia(container, id, options) {
    var opts = options || {};
    var isMini = opts.mini === true;
    var label = getVehicleNameById(id);
    var emoji = VEHICLE_EMOJI[id] || "🚗";

    container.innerHTML = "";
    container.classList.remove("vehicle-art--emoji");

    var img = document.createElement("img");
    img.className = isMini ? "vehicle-img vehicle-img--mini" : "vehicle-img";
    img.classList.add("hidden");
    img.src = getVehicleImagePath(id);
    img.alt = label;
    img.decoding = "async";

    var fallback = document.createElement("span");
    fallback.className = "vehicle-emoji hidden";
    fallback.textContent = emoji;
    fallback.setAttribute("aria-hidden", "true");

    function setMiniEmojiClass(on) {
      var parent;
      if (!isMini) {
        return;
      }
      parent = container.parentElement;
      if (!parent) {
        return;
      }
      if (parent.classList.contains("zukan-item")) {
        parent.classList.toggle("zukan-item--emoji", on);
      } else {
        parent.classList.toggle("start-vehicle-mini--emoji", on);
      }
    }

    function showEmoji() {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
      container.classList.add("vehicle-art--emoji");
      setMiniEmojiClass(true);
    }

    function showImage() {
      img.classList.remove("hidden");
      fallback.classList.add("hidden");
      container.classList.remove("vehicle-art--emoji");
      setMiniEmojiClass(false);
    }

    img.addEventListener("error", showEmoji);
    img.addEventListener("load", function () {
      if (img.naturalWidth > 0) {
        showImage();
      }
    });

    container.appendChild(img);
    container.appendChild(fallback);

    if (!isMini) {
      container.setAttribute("role", "img");
      container.setAttribute("aria-label", label);
    }
  }

  var PAGE_THEMES = [
    "default",
    "water",
    "emergency",
    "sky",
    "sea",
    "taxi",
    "construction",
    "bus",
    "city",
    "road",
  ];

  function setPageTheme(theme) {
    var id = theme || "default";
    PAGE_THEMES.forEach(function (t) {
      document.body.classList.remove("theme-" + t);
    });
    document.body.classList.add("theme-" + id);
  }

  var screenStart = document.getElementById("screen-start");
  var screenQuiz = document.getElementById("screen-quiz");
  var screenResult = document.getElementById("screen-result");
  var screenZukan = document.getElementById("screen-zukan");
  var zukanGrid = document.getElementById("zukan-grid");
  var zukanDetail = document.getElementById("zukan-detail");
  var zukanDetailArt = document.getElementById("zukan-detail-art");
  var zukanDetailCard = document.getElementById("zukan-detail-card");
  var zukanDetailName = document.getElementById("zukan-detail-name");
  var zukanDetailDesc = document.getElementById("zukan-detail-desc");
  var btnStart = document.getElementById("btn-start");
  var btnZukan = document.getElementById("btn-zukan");
  var btnZukanBack = document.getElementById("btn-zukan-back");
  var btnZukanClose = document.getElementById("btn-zukan-close");
  var ALL_SCREENS = [];
  var btnYes = document.getElementById("btn-yes");
  var btnNo = document.getElementById("btn-no");
  var btnNext = document.getElementById("btn-next");
  var btnRetry = document.getElementById("btn-retry");
  var btnHome = document.getElementById("btn-home");
  var vehicleCard = document.getElementById("vehicle-card");
  var vehicleArt = document.getElementById("vehicle-art");
  var startVehicles = document.getElementById("start-vehicles");
  var questionText = document.getElementById("question-text");
  var questionNum = document.getElementById("question-num");
  var questionTotal = document.getElementById("question-total");
  var feedback = document.getElementById("feedback");
  var feedbackWrap = document.getElementById("feedback-wrap");
  var answers = document.getElementById("answers");
  var resultScore = document.getElementById("result-score");
  var medalStage = document.getElementById("medal-stage");
  var medalWrap = document.getElementById("medal-wrap");
  var medalDisplay = document.getElementById("medal-display");
  var medalCheer = document.getElementById("medal-cheer");
  var resultMessage = document.getElementById("result-message");

  var MEDAL_INFO = {
    gold: { emoji: "🥇", message: "ぜんぶ せいかい！ かんぺき！" },
    silver: { emoji: "🥈", message: "とても じょうず！" },
    bronze: { emoji: "🥉", message: "がんばったね！" },
  };

  function getMedalTier(correctCount) {
    if (correctCount === TOTAL) {
      return "gold";
    }
    if (correctCount >= Math.ceil(TOTAL * 0.7)) {
      return "silver";
    }
    if (correctCount >= Math.ceil(TOTAL * 0.4)) {
      return "bronze";
    }
    return "none";
  }
  var app = document.querySelector(".app");

  var questions = [];
  var currentIndex = 0;
  var score = 0;
  var answered = false;
  var quizSpeechEnabled = false;
  var japaneseVoice = null;
  var speechGeneration = 0;

  /** 幼児向け読み上げ */
  var SPEECH_RATE = 0.72;
  var SPEECH_PITCH = 1.08;
  var SPEECH_GAP_MS = 320;

  /* --- 読み上げ（speechSynthesis） --- */
  function scoreJapaneseVoice(voice) {
    var name = voice.name || "";
    var lang = (voice.lang || "").toLowerCase();
    if (lang.indexOf("ja") !== 0) {
      return -1;
    }
    if (name.indexOf("Google 日本語") !== -1 || name.indexOf("Google Japanese") !== -1) {
      return 100;
    }
    if (name.indexOf("Kyoko") !== -1) {
      return 96;
    }
    if (name.indexOf("Haruka") !== -1 || name.indexOf("Nanami") !== -1) {
      return 88;
    }
    if (name.indexOf("Google") !== -1) {
      return 85;
    }
    if (name.indexOf("O-Ren") !== -1 || name.indexOf("Hattori") !== -1) {
      return 78;
    }
    if (lang === "ja-jp" && voice.localService) {
      return 70;
    }
    if (voice.localService) {
      return 55;
    }
    return 25;
  }

  function pickJapaneseVoice(voices) {
    var best = null;
    var bestScore = -1;
    var i;
    for (i = 0; i < voices.length; i += 1) {
      var s = scoreJapaneseVoice(voices[i]);
      if (s > bestScore) {
        bestScore = s;
        best = voices[i];
      }
    }
    return best;
  }

  function refreshJapaneseVoice() {
    if (!window.speechSynthesis) {
      return;
    }
    var voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      japaneseVoice = pickJapaneseVoice(voices);
    }
  }

  function initSpeech() {
    if (!window.speechSynthesis) {
      return;
    }
    refreshJapaneseVoice();
    window.speechSynthesis.onvoiceschanged = refreshJapaneseVoice;
  }

  function warmupSpeech() {
    if (!window.speechSynthesis) {
      return;
    }
    window.speechSynthesis.resume();
    refreshJapaneseVoice();
  }

  function ensureJapaneseVoice() {
    refreshJapaneseVoice();
  }

  function normalizeSpeechText(text) {
    return String(text).replace(/\s+/g, "");
  }

  function stopSpeech() {
    speechGeneration += 1;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function createUtterance(text, options) {
    var opts = options || {};
    var utterance = new SpeechSynthesisUtterance(normalizeSpeechText(text));
    utterance.lang = "ja-JP";
    utterance.rate = opts.rate != null ? opts.rate : SPEECH_RATE;
    utterance.pitch = opts.pitch != null ? opts.pitch : SPEECH_PITCH;
    utterance.volume = 1;
    if (japaneseVoice) {
      utterance.voice = japaneseVoice;
    }
    return utterance;
  }

  /**
   * 文を分けて順番に読む（間をあけて幼児向けに）
   * @param {string[]} parts
   * @param {{ requireQuiz?: boolean, rate?: number, gapMs?: number }} options
   */
  function speakSequence(parts, options) {
    var opts = options || {};
    var list = [];
    var gen;
    var index;
    var gapMs;

    if (!window.speechSynthesis) {
      return;
    }
    if (opts.requireQuiz && !quizSpeechEnabled) {
      return;
    }

    parts.forEach(function (p) {
      if (p) {
        list.push(normalizeSpeechText(p));
      }
    });
    if (list.length === 0) {
      return;
    }

    ensureJapaneseVoice();
    stopSpeech();
    gen = speechGeneration;
    index = 0;
    gapMs = opts.gapMs != null ? opts.gapMs : SPEECH_GAP_MS;

    function speakNext() {
      var utterance;
      if (gen !== speechGeneration || index >= list.length) {
        return;
      }
      utterance = createUtterance(list[index], opts);
      utterance.onend = function () {
        if (gen !== speechGeneration) {
          return;
        }
        index += 1;
        if (index < list.length) {
          setTimeout(speakNext, gapMs);
        }
      };
      utterance.onerror = function () {
        if (gen !== speechGeneration) {
          return;
        }
        index += 1;
        if (index < list.length) {
          setTimeout(speakNext, gapMs);
        }
      };
      window.speechSynthesis.speak(utterance);
    }

    speakNext();
  }

  function speakQuestion(askName) {
    speakSequence(
      ["これは", askName, "ですか？"],
      { requireQuiz: true, gapMs: 380 }
    );
  }

  function speakGuide(name, desc) {
    speakSequence([name, desc], { gapMs: 450 });
  }

  /* --- 効果音（Web Audio API・外部ファイルなし） --- */
  var audioCtx = null;
  var masterGain = null;
  var MASTER_VOLUME = 0.1;

  function initAudio() {
    if (audioCtx) {
      return audioCtx;
    }
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      return null;
    }
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = MASTER_VOLUME;
    masterGain.connect(audioCtx.destination);
    return audioCtx;
  }

  function unlockAudio() {
    initAudio();
    if (!audioCtx) {
      return Promise.resolve();
    }
    if (audioCtx.state === "suspended") {
      return audioCtx.resume();
    }
    return Promise.resolve();
  }

  function playToneAt(freq, start, duration, volume, type) {
    if (!audioCtx || !masterGain) {
      return;
    }
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(masterGain);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.001), start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  /** 正解：ピンポーン（高い2音） */
  function playCorrectSound() {
    unlockAudio().then(function () {
      if (!audioCtx) {
        return;
      }
      var t = audioCtx.currentTime;
      playToneAt(659.25, t, 0.11, 0.35, "sine");
      playToneAt(987.77, t + 0.13, 0.22, 0.4, "sine");
    });
  }

  /** 不正解：ブブー（低い2連ブザー） */
  function playWrongSound() {
    unlockAudio().then(function () {
      if (!audioCtx) {
        return;
      }
      var t = audioCtx.currentTime;
      playBuzzAt(165, t, 0.16, 0.45);
      playBuzzAt(155, t + 0.2, 0.2, 0.4);
    });
  }

  function playBuzzAt(freq, start, duration, volume) {
    if (!audioCtx || !masterGain) {
      return;
    }
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    var filter = audioCtx.createBiquadFilter();
    osc.type = "square";
    osc.frequency.value = freq;
    filter.type = "lowpass";
    filter.frequency.value = 320;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.001), start + 0.015);
    gain.gain.setValueAtTime(volume * 0.85, start + duration * 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  /** 終了：拍手っぽいノイズの連打 */
  function playApplauseSound() {
    unlockAudio().then(function () {
      if (!audioCtx || !masterGain) {
        return;
      }
      var t0 = audioCtx.currentTime;
      var count = 16;
      var i;
      for (i = 0; i < count; i += 1) {
        (function (index) {
          var start = t0 + index * 0.065 + Math.random() * 0.035;
          var dur = 0.04 + Math.random() * 0.05;
          playClapBurst(start, dur);
        })(i);
      }
    });
  }

  function playClapBurst(start, duration) {
    var bufferSize = Math.floor(audioCtx.sampleRate * duration);
    var buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    var data = buffer.getChannelData(0);
    var j;
    for (j = 0; j < bufferSize; j += 1) {
      data[j] = (Math.random() * 2 - 1) * (1 - j / bufferSize);
    }
    var source = audioCtx.createBufferSource();
    var filter = audioCtx.createBiquadFilter();
    var gain = audioCtx.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = 1200 + Math.random() * 800;
    filter.Q.value = 0.6;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    var vol = 0.12 + Math.random() * 0.1;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    source.start(start);
    source.stop(start + duration + 0.02);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  /** ランダムに TOTAL 問を出題（○×をランダム） */
  function buildQuestions() {
    var list = shuffle(VEHICLES.slice()).slice(0, TOTAL);
    return list.map(function (askVehicle) {
      var isYes = Math.random() < 0.5;
      var showVehicle;
      if (isYes) {
        showVehicle = askVehicle;
      } else {
        var others = VEHICLES.filter(function (v) {
          return v.id !== askVehicle.id;
        });
        showVehicle = others[Math.floor(Math.random() * others.length)];
      }
      return {
        askName: askVehicle.name,
        showId: showVehicle.id,
        theme: askVehicle.theme,
        correctAnswer: isYes ? "yes" : "no",
      };
    });
  }

  function closeZukanDetail() {
    if (!zukanDetail) {
      return;
    }
    zukanDetail.classList.add("hidden");
    document.body.classList.remove("zukan-detail-open");
    stopSpeech();
  }

  function openZukanDetail(vehicleId) {
    var vehicle = getVehicleById(vehicleId);
    if (!vehicle || !zukanDetail) {
      return;
    }
    mountVehicleMedia(zukanDetailArt, vehicle.id, { mini: false });
    zukanDetailCard.className =
      "vehicle-card vehicle-card--detail vehicle-card--" + vehicle.id;
    zukanDetailName.textContent = vehicle.name;
    zukanDetailDesc.textContent = vehicle.desc;
    zukanDetail.classList.remove("hidden");
    document.body.classList.add("zukan-detail-open");
    setPageTheme(vehicle.theme);
    setTimeout(function () {
      speakGuide(vehicle.name, vehicle.desc);
    }, 300);
  }

  function openZukan() {
    stopSpeech();
    quizSpeechEnabled = false;
    closeZukanDetail();
    setPageTheme("default");
    showScreen(screenZukan);
  }

  function goToHome() {
    stopSpeech();
    quizSpeechEnabled = false;
    closeZukanDetail();
    setPageTheme("default");
    showScreen(screenStart);
  }

  function showScreen(screen) {
    closeZukanDetail();
    ALL_SCREENS.forEach(function (el) {
      el.classList.remove("screen--active");
    });
    screen.classList.add("screen--active");
  }

  function startQuiz() {
    questions = buildQuestions();
    currentIndex = 0;
    score = 0;
    quizSpeechEnabled = true;
    if (questionTotal) {
      questionTotal.textContent = String(TOTAL);
    }
    showScreen(screenQuiz);
    showQuestion();
  }

  function renderVehicleCard(vehicleId) {
    var id = vehicleId || "train";
    mountVehicleMedia(vehicleArt, id, { mini: false });
    vehicleCard.className =
      "vehicle-card vehicle-card--float vehicle-card--" + id;
    vehicleCard.classList.remove("shake", "bounce", "vehicle-card--pop");
  }

  function showQuestion() {
    answered = false;
    var q = questions[currentIndex];
    questionNum.textContent = String(currentIndex + 1);
    renderVehicleCard(q.showId);
    void vehicleCard.offsetWidth;
    vehicleCard.classList.add("vehicle-card--pop");
    setTimeout(function () {
      vehicleCard.classList.remove("vehicle-card--pop");
    }, 600);
    questionText.textContent = "これは " + q.askName + "？";
    setPageTheme(q.theme);
    feedback.textContent = "";
    feedback.className = "feedback";
    feedbackWrap.classList.remove("feedback-wrap--sparkle");
    answers.classList.remove("disabled");
    btnNext.classList.add("hidden");
    setTimeout(function () {
      speakQuestion(q.askName);
    }, 350);
  }

  function onAnswer(choice) {
    if (answered) return;
    answered = true;
    answers.classList.add("disabled");

    var q = questions[currentIndex];
    var correct = choice === q.correctAnswer;

    if (correct) {
      score += 1;
      feedback.textContent = "せいかい！";
      feedback.className = "feedback feedback--correct";
      feedbackWrap.classList.remove("feedback-wrap--sparkle");
      void feedbackWrap.offsetWidth;
      feedbackWrap.classList.add("feedback-wrap--sparkle");
      vehicleCard.classList.add("bounce");
      app.classList.add("flash-correct");
      playCorrectSound();
    } else {
      feedback.textContent = "ざんねん…";
      feedback.className = "feedback feedback--wrong";
      vehicleCard.classList.add("shake");
      app.classList.add("flash-wrong");
      playWrongSound();
    }

    setTimeout(function () {
      app.classList.remove("flash-correct", "flash-wrong");
    }, 450);

    if (currentIndex < TOTAL - 1) {
      btnNext.classList.remove("hidden");
    } else {
      setTimeout(showResult, 900);
    }
  }

  function showResult() {
    stopSpeech();
    var tier = getMedalTier(score);
    var info = MEDAL_INFO[tier];

    resultScore.textContent =
      TOTAL + "もんちゅう " + score + "もん せいかい";

    medalStage.className = "medal-stage medal-stage--" + tier;
    medalStage.classList.remove("medal-stage--celebrate", "medal-stage--cheer");

    if (tier === "none") {
      medalCheer.classList.remove("hidden");
      medalWrap.classList.add("hidden");
      resultMessage.textContent = "つぎは がんばろう！";
    } else {
      medalCheer.classList.add("hidden");
      medalWrap.classList.remove("hidden");
      medalDisplay.textContent = info.emoji;
      resultMessage.textContent = info.message;
    }

    setPageTheme("default");
    showScreen(screenResult);

    void medalStage.offsetWidth;
    if (tier === "none") {
      medalStage.classList.add("medal-stage--cheer");
    } else {
      medalStage.classList.add("medal-stage--celebrate");
      playApplauseSound();
    }
  }

  function nextQuestion() {
    currentIndex += 1;
    if (currentIndex >= TOTAL) {
      showResult();
      return;
    }
    showQuestion();
  }

  function onFirstTouch() {
    unlockAudio();
    warmupSpeech();
  }

  btnStart.addEventListener("click", function () {
    onFirstTouch();
    startQuiz();
  });
  btnYes.addEventListener("click", function () {
    onFirstTouch();
    onAnswer("yes");
  });
  btnNo.addEventListener("click", function () {
    onFirstTouch();
    onAnswer("no");
  });
  btnNext.addEventListener("click", nextQuestion);
  btnRetry.addEventListener("click", function () {
    onFirstTouch();
    startQuiz();
  });

  btnHome.addEventListener("click", goToHome);

  btnZukan.addEventListener("click", function () {
    onFirstTouch();
    openZukan();
  });

  btnZukanBack.addEventListener("click", function () {
    closeZukanDetail();
    stopSpeech();
    setPageTheme("default");
    showScreen(screenStart);
  });

  btnZukanClose.addEventListener("click", closeZukanDetail);

  zukanDetail.addEventListener("click", function (e) {
    if (e.target === zukanDetail) {
      closeZukanDetail();
    }
  });

  function initZukanGrid() {
    if (!zukanGrid) {
      return;
    }
    zukanGrid.innerHTML = "";
    VEHICLES.forEach(function (vehicle) {
      var item = document.createElement("button");
      var media = document.createElement("div");
      var label = document.createElement("span");
      item.type = "button";
      item.className = "zukan-item zukan-item--" + vehicle.id;
      media.className = "zukan-item__media";
      label.className = "zukan-item__name";
      label.textContent = vehicle.name;
      item.appendChild(media);
      item.appendChild(label);
      item.addEventListener("click", function () {
        openZukanDetail(vehicle.id);
      });
      mountVehicleMedia(media, vehicle.id, { mini: true });
      zukanGrid.appendChild(item);
    });
  }

  function initStartVehicles() {
    if (!startVehicles) {
      return;
    }
    var ids = ["shinkansen", "bus", "firetruck", "airplane"];
    ids.forEach(function (id) {
      var mini = document.createElement("div");
      var media = document.createElement("div");
      mini.className = "start-vehicle-mini start-vehicle-mini--" + id;
      media.className = "start-vehicle-mini__media";
      mini.appendChild(media);
      mountVehicleMedia(media, id, { mini: true });
      startVehicles.appendChild(mini);
    });
  }

  ALL_SCREENS = [screenStart, screenQuiz, screenResult, screenZukan];

  initStartVehicles();
  initZukanGrid();
  initSpeech();
})();
