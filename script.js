// =============================
// ELEMENTS
// =============================

const bootScreen = document.getElementById("bootScreen");
const powerButton = document.getElementById("powerButton");
const mainWebsite = document.getElementById("mainWebsite");

const messageStack = document.getElementById("messageStack");
const revealCard = document.getElementById("revealCard");
const revealHint = document.getElementById("revealHint");
const restorationScreen = document.getElementById("restorationScreen");
const introSection = document.getElementById("introSection");
const introTitle = introSection?.querySelector(".intro-title");
const restoreButton = document.getElementById("restoreButton");

const particlesLayer = document.getElementById("particles");
const heartsLayer = document.getElementById("hearts");
const friendLetter = document.getElementById("friendLetter");
const letterText = document.getElementById("letterText");
const closeLetter = document.getElementById("closeLetter");

// =============================
// WEBSITE MESSAGES
// =============================

const messages = [
  "Some jokes only we understand...",
  "One look and we both start laughing.",
  "You make ordinary moments unforgettable.",
  "Today is all about celebrating YOU 💛"
];

// =============================
// AUDIO
// =============================

const AudioCtor = window.AudioContext || window.webkitAudioContext;
const audioContext = AudioCtor ? new AudioCtor() : null;

function playTone(freq, duration, type = "sine", volume = 0.04) {

  if (!audioContext) return;

  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.type = type;
  osc.frequency.value = freq;

  gain.gain.value = volume;

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.start();

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + duration
  );

  osc.stop(audioContext.currentTime + duration);
}

// =============================
// PARTICLES
// =============================

function createParticles() {

  for (let i = 0; i < (innerWidth < 769 ? 18 : 40); i++) {

    const p = document.createElement("span");

    p.className = "particle";
    p.innerHTML = Math.random() > .5 ? "✦" : "✧";

    p.style.left = Math.random() * 100 + "%";
    p.style.top = -20 + "%";

    p.style.setProperty("--tx", (Math.random() - .5) * 300 + "px");
    p.style.animationDuration = 10 + Math.random() * 9 + "s";
    p.style.animationDelay = Math.random() * 3 + "s";

    particlesLayer.appendChild(p);
  }

  for (let i = 0; i < (innerWidth < 769 ? 10 : 20); i++) {

    const heart = document.createElement("span");

    heart.className = "heart";
    heart.innerHTML = "★";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.top = Math.random() * 100 + "%";
    heart.style.fontSize = 15 + Math.random() * 20 + "px";

    heart.style.setProperty("--drift-x",
      (Math.random() - .5) * 120 + "px");

    heart.style.setProperty("--drift-y",
      -80 - Math.random() * 100 + "px");

    heart.style.setProperty("--duration",
      8 + Math.random() * 8 + "s");

    heartsLayer.appendChild(heart);
  }

}

// =============================
// TYPEWRITER
// =============================

async function typeMessage(text, index) {

  playTone(650 + index * 120, 0.12, "triangle");

  if (messageStack.children.length) {

    const old = messageStack.lastElementChild;

    old.classList.add("exit");

    setTimeout(() => old.remove(), 700);

  }

  const line = document.createElement("div");

  line.className = "message-line";

  const cursor = document.createElement("span");

  cursor.className = "cursor";

  line.appendChild(cursor);

  messageStack.appendChild(line);

  requestAnimationFrame(() => line.classList.add("active"));

  for (let i = 0; i < text.length; i++) {

    const span = document.createElement("span");

    span.textContent = text[i];

    line.insertBefore(span, cursor);

    await new Promise(r => setTimeout(r, 90));

  }

  await new Promise(r => setTimeout(r, 1700));

}

// =============================
// MESSAGE SEQUENCE
// =============================

async function typeIntroText() {
  if (!introTitle || !introSection) return;

  introSection.classList.remove("hidden");
  introTitle.innerHTML = "";

  const text = "Life is funnier\nwith a best friend\nlike you, Preet!";
  const lines = text.split("\n");

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    const line = lines[lineIndex];
    const lineElement = document.createElement("div");
    lineElement.className = "intro-line";
    introTitle.appendChild(lineElement);

    for (let i = 0; i < line.length; i++) {
      const charSpan = document.createElement("span");
      charSpan.textContent = line[i] === " " ? "\u00A0" : line[i];
      lineElement.appendChild(charSpan);
      await new Promise(r => setTimeout(r, 75));
    }

    if (lineIndex < lines.length - 1) {
      await new Promise(r => setTimeout(r, 350));
    }
  }

  await new Promise(r => setTimeout(r, 1200));

  introSection.style.transition = "opacity 0.8s ease";
  introSection.style.opacity = "0";

  await new Promise(r => setTimeout(r, 900));
  introSection.classList.add("hidden");
  introSection.style.opacity = "1";

  if (revealHint) {
    revealHint.classList.remove("hidden");
    revealHint.style.opacity = "1";
    revealHint.style.pointerEvents = "auto";
    revealHint.textContent = "Tap here to reveal";
  }
}

