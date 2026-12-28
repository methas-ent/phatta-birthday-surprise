(() => {
  'use strict';
  const config = window.BIRTHDAY_CONFIG;
  const chapters = [
    ['welcome', 'Welcome'], ['wish', 'Birthday Wish'], ['month', 'One Month'],
    ['memories', 'Memories'], ['rose', 'A Rose'], ['voice', 'My Voice'], ['final', 'Final Card']
  ];
  const appShell = document.querySelector('.app-shell');
  const main = document.getElementById('main');
  const nav = document.getElementById('chapter-nav');
  const loginForm = document.getElementById('login-form');
  const passcodeInput = document.getElementById('passcode-input');
  const passcodeField = passcodeInput?.closest('.passcode-field');
  const togglePasscode = document.getElementById('toggle-passcode');
  const loginError = document.getElementById('login-error');
  const unlockOverlay = document.getElementById('unlock-overlay');
  const loginSubmit = loginForm?.querySelector('button[type="submit"]');
  const expectedPasscode = String(config.passcode || '03/01/2005').trim();
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const name = escapeHTML(config.name);
  let photos = [...config.photos];
  let voice = config.voice;
  let photoIndex = 0;
  let current = 0;
  let unlocked = false;
  const rose = () => `<div class="orbit"></div>
    <span class="spark s1" aria-hidden="true">✦</span><span class="spark s2" aria-hidden="true">✧</span>
    <span class="spark s3" aria-hidden="true">✦</span>
    <span class="petal p1" aria-hidden="true"></span><span class="petal p2" aria-hidden="true"></span>
    <img class="rose-art" src="assets/rose.svg" alt="ภาพวาดกุหลาบสีชมพู" />`;
  const art = (inner, caption, index) => `<div class="art">${inner}
    <span class="art-index" aria-hidden="true">BOTANICAL · ${index}</span>
    <span class="art-caption" aria-hidden="true">${caption}</span></div>`;
  const card = (icon, title, sub) => `<div class="orbit"></div><div class="paper-card">
    <div class="card-icon" aria-hidden="true">${icon}</div><div class="card-title">${title}</div>
    <div class="card-rule"></div><div class="card-small">${sub}</div></div>`;
  const action = (label, next) => `<button class="primary" data-go="${next}">${label}<span class="arrow" aria-hidden="true">→</span></button>`;
  const back = i => `<button class="secondary" data-go="${i}">← ย้อนกลับ</button>`;
  const eyebrow = text => `<div class="eyebrow">${text}</div>`;
  const layout = (copy, visual) => `<section class="chapter"><div class="copy">${copy}</div>${visual}</section>`;
  const actions = content => `<div class="actions">${content}</div>`;

  function photoVisual() {
    const p = photos[photoIndex];
    const visual = p
      ? `<div class="polaroid"><img src="${escapeHTML(p.src)}" alt="${escapeHTML(p.caption || 'รูปความทรงจำ')}" />
          <small>${escapeHTML(p.caption || 'Our memory')}</small></div>`
      : `<div class="polaroid"><div class="photo-placeholder">♡</div><small>Your photo here</small></div>
          <div class="polaroid"><div class="photo-placeholder">✧</div><small>Our memory</small></div>`;
    return art(`<div class="photo-stack">${visual}</div>`, 'Little memories', '04');
  }
  function render() {
    const pages = [
      () => layout(`${eyebrow('A birthday surprise')}
        <h1>Happy Birthday,<br> <em>${name}.</em></h1>
        <p>ของขวัญเล็ก ๆ ที่ตั้งใจทำให้เธอ<br>ในวันพิเศษของเรา 💗</p>
        ${actions(action('เปิดของขวัญ', 1))}
        <div class="hint"><span aria-hidden="true">✦</span> เรื่องราว 7 บท ที่ทำเพื่อเธอ</div>`,
        art(rose(), 'A pink rose for you', '01')),
      () => layout(`${eyebrow('01 · Birthday wish')}<h2>A wish <em>for you.</em></h2>
        <p>${escapeHTML(config.wish)}</p>${actions(action('บทถัดไป', 2) + back(0))}`,
        art(card('♡', 'Happy Birthday', 'WITH LOVE'), 'A birthday wish', '02')),
      () => layout(`${eyebrow('02 · Our first month')}<h2>One month <em>of us.</em></h2>
        <p>${escapeHTML(config.monthMessage)}</p>${actions(action('ดูความทรงจำ', 3) + back(1))}`,
        art(`<div class="orbit"></div><div class="paper-card"><div class="month-number">1</div>
          <div class="card-title">Month</div><div class="card-rule"></div><div class="card-small">OUR FIRST MONTH</div></div>`, 'A little milestone', '03')),
      () => layout(`${eyebrow('03 · Our memories')}<h2>Little <em>memories.</em></h2>
        <p>รวมช่วงเวลาเล็ก ๆ ที่อยากเก็บไว้ด้วยกัน</p>
        ${photos.length ? `<div class="photo-controls"><button data-photo="-1" aria-label="รูปก่อนหน้า">←</button>
          <span>${photoIndex + 1} / ${photos.length}</span><button data-photo="1" aria-label="รูปถัดไป">→</button></div>` : ''}
        ${config.previewMode ? '<label class="file-label">เพิ่มรูปตัวอย่างจากเครื่อง<input id="photo-input" type="file" accept="image/*" multiple /></label>' : ''}
        ${actions(action('ไปดูกุหลาบ', 4) + back(2))}
        <div id="salmon-note" class="salmon-note" hidden>เจอของโปรดเธอแล้ว 🍣 วันนี้ไปกินแซลมอนด้วยกันนะ</div>
        <button class="file-label" id="salmon-button" style="border:0;background:none;padding:0">🍣 แตะหาเซอร์ไพรส์เล็ก ๆ</button>`, photoVisual()),
      () => layout(`${eyebrow('04 · A rose for you')}<h2>A pink <em>rose.</em></h2>
        <p>ช่อดอกไม้นี้เราตั้งใจเลือกและห่อให้เธอเองเลยนะ 🌹</p>
        <div id="rose-note" class="salmon-note" hidden>อยากให้เธอรู้ว่าทุกกลีบแทนความตั้งใจของเราที่มีให้เธอ 💗</div>
        ${actions(`<button class="secondary" id="rose-button">เปิดข้อความลับ</button>` + action('ฟังเสียงของเรา', 5) + back(3))}`,
        art(rose(), 'From my hands to yours', '05')),
      () => layout(`${eyebrow('05 · A voice note')}<h2>Hear <em>my heart.</em></h2>
        <p>มีคำอวยพรที่อยากพูดให้เธอฟังด้วยนะ กดเล่นเมื่อพร้อมได้เลย</p>
        <div class="audio-box">${voice ? `<audio controls preload="metadata" src="${escapeHTML(voice)}"></audio>` :
        config.previewMode ? `<label class="file-label">เพิ่มคลิปเสียงตัวอย่างจากเครื่อง<input id="voice-input" type="file" accept="audio/*" /></label>` : ''}</div>
        ${actions(action('เปิดการ์ดสุดท้าย', 6) + back(4))}`,
        art(`<div class="orbit"></div><div class="paper-card"><div class="card-icon">♡</div>
          <div class="wave" aria-hidden="true">${[16,28,42,22,55,35,62,42,25,48,32,18,12].map((h,i) => `<i style="--h:${h}px;--d:${i * -.07}s"></i>`).join('')}</div>
          <div class="card-small">VOICE NOTE</div></div>`, 'A message from me', '06')),
      () => layout(`${eyebrow('06 · The final card')}<h2>Happy Birthday, <em>${name}.</em></h2>
        <p>${escapeHTML(config.finalMessage)}</p>${actions(action('เริ่มเรื่องอีกครั้ง', 0) + back(5))}`,
        art(`<div class="celebration" aria-hidden="true">${Array.from({length: 14}, (_, i) =>
          `<i style="--x:${5 + i * 7}%;--delay:${i * .09}s">✦</i>`).join('')}</div>` +
          card('♥', 'For you, always.', 'HAPPY BIRTHDAY'), 'With love', '07'))
    ];
    main.dataset.chapter = chapters[current][0];
    main.innerHTML = pages[current]();
    document.getElementById('chapter-count').textContent = `${String(current + 1).padStart(2,'0')} / 07`;
    nav.innerHTML = chapters.map(([id, label], i) => `<button class="chapter-tab ${i === current ? 'active' : i < current ? 'visited' : ''}"
      data-go="${i}" aria-label="${label}" ${i === current ? 'aria-current="step"' : ''}>${label}</button>`).join('');
    const photoInput = document.getElementById('photo-input');
    if (photoInput) photoInput.addEventListener('change', e => {
      const files = [...e.target.files].filter(f => f.type.startsWith('image/'));
      if (!files.length) return;
      photos = files.map(f => ({src: URL.createObjectURL(f), caption: 'Our memory'}));
      photoIndex = 0;
      render();
    });
    const voiceInput = document.getElementById('voice-input');
    if (voiceInput) voiceInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      voice = URL.createObjectURL(file);
      render();
    });
    document.getElementById('salmon-button')?.addEventListener('click', () => {
      document.getElementById('salmon-note').hidden = false;
    });
    document.getElementById('rose-button')?.addEventListener('click', () => {
      document.getElementById('rose-note').hidden = false;
    });
    const audio = main.querySelector('audio');
    const visual = main.querySelector('.art');
    audio?.addEventListener('play', () => visual.classList.add('playing'));
    audio?.addEventListener('pause', () => visual.classList.remove('playing'));
    audio?.addEventListener('ended', () => visual.classList.remove('playing'));
  }
  function fromHash() {
    const i = chapters.findIndex(([id]) => id === location.hash.slice(1));
    current = i < 0 ? 0 : i;
    render();
  }
  function go(i) {
    if (i < 0 || i >= chapters.length) return;
    if (location.hash === '#' + chapters[i][0]) {
      current = i;
      render();
    } else {
      location.hash = chapters[i][0];
    }
  }
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    if (loginSubmit) loginSubmit.disabled = true;
    if (!unlockOverlay) {
      appShell?.removeAttribute('data-locked');
      fromHash();
      main?.focus();
      return;
    }
    unlockOverlay.classList.remove('is-leaving');
    unlockOverlay.hidden = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      unlockOverlay.classList.add('is-leaving');
      window.setTimeout(() => {
        unlockOverlay.hidden = true;
        appShell?.removeAttribute('data-locked');
        fromHash();
        main?.focus();
      }, reduced ? 20 : 280);
    }, reduced ? 350 : 1350);
  }
  function formatBirthdayInput(raw, isDelete) {
    const digits = raw.replace(/\D/g, '').slice(0, 8);
    if (!digits) return '';
    if (digits.length <= 2) return !isDelete && digits.length === 2 && raw.endsWith('/') ? `${digits}/` : digits;
    if (digits.length <= 4) {
      const base = `${digits.slice(0, 2)}/${digits.slice(2)}`;
      return !isDelete && digits.length === 4 && raw.endsWith('/') ? `${base}/` : base;
    }
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }
  function showLoginError(message) {
    if (!loginError) return;
    loginError.textContent = message;
    loginError.hidden = false;
    if (passcodeField) {
      passcodeField.classList.remove('is-invalid');
      void passcodeField.offsetWidth;
      passcodeField.classList.add('is-invalid');
    }
    passcodeInput?.focus();
  }
  passcodeInput?.addEventListener('input', e => {
    const formatted = formatBirthdayInput(passcodeInput.value, e.inputType === 'deleteContentBackward');
    if (passcodeInput.value !== formatted) passcodeInput.value = formatted;
    if (loginError && !loginError.hidden) loginError.hidden = true;
    passcodeField?.classList.remove('is-invalid');
  });
  togglePasscode?.addEventListener('click', () => {
    if (!passcodeInput) return;
    const isHidden = passcodeInput.type === 'password';
    passcodeInput.type = isHidden ? 'text' : 'password';
    togglePasscode.textContent = isHidden ? 'ซ่อน' : 'แสดง';
    togglePasscode.setAttribute('aria-pressed', String(isHidden));
    togglePasscode.setAttribute('aria-label', isHidden ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
    passcodeInput.focus();
  });
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const entered = (passcodeInput?.value || '').trim();
    if (!entered) {
      showLoginError('กรุณาใส่วันเกิดของเธอก่อนนะ');
      return;
    }
    if (entered !== expectedPasscode) {
      showLoginError('ยังไม่ใช่วันเกิดของเจ้าของของขวัญนะ ลองใหม่อีกครั้ง (ค.ศ. รูปแบบ DD/MM/YYYY)');
      passcodeInput?.select();
      return;
    }
    unlock();
  });
  document.addEventListener('click', e => {
    if (!unlocked) return;
    const target = e.target.closest('[data-go], [data-photo]');
    if (!target) return;
    if (target.hasAttribute('data-go')) go(Number(target.dataset.go));
    else if (photos.length) {
      photoIndex = (photoIndex + Number(target.dataset.photo) + photos.length) % photos.length;
      render();
    }
  });
  window.addEventListener('hashchange', () => {
    if (!unlocked) return;
    fromHash();
    window.scrollTo({top: 0, behavior: 'instant'});
  });
  if (unlocked) {
    appShell?.removeAttribute('data-locked');
    fromHash();
  }
})();
