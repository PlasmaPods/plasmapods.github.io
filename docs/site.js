const theme = document.querySelector('.theme');
const scheme = document.querySelector('meta[name="color-scheme"]');
const dark = matchMedia('(prefers-color-scheme: dark)');

function showTheme() {
  const light = scheme.content === 'light dark' ? !dark.matches : scheme.content === 'light';
  theme.setAttribute('aria-pressed', String(light));
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.content = light ? '#e4f2f5' : '#121e2d';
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

const reduction = demo.querySelector('.strength input');

function showReduction() {
  demo.style.setProperty('--reduction', reduction.value / 100);
}

level.hidden = false;
reduction.addEventListener('input', showReduction);
window.addEventListener('pageshow', showReduction);
volume.addEventListener('input', showVolume);
window.addEventListener('pageshow', showVolume);
demo.addEventListener('reset', () => {
  announce('Demo reset');
  // The controls return to their defaults after this event.
  setTimeout(showReduction);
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
