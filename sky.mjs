// A game-like day/night orbit in Beijing time, independent of the page theme.
const palettes = [
  [0, ['#1b234f', '#4d598c', '#b9afd9', '#424f78', '#2b3964'], 0],
  [5, ['#1b2747', '#6a657b', '#c39891', '#46465b', '#323a50'], .05],
  [6, ['#7b8ab0', '#deb9ad', '#f7d4a4', '#a2a4ad', '#6c8e93'], .35],
  [8, ['#78b4de', '#b3d9e7', '#f4f2d2', '#83acab', '#476f75'], 1],
  [16, ['#78b4de', '#b3d9e7', '#f4f2d2', '#83acab', '#476f75'], 1],
  [18, ['#46529a', '#a19bc9', '#ffcfa6', '#817ca6', '#4b5480'], .4],
  [20, ['#1b234f', '#4d598c', '#b9afd9', '#424f78', '#2b3964'], 0],
  [24, ['#1b234f', '#4d598c', '#b9afd9', '#424f78', '#2b3964'], 0]
];
const names = ['sky-top', 'sky-mid', 'sky-horizon', 'mountain-far', 'mountain-near'];
const rgb = hex => hex.match(/\w\w/g).map(part => parseInt(part, 16));

export function skyState(hour) {
  if (!Number.isFinite(hour)) throw new TypeError('Time must be finite');
  hour = ((hour % 24) + 24) % 24;
  const day = hour >= 6 && hour < 18;
  const progress = day ? (hour - 6) / 12 : ((hour - 18 + 24) % 24) / 12;
  const upper = palettes.findIndex(stop => stop[0] > hour);
  const before = palettes[upper - 1], after = palettes[upper];
  const fraction = (hour - before[0]) / (after[0] - before[0]);
  const colors = Object.fromEntries(names.map((name, index) => {
    const a = rgb(before[1][index]), b = rgb(after[1][index]);
    const value = a.map((part, channel) => Math.round(part + (b[channel] - part) * fraction)).join(',');
    return [name, `rgb(${value})`];
  }));
  return {
    hour, day, progress, colors,
    x: 8 + 84 * progress,
    y: 172 - 112 * Math.sin(Math.PI * progress),
    daylight: before[2] + (after[2] - before[2]) * fraction,
    label: hour < 5 ? '深夜' : hour < 8 ? '清晨' : hour < 17 ? '白昼' : hour < 20 ? '黄昏' : '夜晚'
  };
}

if (typeof document !== 'undefined') {
  const card = document.querySelector('.sky-card');
  const clock = card.querySelector('.world-clock');
  const status = card.querySelector('.status-text');
  const everyday = status.textContent;
  const dayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', month: '2-digit', day: '2-digit' });
  let greeting;
  const format = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  function render() {
    const now = new Date();
    const parts = format.format(now).split(':').map(Number);
    const hour = parts[0] + parts[1] / 60 + parts[2] / 3600;
    const state = skyState(hour);
    const minutes = parts[0] * 60 + parts[1];
    const time = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
    for (const [name, value] of Object.entries(state.colors)) card.style.setProperty('--' + name, value);
    card.style.setProperty('--star-opacity', String(1 - state.daylight));
    card.style.setProperty('--cloud-opacity', String(.15 + .45 * state.daylight));
    card.style.setProperty('--celestial-x', state.x + '%');
    card.style.setProperty('--celestial-y', state.y + 'px');
    card.dataset.period = state.day ? 'day' : 'night';
    clock.textContent = `${time} · ${state.label}`;
    const birthday = dayFormat.format(now) === '14/03';
    card.classList.toggle('birthday', birthday);
    const next = birthday ? '今天我生日，分你一块蛋糕！' : hour < 5 ? '这么晚了，还不睡觉？' : everyday;
    if (next !== greeting) {
      greeting = next;
      status.textContent = greeting;
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
  render();
  setInterval(render, 30000);
}
