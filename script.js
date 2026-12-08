// ========================
// LENNI ROCKSTAR ACADEMY
// ========================

let currentAnswer = 0;
let guitars = 0;
let solvedToday = 0;
let highscore = Number(
    localStorage.getItem("lenniHighscore") || 0
);

let firstTaskMedal = false;
let challengeTarget = 20;

const praiseText = [
  "Genau richtig!",
  "Mega, Lenni!",
  "Rockstar!",
  "Stark!"
];

const praiseEmoji = [
  "😎",
  "🔥",
  "🎸",
  "🚀"
];

// ------------------------
// INIT
// ------------------------

window.onload = () => {

    loadData();
    generateTask();

    document
        .getElementById("checkBtn")
        .addEventListener("click", checkAnswer);

    document
        .getElementById("newBtn")
        .addEventListener("click", generateTask);

    document
        .getElementById("speakBtn")
        .addEventListener("click", speakTask);

    document
        .getElementById("answer")
        .addEventListener("keydown", handleEnter);

};

// ------------------------
// ENTER
// ------------------------

function handleEnter(e){

    if(e.key === "Enter"){

        checkAnswer();

    }

}

// ------------------------
// AUFGABEN
// ------------------------

function generateTask() {

    const opField =
        document.getElementById("operation");

    let operation =
        opField.value;

    const min =
        Number(
            document.getElementById("minNumber").value
        );

    const max =
        Number(
            document.getElementById("maxNumber").value
        );

    if (min >= max) {
        alert("Obergrenze muss größer sein.");
        return;
    }

    const ops = [
        "+",
        "-",
        "*",
        "/"
    ];

    if (operation === "mix") {
        operation =
            ops[
                Math.floor(
                    Math.random() * ops.length
                )
            ];
    }

    let a, b;

    switch (operation) {

        case "+":
            a = random(min, max);
            b = random(min, max);

            currentAnswer = a + b;
            break;

        case "-":
            a = random(min, max);
            b = random(min, max);

            if (b > a) {
                [a, b] = [b, a];
            }

            currentAnswer = a - b;
            break;

        case "*":
            a = random(min, max);
            b = random(min, max);

            currentAnswer = a * b;
            break;

        case "/":

            do {
                a = random(min, max);
                b = random(min, max);
            }
            while (b === 0 || a % b !== 0);

            currentAnswer = a / b;
            break;
    }

    document.getElementById("task").innerHTML =
        `${a} ${operation} ${b}`;

    document.getElementById("answer").value = "";

    document.getElementById("answer").focus();
}

// ------------------------
// LÖSUNG PRÜFEN
// ------------------------

function checkAnswer(){

    const value =
    Number(
      document.getElementById(
        "answer"
      ).value
    );

    const feedback =
    document.getElementById(
      "feedback"
    );

    if(value === currentAnswer){

        feedback.className =
        "correct";

        feedback.innerHTML =
    praiseText[
        Math.floor(
            Math.random() *
            praiseText.length
        )
    ];

        guitars++;

        solvedToday++;

        updateGame();

        speak(
          feedback.innerText
        );

        rideSkater();

        createConfetti();

        generateTask();
		
		} else {

        feedback.className =
        "wrong";

        feedback.innerHTML =
        `❌ Die richtige Antwort war ${currentAnswer}<br>
         🎲 Neue Aufgabe kommt...`;

        guitars =
        Math.max(0, guitars - 1);

        updateGame();

        speak(
          `Leider falsch. Die richtige Antwort war ${currentAnswer}`
        );

        crashSkater();

        setTimeout(() => {

            generateTask();

            document.getElementById(
                "feedback"
            ).innerHTML = "";

        }, 2000);

    }

}

  
function random(min,max){

    return Math.floor(
        Math.random() *
        (max-min+1)
    ) + min;

}



// ------------------------
// UPDATE
// ------------------------

function updateGame(){

    document.getElementById(
  "guitarCount"
).innerHTML =
  `🎸 x ${guitars}`;

    if(guitars > highscore){

        highscore = guitars;

        localStorage.setItem(
          "lenniHighscore",
          highscore
        );
    }

    document.getElementById(
      "highscore"
    ).textContent =
      highscore;

    updateLevel();

    updateChallenge();

    unlockMedals();

}

// ------------------------
// LEVEL
// ------------------------

