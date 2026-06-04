const STORAGE_KEY = "stepsSurveyAnswers";

function getAnswers() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function formatNumber(value) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value));
}

function average(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

function median(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }

  return sorted[middle];
}

function getMostFrequent(items) {
  const map = new Map();

  items.forEach((item) => {
    map.set(item, (map.get(item) || 0) + 1);
  });

  return [...map.entries()].sort((a, b) => b[1] - a[1])[0];
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function setBar(id, count, total) {
  const percent = total === 0 ? 0 : (count / total) * 100;
  document.getElementById(id).style.width = `${percent}%`;
}

const answers = getAnswers();

const emptyState = document.getElementById("emptyState");
const statsContent = document.getElementById("statsContent");

if (answers.length === 0) {
  emptyState.classList.remove("hidden");
} else {
  statsContent.classList.remove("hidden");

  const steps = answers.map((answer) => Number(answer.steps));
  const total = answers.length;
  const sum = steps.reduce((acc, value) => acc + value, 0);
  const min = Math.min(...steps);
  const max = Math.max(...steps);
  const avg = average(steps);
  const med = median(steps);

  const goalCount = answers.filter((answer) => answer.steps >= 10000).length;
  const goalShare = (goalCount / total) * 100;

  const topAnswer = [...answers].sort((a, b) => b.steps - a.steps)[0];
  const [popularMood, popularMoodCount] = getMostFrequent(answers.map((answer) => answer.mood));

  let activityLevel = "низкая";
  if (avg >= 10000) activityLevel = "высокая";
  else if (avg >= 7000) activityLevel = "хорошая";
  else if (avg >= 5000) activityLevel = "средняя";

  setText("totalCount", formatNumber(total));
  setText("averageSteps", `${formatNumber(avg)} шагов`);
  setText("minSteps", `${formatNumber(min)} шагов`);
  setText("maxSteps", `${formatNumber(max)} шагов`);

  setText("medianSteps", `${formatNumber(med)} шагов`);
  setText("sumSteps", `${formatNumber(sum)} шагов`);
  setText("goalShare", `${goalShare.toFixed(1).replace(".", ",")}%`);
  setText("topUser", `${topAnswer.name} — ${formatNumber(topAnswer.steps)} шагов`);
  setText("popularMood", `${popularMood} (${popularMoodCount} раз)`);
  setText("activityLevel", activityLevel);

  const low = answers.filter((answer) => answer.steps < 5000).length;
  const medium = answers.filter((answer) => answer.steps >= 5000 && answer.steps < 10000).length;
  const good = answers.filter((answer) => answer.steps >= 10000 && answer.steps < 15000).length;
  const high = answers.filter((answer) => answer.steps >= 15000).length;

  setText("lowCount", low);
  setText("mediumCount", medium);
  setText("goodCount", good);
  setText("highCount", high);

  setBar("barLow", low, total);
  setBar("barMedium", medium, total);
  setBar("barGood", good, total);
  setBar("barHigh", high, total);

  const table = document.getElementById("answersTable");

  [...answers]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((answer) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${answer.date}</td>
        <td>${answer.name}</td>
        <td>${formatNumber(answer.steps)}</td>
        <td>${answer.mood}</td>
      `;

      table.appendChild(row);
    });
}

const clearButton = document.getElementById("clearData");

if (clearButton) {
  clearButton.addEventListener("click", () => {
    const confirmed = confirm("Очистить все демо-данные в этом браузере?");
    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });
}
