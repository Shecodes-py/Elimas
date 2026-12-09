const eventStart = new Date('2026-12-18T14:00:00+01:00').getTime();
const countdown = document.getElementById('countdown');

function updateCountdown() {
  const remaining = eventStart - Date.now();
  if (remaining <= 0) {
    countdown.innerHTML = '<span class="countdown-ended">The kindness is happening now ♥</span>';
    return;
  }

  const units = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
  };

  Object.entries(units).forEach(([unit, value]) => {
    const element = countdown.querySelector(`[data-unit="${unit}"]`);
    if (element) element.textContent = String(value).padStart(2, '0');
  });
}

updateCountdown();
window.setInterval(updateCountdown, 60000);
