(() => {
  const button = document.getElementById('install-button');
  const guide = document.getElementById('install-guide');
  let installPrompt;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone()) button.hidden = true;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  button.addEventListener('click', async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      installPrompt = undefined;
    } else {
      guide.showModal();
    }
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    button.hidden = true;
  });
})();
