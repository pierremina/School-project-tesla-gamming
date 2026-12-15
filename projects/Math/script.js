let correctAnswer = 0;
let isLocked = false;
let nextTimer = null;

const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const resultEl = document.getElementById("result");
const checkBtn = document.getElementById("checkBtn");

function generateQuestion() {
    if (nextTimer !== null) {
        clearTimeout(nextTimer);
        nextTimer = null;
    }

    const operators = ["+", "-", "×"];
    const op = operators[Math.floor(Math.random() * operators.length)];

    let num1 = 0;
    let num2 = 0;

    if (op === "+") {
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        correctAnswer = num1 + num2;
    } else if (op === "-") {
        num1 = Math.floor(Math.random() * 50) + 10;
        num2 = Math.floor(Math.random() * num1);
        correctAnswer = num1 - num2;
    } else if (op === "×") {
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        correctAnswer = num1 * num2;
    }

    questionEl.textContent = `${num1} ${op} ${num2} = ?`;
    answerInput.value = "";
    answerInput.disabled = false;
    checkBtn.disabled = false;

    resultEl.textContent = "";
    resultEl.className = "result-message";
    resultEl.style.display = "none";
    resultEl.style.backgroundColor = "";
    resultEl.style.color = "";

    isLocked = false;
    answerInput.focus();
}

function showResult(text, isGood) {
    resultEl.textContent = text;
    resultEl.className = isGood ? "result-message good-box" : "result-message bad-box";
    resultEl.style.display = "block";
    resultEl.style.backgroundColor = isGood ? "#16a34a" : "#dc2626";
    resultEl.style.color = "#ffffff";
}

function checkAnswer() {
    if (isLocked) return;

    const rawValue = answerInput.value.trim();
    if (rawValue === "") {
        showResult("Bad", false);
        isLocked = true;
        answerInput.disabled = true;
        checkBtn.disabled = true;
        nextTimer = setTimeout(generateQuestion, 2000);
        return;
    }

    isLocked = true;
    answerInput.disabled = true;
    checkBtn.disabled = true;

    const userAnswer = Number(rawValue);

    if (userAnswer === correctAnswer) {
        showResult("Good", true);
    } else {
        showResult("Bad", false);
    }

    nextTimer = setTimeout(generateQuestion, 2000);
}

checkBtn.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkAnswer();
    }
});

generateQuestion();