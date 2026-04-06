let current = 0;
let score = 0;
let questions = [];
let timer;
let timeLeft = 10;

async function loadQuestions() {
    let res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
    let data = await res.json();

    let shuffled = data.sort(() => 0.5 - Math.random()).slice(0, 10);

    questions = shuffled.map(c => {
        let correct = c.name.common;

        let options = [correct];
        while (options.length < 4) {
            let rand = data[Math.floor(Math.random() * data.length)].name.common;
            if (!options.includes(rand)) options.push(rand);
        }

        options.sort(() => Math.random() - 0.5);

        return {
            flag: c.flags.png,
            correct,
            options
        };
    });

    showQuestion();
}

function startTimer() {
    timeLeft = 10;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            showTimeout();
        }
    }, 1000);
}

function showTimeout() {
    let q = questions[current];
    document.getElementById("status").innerText =
        `⏱ Time's up! The answer was: ${q.correct}`;
}

function showQuestion() {
    clearInterval(timer);
    startTimer();

    let q = questions[current];

    document.getElementById("flag").src = q.flag;
    document.getElementById("progressText").innerText = `${current + 1} of 10`;
    document.getElementById("barFill").style.width = `${(current / 10) * 100}%`;

    document.getElementById("status").innerText = "";

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.options.forEach(option => {
        let btn = document.createElement("button");
        btn.innerText = option;

        btn.onclick = () => {
            clearInterval(timer);

            if (option === q.correct) {
                score++;
                document.getElementById("status").innerText = "✅ Correct!";
            } else {
                document.getElementById("status").innerText =
                    `❌ Wrong! Answer: ${q.correct}`;
            }

            document.getElementById("score").innerText = score;
        };

        answersDiv.appendChild(btn);
    });
}

document.getElementById("nextBtn").onclick = () => {
    current++;

    if (current < 10) {
        showQuestion();
    } else {
        alert("Game Over! Score: " + score);
        location.reload();
    }
};

loadQuestions();