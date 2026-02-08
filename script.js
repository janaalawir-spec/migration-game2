let questions = [
  { q: "تعلم لغة جديدة بسبب الهجرة يؤثر على:", correct: 0 },
  { q: "تحويل الأموال من المهاجرين لأهلهم يؤثر على:", correct: 1 },
  { q: "فتح مشروع لمهاجر في بلد جديد يؤثر على:", correct: 2 },
  { q: "اختلاط العادات والتقاليد بين الشعوب هو تأثير:", correct: 0 },
  { q: "الهجرة تساهم في دعم سوق العمل في الدولة المستقبلة:", correct: 1 },
  { q: "تغيير الهوية والانتماء بسبب الهجرة هو تأثير:", correct: 0 },
  { q: "الاعتماد على العمالة المهاجرة يؤثر على الاقتصاد:", correct: 1 }
];

// خلط الأسئلة
questions = questions.sort(() => Math.random() - 0.5);

let current = 0;
let score = 0;
let time = 30;
let timer;

function startGame() {
  document.getElementById("startBtn").style.display = "none";
  showQuestion();

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;

    if (time <= 5 && time > 0) {
      playBeep();
    }

    if (time === 0) {
      endGame();
    }
  }, 1000);
}

function showQuestion() {
  document.getElementById("question").innerText = questions[current].q;
  document.getElementById("feedback").innerText = "";
  updateProgress();
}

function checkAnswer(choice) {
  let feedback = document.getElementById("feedback");

  if (choice === questions[current].correct) {
    score++;
    feedback.innerText = "✅ إجابة صحيحة";
    feedback.style.color = "#2ecc71";
  } else {
    feedback.innerText = "❌ إجابة غير صحيحة";
    feedback.style.color = "#e74c3c";
  }

  current++;

  setTimeout(() => {
    if (current < questions.length) {
      showQuestion();
    } else {
      endGame();
    }
  }, 700);
}

function updateProgress() {
  let progress = (current / questions.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function endGame() {
  clearInterval(timer);
  document.querySelector(".card").style.display = "none";
  document.getElementById("timer").style.display = "none";

  document.getElementById("result").innerText =
`🎉 انتهى التحدي!
نتيجتك: ${score} من ${questions.length}

الهجرة تؤثر على الهوية الثقافية والاقتصاد بشكل مترابط 🌍`;

  let restartBtn = document.createElement("button");
  restartBtn.innerText = "🔁 إعادة اللعب";
  restartBtn.onclick = () => location.reload();
  document.getElementById("result").appendChild(restartBtn);
}

// صوت تنبيه
function playBeep() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.frequency.value = 900;
  gainNode.gain.value = 0.1;

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.15);
}