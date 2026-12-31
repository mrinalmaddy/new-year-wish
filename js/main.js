document.addEventListener('DOMContentLoaded', () => {
  // Small, randomly placed sparkles; kept decorative and pointer-free.
  const layer = document.querySelector('.sparkle-layer');
  if (layer) {
    const symbols = ['✦', '✧', '·', '♡'];
    for (let i = 0; i < 34; i++) {
      const star = document.createElement('span');
      star.className = 'sparkle';
      star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty('--delay', `${Math.random() * 5}s`);
      star.style.setProperty('--duration', `${2.4 + Math.random() * 3.5}s`);
      star.style.setProperty('--opacity', `${0.25 + Math.random() * 0.55}`);
      star.style.fontSize = `${8 + Math.random() * 10}px`;
      layer.appendChild(star);
    }
  }

  const wishes = [...document.querySelectorAll('.wish-card')];
  const wishNote = document.querySelector('#wish-note');
  wishes.forEach(card => card.addEventListener('click', () => {
    const open = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(open));
    const count = wishes.filter(item => item.classList.contains('open')).length;
    if (wishNote) wishNote.textContent = count === 3
      ? 'All three wishes, sent with love. I hope this year is kind to you. ♡'
      : count === 0 ? 'Three wishes, all yours. Open them one by one. ♡'
      : `${count} of 3 wishes opened. There’s more love waiting. ♡`;
  }));

  const reasons = [...document.querySelectorAll('.reason-card')];
  const reasonNote = document.querySelector('#reason-note');
  reasons.forEach(card => card.addEventListener('click', () => {
    const open = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(open));
    const count = reasons.filter(item => item.classList.contains('open')).length;
    if (reasonNote) reasonNote.textContent = count === reasons.length
      ? 'And I still haven’t run out of reasons. ♡'
      : `${count} of 6 little notes opened. ♡`;
  }));

  const envelope = document.querySelector('#open-letter');
  const letter = document.querySelector('#promise-letter');
  const hint = document.querySelector('#envelope-hint');
  if (envelope && letter) {
    envelope.addEventListener('click', () => {
      const open = envelope.classList.toggle('open');
      envelope.setAttribute('aria-expanded', String(open));
      letter.classList.toggle('show', open);
      letter.setAttribute('aria-hidden', String(!open));
      if (hint) hint.textContent = open ? 'A promise, from my heart to yours ♡' : 'tap the envelope to open your letter';
      if (open) setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'center' }), 420);
    });
  }
});