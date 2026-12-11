(() => {
  'use strict';

  function makePrize(id, tag, title, desc, emoji, accent) {
    return {
      id,
      tag,
      title,
      desc,
      colors: [accent, '#ffffff', '#f5c2ff', '#8b5cf6'],
      iconSvg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
        <circle cx="32" cy="32" r="29" fill="${accent}" fill-opacity=".16" stroke="${accent}" stroke-width="2.5"/>
        <text x="32" y="44" text-anchor="middle" font-size="32" font-family="Apple Color Emoji, Segoe UI Emoji, sans-serif">${emoji}</text>
      </svg>`
    };
  }

  const PRIZES = [
    makePrize("cs-prime", "CS2 • PRIME STATUS", "КС-прайм", "Прайм-статус для Counter-Strike 2 — рейтинговые матчи, еженедельные дропы и медали!", "🎯", "#f59e0b"),
    makePrize("steam-350", "STEAM WALLET", "Стим счёт 350 гривен", "Пополнение кошелька Steam на 350 ₴ — на игру, скины или DLC.", "💳", "#38bdf8"),
    makePrize("fortnite-skin", "FORTNITE • OUTFIT", "Скин Фортнайт", "Скин Fortnite на выбор из магазина.", "⚡", "#c084fc"),
    makePrize("starli-postcard", "STARLI SPECIAL", "Открытка для Старли", "Персональная новогодняя открытка с тёплым пожеланием специально для Старли.", "💌", "#ff5ca8"),
    makePrize("starli-avatar", "STARLI SPECIAL", "Аватарка для Старли", "Кастомная аватарка для профиля — выбирает Старли.", "🎀", "#c084fc"),
    makePrize("starli-game-night", "STARLI SPECIAL", "Вечер по выбору Старли", "Старли выбирает игру или занятие на совместный вечер.", "🎮", "#38bdf8"),
    makePrize("starli-secret", "STARLI SPECIAL", "Секретный подарок для Старли", "Маленький сюрприз от тебя — без спойлеров до вручения.", "🎁", "#fbbf24"),
    makePrize("stars-50", "TELEGRAM STARS", "Telegram Stars — 50 звёзд", "Небольшой подарок в Telegram Stars.", "⭐", "#fbbf24"),
    makePrize("stars-100", "TELEGRAM STARS", "Telegram Stars — 100 звёзд", "Пополнение Telegram Stars на 100 звёзд.", "⭐", "#f59e0b"),
    makePrize("stars-250", "TELEGRAM STARS", "Telegram Stars — 250 звёзд", "Пополнение Telegram Stars на 250 звёзд.", "🌟", "#fbbf24"),
    makePrize("stars-500", "TELEGRAM STARS", "Telegram Stars — 500 звёзд", "Пополнение Telegram Stars на 500 звёзд.", "🌟", "#eab308"),
    makePrize("stars-1000", "TELEGRAM STARS", "Telegram Stars — 1 000 звёзд", "Пополнение Telegram Stars на 1 000 звёзд.", "✨", "#f59e0b"),
    makePrize("stars-2500", "TELEGRAM STARS", "Telegram Stars — 2 500 звёзд", "Большой запас Telegram Stars.", "✨", "#fbbf24"),
    makePrize("fortnite-1500", "FORTNITE • V-BUCKS", "Fortnite — 1 500 V-Bucks", "Игровая валюта Fortnite.", "🪙", "#38bdf8"),
    makePrize("fortnite-2800", "FORTNITE • V-BUCKS", "Fortnite — 2 800 V-Bucks", "Игровая валюта Fortnite.", "🪙", "#0ea5e9"),
    makePrize("fortnite-5000", "FORTNITE • V-BUCKS", "Fortnite — 5 000 V-Bucks", "Игровая валюта Fortnite.", "💠", "#818cf8"),
    makePrize("fortnite-10000", "FORTNITE • V-BUCKS", "Fortnite — 10 000 V-Bucks", "Крупный набор V-Bucks.", "💠", "#8b5cf6"),
    makePrize("nitro-month", "DISCORD NITRO", "Discord Nitro — 1 месяц", "Подписка Discord Nitro на один месяц.", "💜", "#8b5cf6"),
    makePrize("nitro-year", "DISCORD NITRO", "Discord Nitro — 1 год", "Подписка Discord Nitro на один год.", "💜", "#a78bfa"),
    makePrize("steam-100", "STEAM WALLET", "Steam — баланс 100 ₴", "Пополнение кошелька Steam на 100 гривен.", "🎮", "#38bdf8"),
    makePrize("steam-300", "STEAM WALLET", "Steam — баланс 300 ₴", "Пополнение кошелька Steam на 300 гривен.", "🎮", "#0ea5e9"),
    makePrize("steam-500", "STEAM WALLET", "Steam — баланс 500 ₴", "Пополнение кошелька Steam на 500 гривен.", "🕹️", "#60a5fa"),
    makePrize("nft-basic", "TELEGRAM NFT", "Telegram NFT — обычный подарок", "Коллекционный подарок Telegram.", "🎁", "#fb7185"),
    makePrize("nft-uncommon", "TELEGRAM NFT", "Telegram NFT — необычный подарок", "Необычный коллекционный подарок Telegram.", "🧸", "#f472b6"),
    makePrize("nft-rare", "TELEGRAM NFT", "Telegram NFT — редкий подарок", "Редкий коллекционный подарок Telegram.", "💎", "#38bdf8"),
    makePrize("nft-epic", "TELEGRAM NFT", "Telegram NFT — эпический подарок", "Эпический коллекционный подарок Telegram.", "🌌", "#8b5cf6"),
    makePrize("nft-legendary", "TELEGRAM NFT", "Telegram NFT — легендарный подарок", "Легендарный коллекционный подарок Telegram.", "👑", "#fbbf24"),
    makePrize("nft-collectible", "TELEGRAM NFT", "Telegram NFT — коллекционный подарок", "Коллекционный Telegram-подарок.", "🎀", "#f472b6"),
    makePrize("nft-limited", "TELEGRAM NFT", "Telegram NFT — лимитированный подарок", "Лимитированный Telegram-подарок.", "🌹", "#fb7185"),
    makePrize("nft-gift", "TELEGRAM NFT", "Telegram NFT — collectible", "Цифровой коллекционный подарок Telegram.", "🪄", "#a78bfa"),
    makePrize("nft-rare-collectible", "TELEGRAM NFT", "Telegram NFT — редкий collectible", "Редкий цифровой collectible.", "🦋", "#60a5fa"),
    makePrize("nft-premium", "TELEGRAM NFT", "Telegram NFT — premium collectible", "Премиальный цифровой collectible.", "🏆", "#fbbf24"),
    makePrize("stars-5000", "TELEGRAM STARS", "Telegram Stars — 5 000 звёзд", "Большой набор Telegram Stars.", "🌠", "#f59e0b"),
    makePrize("fortnite-13500", "FORTNITE • V-BUCKS", "Fortnite — 13 500 V-Bucks", "Очень большой набор V-Bucks.", "💠", "#8b5cf6"),
    makePrize("steam-1000", "STEAM WALLET", "Steam — баланс 1 000 ₴", "Пополнение кошелька Steam на 1 000 гривен.", "🎮", "#38bdf8"),
    makePrize("nitro-basic", "DISCORD NITRO", "Discord Nitro Basic — 1 месяц", "Подписка Discord Nitro Basic на один месяц.", "💜", "#a78bfa"),
    makePrize("nft-unique", "TELEGRAM NFT", "Telegram NFT — уникальный подарок", "Уникальный цифровой подарок Telegram.", "💫", "#fbbf24")
  ];

  // DOM
  const giftsStage = document.getElementById('gifts-stage');

  // Use the three original 3D gift designs as templates and build 30 boxes.
  const seedGiftCards = Array.from(giftsStage.querySelectorAll('.gift-card'));
  for (let i = seedGiftCards.length; i < 30; i++) {
    const clone = seedGiftCards[i % seedGiftCards.length].cloneNode(true);
    clone.dataset.index = String(i);
    clone.setAttribute('aria-label', `Открыть подарок ${i + 1}`);
    clone.querySelector('.gift-number').textContent = String(i + 1);
    clone.querySelector('.gift-label').textContent = `Коробка #${i + 1}`;
    giftsStage.appendChild(clone);
  }
  seedGiftCards.forEach((card, i) => {
    card.querySelector('.gift-number').textContent = String(i + 1);
    card.querySelector('.gift-label').textContent = `Коробка #${i + 1}`;
  });
  const giftCards = Array.from(giftsStage.querySelectorAll('.gift-card'));
  const poolPreview = document.getElementById('pool-preview');
  const revealStage = document.getElementById('reveal-stage');
  const prizeCard = document.getElementById('prize-card');
  const prizeTag = document.getElementById('prize-tag');
  const prizeIconWrap = document.getElementById('prize-icon-wrap');
  const prizeTitle = document.getElementById('prize-title');
  const prizeDesc = document.getElementById('prize-desc');
  const prizeActions = document.getElementById('prize-actions');
  const claimBtn = document.getElementById('claim-btn');
  const rerollBtn = document.getElementById('reroll-btn');
  const claimedBanner = document.getElementById('claimed-banner');
  const rerollPill = document.getElementById('reroll-pill');
  const rerollText = document.getElementById('reroll-text');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const soundToggle = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const resetBtn = document.getElementById('reset-btn');
  const bgStars = document.getElementById('bg-stars');
  const confettiCanvas = document.getElementById('confetti-canvas');
  const ctx = confettiCanvas.getContext('2d');

  // State
  let rerollsLeft = 3;
  let openedIndices = new Set();
  let seenPrizeIds = new Set();
  let isAnimating = false;
  let isClaimed = false;
  let selectedCard = null;
  let soundEnabled = true;
  let audioCtx = null;

  // Helpers
  function secureRandomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function pickRandomPrize() {
    const available = PRIZES.filter((p) => !seenPrizeIds.has(p.id));
    const pool = available.length > 0 ? available : PRIZES;

    // Главные призы — редкие джекпоты; остальные награды выпадают чаще.
    const jackpotIds = new Set(['cs-prime', 'steam-350', 'fortnite-skin']);
    const weightedPool = pool.map((prize) => ({
      prize,
      weight: jackpotIds.has(prize.id) ? 1 : 100
    }));
    const totalWeight = weightedPool.reduce((sum, item) => sum + item.weight, 0);
    let roll = secureRandomInt(totalWeight);

    for (const item of weightedPool) {
      roll -= item.weight;
      if (roll < 0) return item.prize;
    }
    return pool[pool.length - 1];
  }

  // Stars background
  function createStars() {
    const count = 38;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty('--dur', `${2.6 + Math.random() * 4}s`);
      star.style.setProperty('--delay', `${Math.random() * 4}s`);
      const size = 2 + Math.random() * 2.2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      frag.appendChild(star);
    }
    bgStars.appendChild(frag);
  }

  // Web Audio subtle chimes
  function playSound(type) {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      if (type === 'open') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.065);
          gain.gain.setValueAtTime(0.001, now + i * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.065 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.35);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.065);
          osc.stop(now + i * 0.065 + 0.38);
        });
      } else if (type === 'claim') {
        const notes = [587.33, 739.99, 880, 1174.66];
        notes.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.055);
          gain.gain.setValueAtTime(0.001, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.055 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.45);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.48);
        });
      } else if (type === 'shake') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      }
    } catch (_) {
      // Ignore audio restrictions
    }
  }

  // Confetti Engine
  let particles = [];
  let confettiAnimId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti(colors = ['#ff5ca8', '#8b5cf6', '#fbbf24', '#38bdf8']) {
    resizeCanvas();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.42;

    for (let i = 0; i < 95; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      particles.push({
        x: centerX + (Math.random() - 0.5) * 80,
        y: centerY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.24,
        alpha: 1,
      });
    }

    if (!confettiAnimId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.alpha > 0.03 && p.y < confettiCanvas.height + 40);

    for (const p of particles) {
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.008;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      ctx.restore();
    }

    if (particles.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiAnimId = null;
    }
  }

  // UI updates
  function updateRerollUI() {
    const word = rerollsLeft === 1 ? 'попытка' : 'попытки';
    if (rerollsLeft > 0) {
      rerollPill.classList.remove('empty');
      rerollText.innerHTML = `Рероллы: <strong>${rerollsLeft}</strong> ${word}`;
      rerollBtn.classList.remove('hidden');
      rerollBtn.textContent = `🎲 Реролл (осталось ${rerollsLeft})`;
    } else {
      rerollPill.classList.add('empty');
      rerollText.innerHTML = 'Рероллы: <strong>0</strong> (закончились)';
      rerollBtn.classList.add('hidden');
    }
  }

  function showPrize(prize) {
    prizeCard.setAttribute('data-prize', prize.id);
    prizeCard.style.setProperty('--prize-accent', prize.colors[0]);
    prizeTag.textContent = prize.tag;
    prizeIconWrap.innerHTML = prize.iconSvg;
    prizeTitle.textContent = prize.title;
    prizeDesc.textContent = prize.desc;

    giftsStage.classList.add('hidden');
    poolPreview.classList.add('hidden');
    revealStage.classList.remove('hidden');
    prizeActions.classList.remove('hidden');
    claimedBanner.classList.add('hidden');

    updateRerollUI();
    launchConfetti(prize.colors);
  }

  function handleGiftClick(card) {
    if (isAnimating || isClaimed) return;
    const index = Number(card.dataset.index);
    if (openedIndices.has(index)) return;

    isAnimating = true;
    openedIndices.add(index);
    selectedCard = card;

    giftCards.forEach((btn) => (btn.disabled = true));
    card.classList.add('opening');
    playSound('shake');

    setTimeout(() => {
      card.classList.remove('opening');
      card.classList.add('opened');
      playSound('open');

      const prize = pickRandomPrize();
      seenPrizeIds.add(prize.id);

      setTimeout(() => {
        showPrize(prize);
        isAnimating = false;
      }, 360);
    }, 520);
  }

  function handleReroll() {
    if (rerollsLeft <= 0 || isAnimating || isClaimed || !selectedCard) return;

    rerollsLeft -= 1;
    selectedCard.classList.add('rerolled');
    selectedCard.disabled = true;
    selectedCard = null;
    updateRerollUI();

    revealStage.classList.add('hidden');
    giftsStage.classList.remove('hidden');
    poolPreview.classList.remove('hidden');

    if (rerollsLeft > 0) {
      heroSubtitle.innerHTML =
        `Открой другую коробку. Осталось <strong>${rerollsLeft}</strong> реролла! 🎲`;
    } else {
      heroSubtitle.innerHTML =
        'Рероллы закончились — выбери подарок из оставшихся коробок!';
    }

    giftCards.forEach((btn) => {
      const idx = Number(btn.dataset.index);
      btn.disabled = openedIndices.has(idx) || btn.classList.contains('rerolled');
    });
  }

  function handleClaim() {
    if (isClaimed) return;
    isClaimed = true;
    prizeActions.classList.add('hidden');
    claimedBanner.classList.remove('hidden');
    heroSubtitle.textContent = 'Ура! Подарок выбран 💝';
    playSound('claim');
    launchConfetti(['#ff5ca8', '#34d399', '#fbbf24', '#ffffff']);
  }

  function resetAll() {
    rerollsLeft = 3;
    openedIndices.clear();
    seenPrizeIds.clear();
    isAnimating = false;
    isClaimed = false;
    selectedCard = null;

    heroSubtitle.innerHTML =
      'Выбери одну из 30 коробок и узнай, что выпадет. У тебя есть <strong>3 реролла</strong> — использованная коробка исчезает.';

    giftCards.forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove('opening', 'opened', 'opened-dim', 'rerolled');
    });

    revealStage.classList.add('hidden');
    giftsStage.classList.remove('hidden');
    poolPreview.classList.remove('hidden');
    updateRerollUI();
  }


  // Affordable advent calendar: day 1 starts on 10 December 2026.
  const adventSection = document.getElementById('advent-section');
  const giveawayContent = document.getElementById('giveaway-content');
  const tabGiveaway = document.getElementById('tab-giveaway');
  const tabAdvent = document.getElementById('tab-advent');
  const adventGrid = document.getElementById('advent-grid');
  const adventStart = new Date(2026, 11, 10);
  const adventKey = 'new-year-advent-2026-v2';
  const adventRewards = [
    { title: 'Telegram Stars — 10', icon: '⭐' },
    { title: 'Telegram Stars — 15', icon: '⭐' },
    { title: 'Telegram Stars — 20', icon: '🌟' },
    { title: 'Telegram Stars — 25', icon: '🌟' },
    { title: 'Telegram Stars — 30', icon: '✨' },
    { title: 'Telegram Stars — 50', icon: '✨' },
    { title: 'Telegram Stars — 100', icon: '🌠' },
    { title: 'Telegram Stars — 150', icon: '🌟' }
  ];
  let adventDays = [];

  function shuffleAdvent(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function createAdventDays() {
    const entries = [
      ...adventRewards.map((reward) => ({ ...reward, empty: false, opened: false })),
      ...Array.from({ length: 16 }, () => ({ title: 'Пусто', icon: '—', empty: true, opened: false }))
    ];
    return shuffleAdvent(entries).map((entry, index) => ({ ...entry, day: index + 1 }));
  }

  function getAdventDayNow() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(adventStart.getFullYear(), adventStart.getMonth(), adventStart.getDate());
    return Math.max(1, Math.min(24, Math.floor((today - start) / 86400000) + 1));
  }

  function saveAdventDays() {
    try { localStorage.setItem(adventKey, JSON.stringify(adventDays)); } catch (_) {}
  }

  function loadAdventDays() {
    try {
      const saved = JSON.parse(localStorage.getItem(adventKey) || 'null');
      if (Array.isArray(saved) && saved.length === 24 &&
          saved.every((item) => Number.isInteger(item.day) && typeof item.opened === 'boolean')) {
        adventDays = saved;
        return;
      }
    } catch (_) {}
    adventDays = createAdventDays();
    saveAdventDays();
  }

  function renderAdventDays() {
    const today = getAdventDayNow();
    adventGrid.innerHTML = '';
    adventDays.forEach((entry) => {
      const locked = entry.day > today;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'advent-door' +
        (entry.opened ? ' opened' : '') +
        (entry.opened && entry.empty ? ' empty-day' : '') +
        (locked ? ' locked' : '') +
        (entry.day === today && !entry.opened ? ' today' : '');
      button.disabled = locked || entry.opened;

      if (entry.opened) {
        button.innerHTML = `<span class="day">ДЕНЬ ${entry.day}</span><span class="door-icon">${entry.icon}</span><span class="door-label">${entry.title}</span>`;
      } else if (locked) {
        button.innerHTML = `<span class="day">ДЕНЬ ${entry.day}</span><span class="door-icon">🔒</span><span class="door-label">ещё рано</span>`;
      } else {
        button.innerHTML = `<span class="day">${entry.day === today ? 'СЕГОДНЯ · ' : ''}ДЕНЬ ${entry.day}</span><span class="door-icon">🎁</span><span class="door-label">открыть</span>`;
      }

      button.addEventListener('click', () => openAdventDay(entry.day));
      adventGrid.appendChild(button);
    });

    document.getElementById('advent-stats').textContent =
      `Открыто: ${adventDays.filter((entry) => entry.opened).length} / 24`;
    document.getElementById('advent-status').textContent =
      `Сегодня доступен день ${today} из 24. Завтра откроется следующее окошко.`;
  }

  function openAdventDay(day) {
    const entry = adventDays.find((item) => item.day === day);
    if (!entry || entry.opened || day > getAdventDayNow()) return;
    entry.opened = true;
    saveAdventDays();
    renderAdventDays();
    document.getElementById('advent-status').textContent = entry.empty
      ? `День ${day}: сегодня пусто 🙃`
      : `День ${day}: ${entry.title}!`;
  }

  function showSiteSection(which) {
    const showAdvent = which === 'advent';
    giveawayContent.classList.toggle('hidden', showAdvent);
    adventSection.classList.toggle('hidden', !showAdvent);
    tabGiveaway.classList.toggle('active', !showAdvent);
    tabAdvent.classList.toggle('active', showAdvent);
    document.getElementById('hero-title').textContent = showAdvent
      ? 'Адвент-календарь'
      : 'Это подарок для тебя';
    heroSubtitle.innerHTML = showAdvent
      ? 'Открывай по одному окошку в день. Внутри небольшие призы или пустой сюрприз.'
      : 'Выбери одну из 30 коробок. У тебя есть <strong>3 реролла</strong> — использованная коробка исчезает.';
    resetBtn.classList.toggle('hidden', showAdvent);
  }

  tabGiveaway.addEventListener('click', () => showSiteSection('giveaway'));
  tabAdvent.addEventListener('click', () => showSiteSection('advent'));

  // Event listeners
  giftCards.forEach((card) => {
    card.addEventListener('click', () => handleGiftClick(card));
  });

  rerollBtn.addEventListener('click', handleReroll);
  claimBtn.addEventListener('click', handleClaim);
  resetBtn.addEventListener('click', resetAll);

  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
  });

  window.addEventListener('resize', resizeCanvas);

  // Init
  createStars();
  resizeCanvas();
  loadAdventDays();
  renderAdventDays();
  updateRerollUI();
})();