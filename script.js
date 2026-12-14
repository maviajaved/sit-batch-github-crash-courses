const questions = [
  {
    category: "Foundations",
    question: "What best describes an AI agent?",
    options: [
      "A model that only generates text when prompted",
      "A system that can perceive context, reason, and take actions toward a goal",
      "A database for storing machine learning datasets",
      "A user interface for chatting with an LLM"
    ],
    answer: 1,
    explanation: "An AI agent goes beyond responding to prompts: it can interpret context, make decisions, and take actions to achieve a goal."
  },
  {
    category: "Tool Use",
    question: "In agentic AI, what does \"tool use\" mean?",
    options: [
      "Training a model with more GPUs",
      "Giving the agent access to external capabilities like APIs, search, or code execution",
      "Designing a better chat interface",
      "Compressing model weights for faster inference"
    ],
    answer: 1,
    explanation: "Tool use allows an agent to interact with external systems—such as APIs, databases, or calculators—to complete real tasks."
  },
  {
    category: "Reasoning Patterns",
    question: "Which pattern involves an agent alternating between reasoning and taking actions?",
    options: [
      "ReAct",
      "Waterfall",
      "MapReduce",
      "Pixel Shading"
    ],
    answer: 0,
    explanation: "ReAct (Reason + Act) is a pattern where the agent reasons about the next step, takes an action, observes the result, and repeats."
  },
  {
    category: "Planning",
    question: "What is planning in an agentic AI system?",
    options: [
      "Increasing the model's context window",
      "Breaking a goal into steps and deciding which actions to take",
      "Storing user messages in a chat log",
      "Translating text between languages"
    ],
    answer: 1,
    explanation: "Planning helps an agent decompose a high-level goal into manageable steps and choose an effective sequence of actions."
  },
  {
    category: "Memory",
    question: "Why is memory useful for AI agents?",
    options: [
      "It eliminates the need for model training",
      "It helps agents retain relevant context across steps or sessions",
      "It guarantees the agent never makes mistakes",
      "It replaces all external tools"
    ],
    answer: 1,
    explanation: "Memory allows agents to keep track of prior information, decisions, and outcomes, improving continuity and long-horizon task performance."
  },
  {
    category: "Autonomy",
    question: "What is a key difference between a simple chatbot and an agentic AI system?",
    options: [
      "Agentic systems can only answer factual questions",
      "Chatbots always use multiple models",
      "Agentic systems can autonomously plan and execute multi-step tasks",
      "There is no practical difference"
    ],
    answer: 2,
    explanation: "While a simple chatbot mainly responds to messages, an agentic system can decide what to do next and carry out multi-step workflows."
  },
  {
    category: "Multi-Agent Systems",
    question: "What is a common benefit of multi-agent systems?",
    options: [
      "They remove the need for evaluation",
      "Specialized agents can collaborate to solve complex tasks",
      "They make every response deterministic",
      "They require no coordination or communication"
    ],
    answer: 1,
    explanation: "Multi-agent systems can divide work among specialized agents, enabling collaboration, parallelism, and better handling of complex problems."
  },
  {
    category: "Safety",
    question: "Why are guardrails important for AI agents?",
    options: [
      "They make the model larger",
      "They prevent the agent from using any tools",
      "They help limit unsafe, unintended, or out-of-scope actions",
      "They are only needed for image generation"
    ],
    answer: 2,
    explanation: "Guardrails set boundaries—such as permissions, policies, and validation—so agents act safely and within intended limits."
  },
  {
    category: "Human Oversight",
    question: "What does \"human-in-the-loop\" mean in agentic workflows?",
    options: [
      "A human writes every token the model outputs",
      "Humans review, approve, or intervene at important decision points",
      "The agent can only work offline",
      "The system avoids automation entirely"
    ],
    answer: 1,
    explanation: "Human-in-the-loop keeps people involved at critical checkpoints, such as approving sensitive actions or correcting agent decisions."
  },
  {
    category: "Real-World Behavior",
    question: "Which scenario best demonstrates agentic behavior?",
    options: [
      "An AI summarizes a paragraph you paste into it",
      "An AI explains the definition of machine learning",
      "An AI researches flights, compares options, and drafts a booking for your approval",
      "An AI changes font colors in a static document template"
    ],
    answer: 2,
    explanation: "This scenario shows goal-directed behavior: the AI gathers information, evaluates options, and takes steps toward completing a task."
  }
];

