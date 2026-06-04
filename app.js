const STORAGE_KEY = "stepsSurveyAnswers";

const form = document.getElementById("stepsForm");
const message = document.getElementById("message");
const dateInput = document.getElementById("date");

dateInput.valueAsDate = new Date();

function getAnswers() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveAnswers(answers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  const steps = Number(document.getElementById("steps").value);
  const mood = document.getElementById("mood").value;

  if (!name || !date || Number.isNaN(steps) || steps < 0 || !mood) {
    message.textContent = "Проверьте, пожалуйста, все поля.";
    return;
  }

  const answers = getAnswers();

  answers.push({
    id: crypto.randomUUID(),
    name,
    date,
    steps,
    mood,
    createdAt: new Date().toISOString()
  });

  saveAnswers(answers);

  form.reset();
  dateInput.valueAsDate = new Date();

  message.textContent = "Ответ сохранён. Можно открыть страницу статистики.";
});
