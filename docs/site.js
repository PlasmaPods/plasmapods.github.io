const demo = document.querySelector('#demo');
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

level.hidden = false;
volume.addEventListener('input', showVolume);
window.addEventListener('pageshow', showVolume);
demo.addEventListener('reset', () => announce('Demo reset'));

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
}

for (const button of document.querySelectorAll('.command button')) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = button.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      announce('Copied to clipboard');
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      announce('Copy the selected text manually.');
    }
  });
}
