(() => {
  const cards = [...document.querySelectorAll('.font-card')];
  const status = document.getElementById('font-status');
  function update() {
    const selected = window.thaiFontPreference.get();
    cards.forEach(card => {
      const active = card.dataset.font === selected;
      card.classList.toggle('selected', active);
      const button = card.querySelector('button');
      button.textContent = active ? '✓ กำลังใช้ ' + selected : 'เลือก ' + card.dataset.font;
      button.setAttribute('aria-pressed', String(active));
    });
    status.textContent = 'ฟอนต์ที่เลือกในเบราว์เซอร์นี้คือ ' + selected;
  }
  cards.forEach(card => card.querySelector('button').addEventListener('click', () => {
    window.thaiFontPreference.apply(card.dataset.font);
    update();
  }));
  update();
})();
