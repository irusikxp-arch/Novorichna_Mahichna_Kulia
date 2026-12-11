(() => {"use strict";
  const predictions = [
    "На тебе чекає відкриття, яке запалить цікавість і подарує нову ідею. Не бійся досліджувати незнайоме!",
    "Цього року ти знайдеш справу, у якій зможеш проявити свій особливий талант. Дай собі шанс спробувати!",
    "На тебе чекає знайомство, з якого може початися міцна дружба. Будь відкритим до добрих людей.",
    "Одна з твоїх маленьких щоденних перемог перетвориться на велику гордість. Помічай власний прогрес!",
    "Твоя смілива ідея знайде підтримку. Не ховай її — поділися нею з тими, кому довіряєш.",
    "У новому році ти здивуєш себе тим, скільки всього можеш навчитися. Крок за кроком — і все вдасться!",
    "На тебе чекає день, сповнений сміху, приємних зустрічей і несподіваних хороших новин.",
    "Ти відкриєш новий спосіб розв’язувати складні завдання. Твоя допитливість стане суперсилою!",
    "Одна добра справа повернеться до тебе теплом і вдячністю. Добро завжди знаходить дорогу.",
    "Цього року ти зробиш крок до мрії, яка давно живе у твоїх думках. Почни з маленького плану!",
    "На тебе чекає творче натхнення: малюй, вигадуй, конструюй, пиши або створюй щось власне.",
    "Ти знайдеш нове захоплення, яке подарує багато радості й цікавих знайомств.",
    "У потрібний момент ти згадаєш, наскільки сильним і наполегливим можеш бути. Вір у себе!",
    "На тебе чекає приємний сюрприз від людини, від якої ти цього зовсім не очікуєш.",
    "Цього року твої запитання приведуть до дивовижних відповідей. Не припиняй цікавитися світом!",
    "Ти зможеш краще організувати свій час і залишити більше місця для відпочинку, друзів та улюблених справ.",
    "Одна з твоїх відповідей стане початком цікавої розмови. Не соромся висловлювати власну думку.",
    "На тебе чекає маленька пригода, яка згодом стане чудовою історією для спогадів.",
    "Ти помітиш у собі здібність, якої раніше не цінував. Спробуй розвивати її!",
    "Цього року ти навчишся чогось корисного не лише з книжок, а й із життя.",
    "Твоя наполегливість допоможе завершити справу, яку ти давно відкладаєш. Ти ближче до мети, ніж здається.",
    "На тебе чекає момент, коли ти зможеш комусь допомогти й відчути, як багато означає твоя підтримка.",
    "У твоєму житті побільшає приводів для щирої усмішки. Не забувай ділитися нею з іншими!",
    "Ти знайдеш цікаву книжку, гру, фільм або історію, яка надихне тебе на власні звершення.",
    "Цього року ти станеш упевненішим у своїх рішеннях і навчишся сміливо говорити про важливе.",
    "На тебе чекає командний успіх. Разом із друзями ви зможете більше, ніж кожен окремо.",
    "Ти відкриєш для себе нове місце — справжнє або у світі знань. Попереду багато цікавого!",
    "Одна несподівана можливість допоможе тобі спробувати себе в новій ролі. Скажи собі: «Я спробую!»",
    "Твоя фантазія підкаже оригінальне рішення. Дозволь ідеям бути сміливими та незвичайними.",
    "Цього року ти навчишся краще чути себе, помічати свої потреби й знаходити час для відновлення сил.",
    "На тебе чекає комплімент, який нагадає: твої зусилля помічають і цінують.",
    "Ти зможеш перетворити одну мрію на конкретну ціль. Запиши її та зроби перший крок!",
    "Цього року в тебе з’явиться нагода показати свої знання й отримати заслужене визнання.",
    "Ти зустрінеш людину, яка поділиться корисною порадою або надихне тебе власним прикладом.",
    "На тебе чекає багато нових вражень. Залишайся допитливим і помічай красу навколо.",
    "Ти навчишся не здаватися після першої спроби. Кожна помилка може стати сходинкою до успіху.",
    "Одна твоя ініціатива зробить день цікавішим для багатьох. Твій голос має значення!",
    "Цього року ти знайдеш баланс між справами, відпочинком і тим, що приносить задоволення.",
    "На тебе чекає тепла зустріч або розмова, після якої на душі стане світліше.",
    "Ти зможеш пишатися собою за сміливість пробувати, зростати й залишатися собою.",
    "Твоя доброзичливість допоможе створити навколо атмосферу довіри. Почни з простого привітання!",
    "У новому році на тебе чекає цікаве досягнення. Нехай воно стане початком ще більшої мрії!",
    "Ти відкриєш, що навчатися можна по-різному: через гру, досвід, творчість і командну роботу.",
    "На тебе чекає день, коли все складеться особливо вдало. Збережи цей настрій і поділися ним!",
    "Цього року ти зробиш щось уперше — і це стане твоєю новою маленькою перемогою!"
  ];

  const $ = id => document.getElementById(id);
  const nameInput = $("studentName"), entryPanel = $("entryPanel"), afterPanel = $("afterPanel");
  const artWrap = $("heroArtWrap"), overlay = $("magicOverlay");
  let currentName = "", currentPrediction = "", previousIndex = -1, soundEnabled = false, audioContext = null;
  let exportImage = null;

  // Ілюстрація завантажується наперед. Експорт PNG надалі відбувається синхронно
  // в межах натискання кнопки — це запобігає блокуванню завантаження браузером.
  function preloadExportImage() {
    const data = window.MAIN_ART_DATA_URL;
    if (typeof data !== "string" || !data.startsWith("data:image/")) return;
    const image = new Image();
    image.onload = () => { exportImage = image; };
    image.onerror = () => { exportImage = null; };
    image.src = data;
    if (image.complete && image.naturalWidth) exportImage = image;
  }

  function randomPrediction() {
    let i = Math.floor(Math.random() * predictions.length);
    if (i === previousIndex) i = (i + 1 + Math.floor(Math.random() * (predictions.length - 1))) % predictions.length;
    previousIndex = i;
    return predictions[i];
  }

  function playChime() {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioContext = audioContext || new AC();
      if (audioContext.state === "suspended") audioContext.resume();
      const now = audioContext.currentTime;
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = audioContext.createOscillator(), g = audioContext.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, now + i * .12);
        g.gain.exponentialRampToValueAtTime(.1, now + i * .12 + .025);
        g.gain.exponentialRampToValueAtTime(.0001, now + i * .12 + .42);
        o.connect(g); g.connect(audioContext.destination); o.start(now + i * .12); o.stop(now + i * .12 + .45);
      });
    } catch (e) { console.warn("Звук недоступний", e); }
  }

  function putPrediction() {
    currentPrediction = randomPrediction();
    $("orbPrediction").textContent = currentPrediction;
    $("orbStudent").textContent = currentName;
    $("resultGreeting").textContent = `${currentName}, для тебе куля підготувала особливу зоряну підказку!`;
    $("downloadStatus").textContent = "";
    artWrap.classList.remove("is-revealing");
    void artWrap.offsetWidth;
    artWrap.classList.add("is-revealing");
    playChime();
  }

  function reveal() {
    const name = nameInput.value.trim().replace(/\s+/g, " ");
    if (!name) { $("formError").textContent = "Спочатку введи своє ім’я — куля чекає саме на тебе!"; nameInput.focus(); return; }
    $("formError").textContent = "";
    currentName = name;
    overlay.hidden = false;
    playChime();
    window.setTimeout(() => {
      overlay.hidden = true; entryPanel.hidden = true; afterPanel.hidden = false;
      putPrediction(); window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1100);
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(/\s+/), lines = []; let line = "";
    for (const word of words) {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  let preparedCardBlob = null;
  let preparedCardFile = null;

  function showIOSCardPreview(blob, filename) {
    let modal = document.getElementById("iosSaveModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "iosSaveModal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Збереження новорічної листівки");
      modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(10,7,30,.96);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow:auto;padding:18px 14px calc(24px + env(safe-area-inset-bottom));box-sizing:border-box;font-family:Arial,sans-serif";
      modal.innerHTML = '<div style="width:100%;max-width:560px;display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px"><strong style="font-size:17px">Твоя новорічна листівка</strong><button type="button" id="iosClosePreview" aria-label="Закрити" style="border:1px solid #aaa;border-radius:10px;background:transparent;color:#fff;padding:9px 13px;font-size:18px">✕</button></div><img id="iosCardPreviewImage" alt="Персональна новорічна листівка" style="display:block;width:100%;max-width:560px;height:auto;object-fit:contain;border-radius:14px;box-shadow:0 8px 35px #0008;-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default"><p style="max-width:560px;text-align:center;line-height:1.5;margin:14px 0 8px">Щоб зберегти листівку: натисни й утримуй зображення та вибери <b>«Зберегти у Фото»</b>. Або скористайся кнопкою нижче.</p><button type="button" id="iosShareCard" style="width:100%;max-width:560px;border:0;border-radius:14px;background:linear-gradient(90deg,#e9c56d,#fff0bd);color:#241747;font-weight:700;padding:15px 18px;font-size:16px">Поділитися / Зберегти листівку</button>';
      document.body.appendChild(modal);
      modal.querySelector("#iosClosePreview").addEventListener("click", () => modal.remove());
      modal.querySelector("#iosShareCard").addEventListener("click", async () => {
        try {
          if (preparedCardFile && navigator.share && (!navigator.canShare || navigator.canShare({ files: [preparedCardFile] }))) {
            await navigator.share({ files: [preparedCardFile], title: "Моє новорічне передбачення" });
            $("downloadStatus").textContent = "Відкрито меню поширення. Обери «Зберегти зображення» або «Зберегти у Файли».";
          } else {
            $("downloadStatus").textContent = "На цьому пристрої скористайся натисканням й утримуванням зображення та вибери «Зберегти у Фото».";
          }
        } catch (e) {
          if (!e || e.name !== "AbortError") console.warn("iOS share error:", e);
        }
      });
    }
    const image = modal.querySelector("#iosCardPreviewImage");
    if (image.dataset.objectUrl) URL.revokeObjectURL(image.dataset.objectUrl);
    const url = URL.createObjectURL(blob);
    image.src = url;
    image.dataset.objectUrl = url;
    preparedCardBlob = blob;
    try { preparedCardFile = new File([blob], filename, { type: "image/png" }); }
    catch (_) { preparedCardFile = null; }
    modal.style.display = "flex";
    $("downloadStatus").textContent = "Листівка готова. У вікні перегляду натисни й утримуй зображення, щоб зберегти його у Фото.";
  }

  async function downloadCard() {
    const status = $("downloadStatus"), button = $("downloadButton");
    if (!currentPrediction || !currentName) {
      status.textContent = "Спочатку введи ім’я та відкрий передбачення.";
      return;
    }
    if (!exportImage || !exportImage.complete || !exportImage.naturalWidth) {
      status.textContent = "Ілюстрація ще завантажується. Зачекай кілька секунд і натисни кнопку ще раз.";
      preloadExportImage();
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safe = currentName.toLowerCase().normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zа-яіїєґ0-9_-]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "uchень";
    const filename = `novorichne-peredbachennia-${safe}.png`;

    button.disabled = true;
    status.textContent = "Створюю твою листівку…";
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1536;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Браузер не підтримує створення зображень.");
      ctx.drawImage(exportImage, 0, 0, canvas.width, canvas.height);

      const cx = 820, cy = 470;
      const glow = ctx.createRadialGradient(cx, cy, 15, cx, cy, 270);
      glow.addColorStop(0, "rgba(91,91,194,.18)");
      glow.addColorStop(.72, "rgba(91,91,194,.10)");
      glow.addColorStop(1, "rgba(91,91,194,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.ellipse(cx, cy, 265, 265, 0, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(26,16,76,.95)"; ctx.shadowBlur = 9;
      ctx.fillStyle = "#fff0bd"; ctx.font = "bold 23px Georgia, serif";
      ctx.fillText("✧ МОЄ НОВОРІЧНЕ ПЕРЕДБАЧЕННЯ ✧", cx, 320, 460);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 28px Georgia, serif";
      ctx.fillText(currentName, cx, 365, 440);
      let size = 27, lines = [];
      while (size >= 16) {
        ctx.font = `bold ${size}px Georgia, serif`;
        lines = wrapText(ctx, currentPrediction, 430);
        if (lines.length <= 8 && lines.length * size * 1.22 <= 255) break;
        size--;
      }
      ctx.font = `bold ${size}px Georgia, serif`; ctx.fillStyle = "#fff"; ctx.shadowBlur = 11;
      const lineH = size * 1.22, startY = 455 - ((lines.length - 1) * lineH) / 2;
      lines.forEach((line, i) => ctx.fillText(line, cx, startY + i * lineH, 445));
      ctx.shadowBlur = 5; ctx.fillStyle = "#fff0bd";
      ctx.font = "bold 17px Arial, sans-serif";
      ctx.fillText("Нехай здійснюються добрі мрії! ✦", cx, 625, 440);

      const blob = await new Promise((resolve, reject) => {
        if (canvas.toBlob) {
          canvas.toBlob(result => result ? resolve(result) : reject(new Error("Safari не зміг сформувати PNG.")), "image/png");
        } else {
          try {
            const data = canvas.toDataURL("image/png");
            const parts = data.split(","), binary = atob(parts[1]);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            resolve(new Blob([bytes], { type: "image/png" }));
          } catch (err) { reject(err); }
        }
      });
      if (!blob || blob.type !== "image/png" || blob.size < 1000) {
        throw new Error("Отримано порожній або некоректний PNG-файл.");
      }

      if (isIOS) {
        // На iOS не покладаємося на автоматичне завантаження або share після await:
        // показуємо листівку в самій сторінці. Користувач може зберегти її довгим натисканням.
        showIOSCardPreview(blob, filename);
      } else {
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl; link.download = filename;
        link.style.cssText = "position:fixed;left:-10000px";
        document.body.appendChild(link); link.click(); link.remove();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
        status.textContent = "Готово! Листівку PNG завантажено. Перевір папку «Завантаження».";
      }
    } catch (error) {
      console.error("Помилка експорту PNG:", error);
      status.textContent = `Не вдалося створити листівку: ${error.message || "невідома помилка"}. Спробуй ще раз.`;
    } finally {
      button.disabled = false;
    }
  }

  function goHome() {
    afterPanel.hidden = true; entryPanel.hidden = false;
    artWrap.classList.remove("is-revealing"); $("downloadStatus").textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function createSnow() {
    const layer = $("snowLayer"), count = window.matchMedia("(max-width:600px)").matches ? 20 : 40;
    for (let i = 0; i < count; i++) {
      const f = document.createElement("span"); f.className = "snowflake"; f.textContent = i % 5 === 0 ? "✧" : "•";
      f.style.left = Math.random() * 100 + "%"; f.style.fontSize = 5 + Math.random() * 10 + "px";
      f.style.animationDuration = 9 + Math.random() * 15 + "s"; f.style.animationDelay = -Math.random() * 20 + "s";
      f.style.opacity = .2 + Math.random() * .65; layer.appendChild(f);
    }
  }

  $("revealButton").addEventListener("click", reveal);
  nameInput.addEventListener("input", () => { $("formError").textContent = ""; });
  $("anotherButton").addEventListener("click", putPrediction);
  $("homeButton").addEventListener("click", goHome);
  $("downloadButton").addEventListener("click", downloadCard);
  $("soundToggle").addEventListener("click", () => {
    soundEnabled = !soundEnabled; $("soundToggle").setAttribute("aria-pressed", String(soundEnabled));
    $("soundIcon").textContent = soundEnabled ? "♫" : "♪";
    $("soundLabel").textContent = soundEnabled ? "Звук увімкнено" : "Звук вимкнено";
    if (soundEnabled) playChime();
  });
  preloadExportImage(); createSnow();
})();
