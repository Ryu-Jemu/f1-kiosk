document.addEventListener("DOMContentLoaded", () => {
  const current = document.querySelector(".tab.active");
  const indicator = document.getElementById("tab-indicator");

  if (current && indicator) {
    const rect = current.getBoundingClientRect();
    const containerRect = current.parentElement.getBoundingClientRect();
    const left = rect.left - containerRect.left;
    const width = rect.width;
    const horizontalPadding = 40;

    indicator.style.left = `${left - horizontalPadding}px`;
    indicator.style.width = `${width + horizontalPadding * 2}px`;
  }
});

// 날짜와 시간 갱신
function updateDateTime() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');

  document.getElementById("current-date").textContent = `${yyyy}.${mm}.${dd}`;
  document.getElementById("current-time").textContent = `${hh}:${min}`;
}

// D-Day 계산 (예시: 다음 경기일이 2025년 6월 30일)
function updateCountdown() {
  const target = (window.APP_CONFIG && window.APP_CONFIG.ddayTargetDate)
    ? window.APP_CONFIG.ddayTargetDate
    : "2025-06-30";

  // 날짜 차이는 로컬 타임존/시각에 따른 흔들림을 줄이기 위해 "자정 기준"으로 계산
  const nextRace = new Date(`${target}T00:00:00`);
  const today = new Date();
  const todayAtMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const diffDays = Math.round((nextRace - todayAtMidnight) / (1000 * 60 * 60 * 24));
  const ddayEl = document.getElementById("countdown-timer");
  if (!ddayEl) return;

  // 관례적으로 과거는 D+N, 미래는 D-N
  if (diffDays >= 0) {
    ddayEl.textContent = `D-${diffDays}`;
  } else {
    ddayEl.textContent = `D+${Math.abs(diffDays)}`;
  }
}

// 실행
document.addEventListener("DOMContentLoaded", () => {
  // 기존 tab indicator 계산 코드...

  updateDateTime();
  updateCountdown();

  // 매 1분마다 시간 갱신
  setInterval(updateDateTime, 60 * 1000);
});