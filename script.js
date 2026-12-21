// Big Data in Digital Engineering Quiz

const questions = [
    {
        question: "1. What is Big Data?",
        answers: [
            "A. A large collection of data",
            "B. A computer",
            "C. A programming language",
            "D. A website"
        ],
        correct: 0
    },

    {
        question: "2. Which technology is used to process Big Data?",
        answers: [
            "A. MS Paint",
            "B. Apache Hadoop",
            "C. Notepad",
            "D. Calculator"
        ],
        correct: 1
    },

    {
        question: "3. What are the 5 Vs of Big Data?",
        answers: [
            "A. Volume, Velocity, Variety, Veracity, Value",
            "B. Video, Voice, Visual, View, Value",
            "C. Volume, Vision, Version, View, Value",
            "D. None of these"
        ],
        correct: 0
    },

    {
        question: "4. Which field uses Big Data?",
        answers: [
            "A. Healthcare",
            "B. Banking",
            "C. Engineering",
            "D. All of these"
        ],
        correct: 3
    },

    {
        question: "5. What is the main purpose of Big Data Analytics?",
        answers: [
            "A. Playing games",
            "B. Analysing large amounts of data",
            "C. Drawing pictures",
            "D. Sending messages"
        ],
        correct: 1
    },

    {
        question: "6. What is Artificial Intelligence?",
        answers: [
            "A. A type of computer hardware",
            "B. A technology that enables machines to perform intelligent tasks",
            "C. A website",
            "D. A storage device"
        ],
        correct: 1
    },

    {
        question: "7. Which of these is a Big Data tool?",
        answers: [
            "A. Apache Spark",
            "B. MS Word",
            "C. Paint",
            "D. Calculator"
        ],
        correct: 0
    },

    {
        question: "8. How does Big Data help digital engineering?",
        answers: [
            "A. Improves decision-making",
            "B. Helps analyse information",
            "C. Improves efficiency",
            "D. All of these"
        ],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

// Display Question

function loadQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").innerHTML =
        q.question;

    const answersDiv = document.getElementById("answers");

    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.innerHTML = answer;

        button.className = "answer-btn";

        button.onclick = function() {
            checkAnswer(index);
        };

        answersDiv.appendChild(button);

    });

    document.getElementById("result").innerHTML = "";

}

// Check Answer

function checkAnswer(selected) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    const buttons = document.querySelectorAll(".answer-btn");

    if (selected === correctAnswer) {

        document.getElementById("result").innerHTML =
            " Correct! Well done!";

        document.getElementById("result").style.color = "green";

        score++;

    } else {

        document.getElementById("result").innerHTML =
            " Incorrect! The correct answer is: " +
            questions[currentQuestion].answers[correctAnswer];

        document.getElementById("result").style.color = "red";

    }

    buttons.forEach(button => {
        button.disabled = true;
    });

}

// Next Question

function nextQuestion() {

    if (!answered) {

        document.getElementById("result").innerHTML =
            "Please select an answer first!";

        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        document.getElementById("question").innerHTML =
            "Quiz Completed!";

        document.getElementById("answers").innerHTML = "";

        document.getElementById("result").innerHTML =
            "Your Score: " + score + " / " + questions.length;

        document.querySelector("#quiz button").style.display =
            "none";

    }

}

// Start Quiz

loadQuestion();
