(() => {
  const fonts = ['Anuphan', 'IBM Plex Sans Thai', 'Prompt'];
  const key = 'for-phatta-thai-font';
  let selected = 'Anuphan';
  try {
    const saved = localStorage.getItem(key);
    if (fonts.includes(saved)) selected = saved;
  } catch {}
  function apply(font) {
    if (!fonts.includes(font)) return;
    selected = font;
    document.documentElement.style.setProperty('--sans', '"' + font + '", "Segoe UI", Tahoma, sans-serif');
    try { localStorage.setItem(key, font); } catch {}
  }
  apply(selected);
  window.thaiFontPreference = { apply, get: () => selected };
})();