const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const progressBar = document.getElementById("progressBar");
const progressTrack = document.querySelector(".progress-track");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const resultBadge = document.getElementById("resultBadge");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const finalScore = document.getElementById("finalScore");
const finalTotal = document.getElementById("finalTotal");
const finalPercent = document.getElementById("finalPercent");
const reviewList = document.getElementById("reviewList");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;
let selected = false;
let userAnswers = [];

function renderQuestion() {
  const q = questions[currentQuestion];
  const total = questions.length;
  const number = currentQuestion + 1;

  progressText.textContent = `Question ${number} of ${total}`;
  scoreText.textContent = `Score: ${score}`;
  progressBar.style.width = `${(number / total) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round((number / total) * 100)));

  questionCategory.textContent = q.category;
  questionText.textContent = q.question;

  optionsContainer.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.disabled = true;
  nextBtn.textContent = currentQuestion === total - 1 ? "See Results" : "Next Question";
  selected = false;

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.innerHTML = `
      <span class="option-marker">${String.fromCharCode(65 + index)}</span>
      <span class="option-label">${option}</span>
    `;
    button.addEventListener("click", () => handleAnswer(index, button));
    optionsContainer.appendChild(button);
  });
}

function handleAnswer(index, clickedButton) {
  if (selected) return;
  selected = true;

  const q = questions[currentQuestion];
  const buttons = optionsContainer.querySelectorAll(".option");
  const isCorrect = index === q.answer;

  userAnswers.push({
    question: q.question,
    selected: q.options[index],
    correct: q.options[q.answer],
    isCorrect
  });

  if (isCorrect) {
    score += 1;
    scoreText.textContent = `Score: ${score}`;
  }

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    btn.setAttribute("aria-checked", i === index ? "true" : "false");
    if (i === q.answer) {
      btn.classList.add("correct");
    } else if (i === index) {
      btn.classList.add("incorrect");
    } else {
      btn.classList.add("dimmed");
    }
  });

  clickedButton.classList.add("selected");

  feedback.className = `feedback visible ${isCorrect ? "correct" : "incorrect"}`;
  feedback.innerHTML = `<strong>${isCorrect ? "Correct!" : "Not quite."}</strong> ${q.explanation}`;

  nextBtn.disabled = false;
  nextBtn.focus();
}

function showResults() {
  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = String(score);
  finalTotal.textContent = String(total);
  finalPercent.textContent = `${percent}%`;

  let badge = "Keep Learning";
  let message = "You're building your Agentic AI foundation. Review the answers below and try again to sharpen your understanding.";

  if (percent === 100) {
    badge = "Perfect Score";
    message = "Outstanding! You have a strong grasp of Agentic AI concepts, from planning and tools to safety and human oversight.";
  } else if (percent >= 80) {
    badge = "Excellent";
    message = "Great work! You understand most core Agentic AI ideas and are well on your way to mastering the topic.";
  } else if (percent >= 60) {
    badge = "Good Progress";
    message = "Nice effort! You have a solid start. A quick review of the missed concepts will make your understanding even stronger.";
  }

  resultBadge.textContent = badge;
  resultTitle.textContent = `You scored ${score}/${total}`;
  resultMessage.textContent = message;

  reviewList.innerHTML = "";
  userAnswers.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = `review-item ${item.isCorrect ? "correct" : "incorrect"}`;
    div.innerHTML = `
      <span class="review-icon" aria-hidden="true">${item.isCorrect ? "✓" : "✕"}</span>
      <div>
        <div class="review-q">${i + 1}. ${item.question}</div>
        <div class="review-a">${item.isCorrect ? "Your answer: " : "Correct answer: "}<span>${item.correct}</span></div>
      </div>
    `;
    reviewList.appendChild(div);
  });
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selected = false;
  userAnswers = [];
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  if (!selected) return;
  currentQuestion += 1;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", restartQuiz);

renderQuestion();