function updateLevel(){

    let level = "ROOKIE";

    if(guitars >= 5)
        level = "SKATER";

    if(guitars >= 15)
        level = "ROCKSTAR";

    if(guitars >= 30)
        level = "GUITAR HERO";

    if(guitars >= 50)
        level = "MATHE-MONSTER";

    document
        .getElementById("level")
        .textContent =
        level;

}

// ------------------------
// CHALLENGE
// ------------------------

function updateChallenge(){

    const percent =
    Math.min(
      100,
      solvedToday /
      challengeTarget *
      100
    );

    document
        .getElementById(
          "challengeProgress"
        )
        .style.width =
        percent + "%";

    document
        .getElementById(
          "challengeCounter"
        )
        .textContent =
        `${solvedToday} / ${challengeTarget}`;

}

// ------------------------
// MEDAILLEN
// ------------------------

function unlockMedals(){

    const medals =
    document.querySelectorAll(
      ".medal"
    );

    if(solvedToday >= 1){

        medals[0]
        .classList.remove("locked");
    }

    if(solvedToday >= 10){

        medals[1]
        .classList.remove("locked");
    }

    if(guitars >= 20){

        medals[2]
        .classList.remove("locked");
    }

    if(guitars >= 50){

        medals[3]
        .classList.remove("locked");
    }

}

// ------------------------
// SPEECH
// ------------------------

function speak(text){

    speechSynthesis.cancel();

    const voices = speechSynthesis.getVoices();

    const stefan = voices.find(
        v => v.name.includes("Stefan")
    );

    const utter =
        new SpeechSynthesisUtterance(text);

    if(stefan){
        utter.voice = stefan;
    }

    utter.lang = "de-DE";
    utter.rate = 1.0;
    utter.pitch = 1.25;

    console.log(
        "SPRECHE:",
        text,
        "MIT:",
        utter.voice?.name
    );

    speechSynthesis.speak(utter);
}

function speakTask(){

    const text =
    document.getElementById(
      "task"
    ).innerText;

    speak(text);
}

// ------------------------
// SKATER
// ------------------------

// ------------------------
// SKATER
// ------------------------

function rideSkater(){

    const skater =
      document.getElementById("skater");

    const skaterImg =
      document.querySelector("#skater img");

    skater.classList.remove(
  "skate-ride"
);

skater.classList.remove(
  "skate-crash"
);

    void skater.offsetWidth;

    skater.classList.add("skate-ride");
const dust =
    document.getElementById("dust");
	setTimeout(() => {

    dust.classList.remove("active");
    void dust.offsetWidth;
    dust.classList.add("active");

}, 1300);
    if(skaterImg){
        skaterImg.src =
          "assets/skater_ride.png";
    }

    setTimeout(() => {

        if(skaterImg){
            skaterImg.src =
              "assets/skater_idle.png";
        }

    },2600);

}

function crashSkater(){

    const skater =
      document.getElementById("skater");

    const skaterImg =
      document.querySelector("#skater img");

    skater.classList.remove(
  "skate-crash"
);

skater.classList.remove(
  "skate-ride"
);

    void skater.offsetWidth;

    skater.classList.add("skate-crash");

    if(skaterImg){
        skaterImg.src =
          "assets/skater_crash.png";
    }

    setTimeout(() => {

        if(skaterImg){
            skaterImg.src =
              "assets/skater_idle.png";
        }

    },1400);

}

// ------------------------
// KONFETTI
// ------------------------

function createConfetti(){

    const container =
    document.getElementById(
      "confettiContainer"
    );

    for(let i=0;i<30;i++){

        const piece =
        document.createElement("div");

        piece.classList.add(
          "confetti"
        );

        piece.style.left =
        Math.random()*20 + "vw";

        piece.style.background =
        [
          "#00e5ff",
          "#ff7b00",
          "#00ff88",
          "#ff00ff"
        ][
          Math.floor(
            Math.random()*4
          )
        ];

        container.appendChild(
          piece
        );

        setTimeout(()=>{

            piece.remove();

        },2000);

    }

}

// ------------------------
// STORAGE
// ------------------------

function loadData(){

    document
      .getElementById(
        "highscore"
      )
      .textContent =
      highscore;

}

// ------------------------
// HELPER
// ------------------------

function random(min,max){

    return Math.floor(
        Math.random() *
        (max-min+1)
    ) + min;

}