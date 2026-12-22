const theme = document.querySelector('.theme');
const scheme = document.querySelector('meta[name="color-scheme"]');
const dark = matchMedia('(prefers-color-scheme: dark)');

function showTheme() {
  const light = scheme.content === 'light dark' ? !dark.matches : scheme.content === 'light';
  theme.setAttribute('aria-pressed', String(light));
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.content = light ? '#f8fafc' : '#0a0c10';
  }
}

showTheme();
theme.hidden = false;
dark.addEventListener('change', showTheme);
window.addEventListener('storage', event => {
  if (event.key !== 'theme' && event.key !== null) return;
  const saved = event.newValue;
  scheme.content = saved === 'dark' || saved === 'light' ? saved : 'light dark';
  showTheme();
});
theme.addEventListener('click', () => {
  const next = theme.getAttribute('aria-pressed') === 'true' ? 'dark' : 'light';
  const system = dark.matches ? 'dark' : 'light';
  scheme.content = next === system ? 'light dark' : next;
  showTheme();
  try {
    if (next === system) localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
  } catch { /* The theme still works for this page. */ }
});

const overview = document.querySelector('#overview');
const signals = document.querySelectorAll('.signal');
const followMouse = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function resetSignal(signal) {
  if (!signal.classList.contains('active')) return;
  signal.classList.remove('active');
  signal.firstElementChild.style.transform = '';
}

function resetSignals() {
  signals.forEach(resetSignal);
}

overview.addEventListener('pointermove', event => {
  if (!followMouse.matches || event.pointerType !== 'mouse') return;
  if (event.target.closest('a')) return resetSignals();
  const frames = Array.from(signals, signal => signal.getBoundingClientRect());
  signals.forEach((signal, index) => {
    // Measure the fixed frame. The right signal is rotated half a turn.
    const box = frames[index];
    if (!box.width || !box.height) return resetSignal(signal);
    const x = (index ? box.right - event.clientX : event.clientX - box.left) / box.width;
    const y = (index ? box.bottom - event.clientY : event.clientY - box.top) / box.height;
    // The SVG fades out at 83% of its width, before the headline.
    if (x < 0 || x > 0.83 || y < 0 || y > 1) return resetSignal(signal);
    signal.classList.toggle('active', true);
    signal.firstElementChild.style.transform =
      `translateY(${(y - 0.5) * 10}%) scaleX(${0.9 + x * 0.12}) skewY(${(x - 0.35) * 9}deg)`;
  });
});
overview.addEventListener('pointerleave', resetSignals);
overview.addEventListener('pointercancel', resetSignals);
window.addEventListener('blur', resetSignals);
window.addEventListener('scroll', resetSignals, { passive: true });
window.addEventListener('resize', resetSignals);
followMouse.addEventListener('change', () => {
  if (!followMouse.matches) resetSignals();
});

const demo = document.querySelector('#widget');
const volume = document.querySelector('#volume');
const level = demo.querySelector('output');
const statusMessage = document.querySelector('[role="status"]');
let hideMessage;

function announce(message) {
  clearTimeout(hideMessage);
  statusMessage.textContent = message;
  hideMessage = setTimeout(() => { statusMessage.textContent = ''; }, 3000);
}

function showVolume() {
  level.value = volume.value + '%';
}

const ambient = demo.querySelector('.strength input');

function showAmbient() {
  demo.parentElement.style.setProperty('--ambient', ambient.value / 100);
}

level.hidden = false;
ambient.addEventListener('input', showAmbient);
window.addEventListener('pageshow', showAmbient);
volume.addEventListener('input', showVolume);
window.addEventListener('pageshow', showVolume);
demo.addEventListener('reset', () => {
  announce('Demo reset');
  // The controls return to their defaults after this event.
  setTimeout(showAmbient);
});

const recording = document.querySelector('dialog');
const video = recording.querySelector('video');
const watch = document.querySelector('.watch');

if (recording.showModal && video.canPlayType('video/mp4')) {
  watch.setAttribute('aria-haspopup', 'dialog');
  watch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const error = recording.querySelector('[role="alert"]');
    error.textContent = '';
    recording.showModal();
    video.currentTime = 0;
    video.play().catch(() => {
      if (recording.open) {
        error.textContent = video.error ? 'Video unavailable. Try the interactive panel instead.' : 'Press play to start the demo.';
      }
    });
  });
  recording.addEventListener('close', () => video.pause());
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    recording.addEventListener('click', event => {
      if (event.target !== recording) return;
      const box = recording.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) recording.close();
    });
  }
}

for (const button of document.querySelectorAll('.command button')) {
  let clearCheck;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = button.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      clearTimeout(clearCheck);
      button.classList.add('copied');
      clearCheck = setTimeout(() => button.classList.remove('copied'), 2000);
      announce('Copied to clipboard');
    } catch {
      button.classList.remove('copied');
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      announce('Copy the selected text manually.');
    }
  });
}