async function runSequence() {

  for (let i = 0; i < messages.length; i++) {

    await typeMessage(messages[i], i);

  }

  playTone(900, .15);

  playTone(1200, .25);

  document.querySelector(".message-box").classList.remove("playing");
  revealCard.classList.add("show");
  window.scrollTo(0, 0);
}

function revealBirthdayCard() {
  if (revealHint.classList.contains("hidden")) return;
  revealHint.classList.add("hidden");
  document.querySelector(".message-box").classList.add("playing");
  playTone(900, .15);
  runSequence();
}

window.revealBirthdayCard = revealBirthdayCard;

let letterTimer;
function closeFriendLetter() {
  clearTimeout(letterTimer);
  if (!friendLetter) return;
  friendLetter.classList.add("hidden");
}

function openFriendLetter() {
  if (!friendLetter || !letterText) return;
  friendLetter.classList.remove("hidden");
  letterText.innerHTML = "";
  letterText.parentElement.scrollTop = 0;
  let i = 0;

  function type() {
    if (i < letterMessage.length) {
      letterText.append(letterMessage.charAt(i));
      i++;
      letterTimer = setTimeout(type, 45);
    }
  }

  type();
}

closeLetter?.addEventListener("click", (e) => {
  e.stopPropagation();
  closeFriendLetter();
});

friendLetter?.addEventListener("click", (e) => {
  if (e.target === friendLetter) {
    closeFriendLetter();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && friendLetter && !friendLetter.classList.contains("hidden")) {
    closeFriendLetter();
  }
});

// =============================
// RESTORATION SCREEN
// =============================

function showRestorationScreen() {
  if (!restorationScreen || !introSection) return;

  restorationScreen.classList.remove("hidden");
  introSection.classList.add("hidden");

  const box = restorationScreen.querySelector(".restoration-box");
  if (!box) return;

  box.innerHTML = `
    <h3>Would you like to restore happiness?</h3>
    <button id="restoreButton">YES</button>
  `;

  const button = box.querySelector("#restoreButton");
  button?.addEventListener("click", startRestorationSequence);
}

function startRestorationSequence() {
  if (!restorationScreen || !introSection) return;

  const box = restorationScreen.querySelector(".restoration-box");
  if (!box) return;

  const steps = [
    { label: "Restoring memories...", percent: "■■□□□□□□□□ 15%" },
    { label: "Loading smiles...", percent: "■■■■■□□□□□ 52%" },
    { label: "Loading laughter...", percent: "■■■■■■■■□□ 88%" },
    { label: "Loading affection...", percent: "■■■■■■■■■■ 100%" },
    { label: "Welcome back 💛", percent: "" }
  ];

  let index = 0;

  const goToIntro = () => {

    restorationScreen.style.transition = "opacity .8s ease";
    restorationScreen.style.opacity = "0";

    setTimeout(() => {

        restorationScreen.classList.add("hidden");

        introSection.classList.remove("hidden");
        introSection.style.opacity = "1";

        revealHint.classList.add("hidden");

        typeIntroText();

    },800);

};

  const updateStep = () => {
    if (!box) return;

    const step = steps[index];
    if (!step) return;

    box.innerHTML = `
      <h3>${step.label}</h3>
      ${step.percent ? `<p class="restore-progress">${step.percent}</p>` : ""}
    `;

    index += 1;

    if (index < steps.length) {
      setTimeout(updateStep, 1450);
    } else {
      setTimeout(goToIntro, 2200);
    }
  };

  setTimeout(updateStep, 700);
}

// =============================
// POWER BUTTON
// =============================

