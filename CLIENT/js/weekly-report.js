// js/weekly-report.js
const BASE_URL = "http://localhost:3000";
const token = localStorage.getItem("token");

// fetch wrapper
async function fetchWithAuth(url, options = {}) {
  options.headers = options.headers || {};
  if (token) options.headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(url, options);
  if (!res.ok) {
    const text = await res.text().catch(()=>"");
    let msg = text;
    try { msg = JSON.parse(text).message || text; } catch(e){}
    throw new Error(msg || `HTTP ${res.status}`);
  }
  return res.json();
}

// DOM
const bigTotal = document.getElementById("bigTotal");
const avgDaily = document.getElementById("avgDaily");
const maxDayVal = document.getElementById("maxDayVal");
const maxDayLabel = document.getElementById("maxDayLabel");
const dailyDetails = document.getElementById("dailyDetails");
const canvas = document.getElementById("weeklyChart");
const ctx = canvas.getContext("2d");

function last7Days() {
  const days = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    d.setHours(0,0,0,0);
    days.push(d);
  }
  return days;
}

function formatDateShort(d) {
  return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' });
}

async function loadWeekly() {
  try {
    const baskets = await fetchWithAuth(`${BASE_URL}/basket/week`);
    // baskets likely array of { date, totalCalories }
    // Build a map dateStr -> calories
    const map = {};
    (baskets || []).forEach(b => {
      const day = new Date(b.date);
      day.setHours(0,0,0,0);
      const key = day.getTime();
      map[key] = (b.totalCalories != null) ? b.totalCalories : (b.total || 0);
    });

    const days = last7Days();
    const data = days.map(d => {
      const key = d.getTime();
      return { date: d, calories: map[key] || 0 };
    });

    // stats
    const totalWeek = data.reduce((s, x) => s + x.calories, 0);
    const avg = Math.round(totalWeek / 7);
    const maxDay = data.reduce((m, x) => x.calories > m.calories ? x : m, data[0]);

    bigTotal.textContent = totalWeek.toLocaleString();
    avgDaily.textContent = avg.toLocaleString();
    maxDayVal.textContent = (maxDay.calories || 0).toLocaleString();
    maxDayLabel.textContent = `יום עם הכי הרבה (${formatDateShort(maxDay.date)})`;

    renderDailyDetails(data);
    drawBarChart(data);
  } catch (err) {
    console.error("loadWeekly error:", err);
    dailyDetails.innerHTML = `<div class="alert">שגיאה בטעינת דוח: ${err.message}</div>`;
  }
}

function renderDailyDetails(data) {
  dailyDetails.innerHTML = "";
  data.forEach(d => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";
    div.style.padding = "1rem";
    div.style.background = "white";
    div.style.borderRadius = "8px";
    div.innerHTML = `
      <div style="text-align:right;">
        <div style="font-weight:500;">${d.date.toLocaleDateString('he-IL', { weekday: 'long' })}</div>
        <div class="text-muted">${formatDateShort(d.date)}</div>
      </div>
      <div style="font-size:1.25rem; color:var(--primary-color);">${d.calories}</div>
    `;
    dailyDetails.appendChild(div);
  });
}

function drawBarChart(data) {
  // clear
  ctx.clearRect(0,0,canvas.width, canvas.height);
  const width = canvas.width;
  const height = canvas.height;
  const paddingLeft = 50;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 60;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const maxVal = Math.max(...data.map(d => d.calories), 1);
  const barGap = 20;
  const barWidth = (chartW - (data.length - 1) * barGap) / data.length;

  data.forEach((d, i) => {
    const x = paddingLeft + i * (barWidth + barGap);
    const barH = (d.calories / maxVal) * chartH;
    const y = paddingTop + (chartH - barH);

    // gradient fill
    const grad = ctx.createLinearGradient(0, y, 0, y + barH);
    grad.addColorStop(0, '#06b6d4');
    grad.addColorStop(1, '#10b981');

    // round rect
    roundRect(ctx, x, y, barWidth, barH, 8);
    ctx.fillStyle = grad;
    ctx.fill();

    // value text
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 14px Heebo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(d.calories, x + barWidth / 2, y - 8);

    // day label
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Heebo, sans-serif';
    ctx.fillText(d.date.toLocaleDateString('he-IL', { weekday: 'short' }), x + barWidth / 2, height - 30);
    ctx.fillText(formatDateShort(d.date), x + barWidth / 2, height - 15);
  });
}

// helper roundRect (if not native)
function roundRect(ctx, x, y, w, h, r) {
  const radius = r || 6;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

// initial
loadWeekly();