powerButton.addEventListener("click", async () => {

  if (audioContext?.state === "suspended") {
    await audioContext.resume();
  }

  playTone(520, .2);

  playTone(780, .25);

  powerButton.disabled = true;

  // fade boot screen

  bootScreen.style.transition = "opacity 1s";

  bootScreen.style.opacity = "0";

  // black transition

  setTimeout(() => {

    bootScreen.innerHTML = "";

    bootScreen.style.opacity = "1";

    bootScreen.style.background = "#000";

    const heart = document.createElement("div");

    heart.innerHTML = "💛";

    heart.style.position = "absolute";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.transform = "translate(-50%,-50%)";
    heart.style.fontSize = "70px";
    heart.style.animation = "pulse 2s infinite";

    bootScreen.appendChild(heart);

    const text = document.createElement("div");

    text.innerHTML = "Power Restored";

    text.style.position = "absolute";
    text.style.left = "50%";
    text.style.top = "60%";
    text.style.width = "100%";
    text.style.transform = "translate(-50%, -50%)";
    text.style.textAlign = "center";
    text.style.color = "white";
    text.style.fontSize = "clamp(18px, 6vw, 28px)";
    text.style.letterSpacing = "4px";
    text.style.fontFamily = "Arial";

    bootScreen.appendChild(text);

  },1000);

  // reveal website

  setTimeout(() => {

    bootScreen.style.opacity = "0";

    setTimeout(() => {

      bootScreen.remove();

      mainWebsite.classList.remove("hidden");

      createParticles();
      showRestorationScreen();

    },800);

  },3500);

});

// =============================
// REVEAL HINT
// =============================

revealHint?.addEventListener("click", (e) => {
  e.stopPropagation();
  revealBirthdayCard();
});

// =============================
// SECRET CLICK EFFECT
// =============================

document.addEventListener("click",(e)=>{

  if(e.target.id==="powerButton") return;

  const heart=document.createElement("div");

  heart.innerHTML="💛";

  heart.style.position="fixed";
  heart.style.left=e.clientX+"px";
  heart.style.top=e.clientY+"px";
  heart.style.pointerEvents="none";
  heart.style.fontSize="24px";
  heart.style.transition="2.5s";

  document.body.appendChild(heart);

  requestAnimationFrame(()=>{

      heart.style.transform="translateY(-120px) scale(2)";
      heart.style.opacity="0";

  });

  setTimeout(()=>heart.remove(),2500);

});
// =============================
// FRIEND LETTER TRIGGER
// =============================

const letterMessage = `Dear Preet,

Hey preetu,,
Its a small secret message.. 
pta ni milu ke mnu dasna pana ehde bare 😅😅
Chalo message shuru karde aa hun🫢
Special day te mere special buddy layi kuj words.
First of all tuhanu eh dasna ji tusi sachi bahut perfect ho 
Tuhada nature bhala jeyada sweet aa 
Tuhade looks ohdu vi ghant ne 

Yr tuhade nal gal karke vakhri vibes aundia 
Puria avde vargia ne 
Like jive mera hi part hove 

Is to vakh tuhade layi daily new feels aundia ne 
Dino din tuhade close aunda lagda 
Dar vi lagda ohde nal hi kite tuhadi avdiya stupid galla nah hurt nah karda 
Kite meri demands karke dur hi nah javdo 
Fr vi bs ehna k comfortably tuhanu kuj vi bol dina 

Tuhada husna mnu ehda feel hunda ki meri mission pura ho gya 
Mnu vi chaa chad da tuhanu khush dekh ke 

Bs mnu eh ni smj aunda ki tuhanu eh kive feel karvava ki tusi vi kuj vi push sako mere to 
Kyu ki mnu feel hunda tuhada dil ta hunda pushan da but tuhanu lagda kite judge karuga ma bs tahi pushde ni 

Bs tuhanu ehna k comfortable karna ki tusi bs soche bina bs mere nal share kardo sb 

Vase its your birthday but i sharing my thoughts 😅
Pta ni eh sahi aa ke kuj hor boli da hunda 😅
Hje ta hor vi bahut kuj ha dasan wala but smj ni aunda kive smjava 
Jina k mnu smj aya ma likh dita 

Baki je kuj galat likhya gya hove ja kuj galat action kita hove ta maff kardo je 

Overall i wish ki tusi khush ravo avdi life vch 
Rb tuhadiya saria wish puria kare 
Tuhanu lambi te ek successful life bakshe 

Happy birthday, 
My bestie 
My new crime partner 
My bff
My mate 
My preetu 😘……..
💛`;

const birthdayBtn = document.getElementById("birthdayLetterBtn");

birthdayBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    openFriendLetter();
});