/* =========================================================
   Sri Study AI — Auth, High-Animation Splash & Study Chat
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    USERS: 'sriStudyUsers_v1',
    SESSION: 'sriStudySession_v1',
    CHATS: 'sriStudyChats_v1',
    API: 'sriStudyApiSettings_v1',
    CACHE: 'sriStudyAnswerCache_v4',
  };

  const DEFAULT_MODELS = {
    instant: [
      { id: 'instant-study', label: 'Instant Math + Wikipedia Search (< 0.4s)' },
    ],
    groq: [
      { id: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B Instant (~0.2s Full AI)' },
      { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B Versatile (Smart & Fast)' },
      { id: 'meta-llama/llama-4-scout-17b-16e-instruct', label: 'Llama 4 Scout 17B Vision (Free — Reads Handwritten PDFs/Images)' },
    ],
    openrouter: [
      { id: 'openrouter/free', label: 'Auto Free Router (Best Available Free AI)' },
      { id: 'google/gemma-3-27b-it:free', label: 'Gemma 3 27B Vision (Free — Handwritten PDFs/Images)' },
      { id: 'google/gemma-4-26b-a4b:free', label: 'Google Gemma 4 26B Free' },
    ],
    ollama: [
      { id: 'qwen2.5:0.5b', label: 'Qwen 2.5 0.5B (Ultra-Fast — 398 MB)' },
      { id: 'llama3.2:1b', label: 'Llama 3.2 1B (Very Fast — 1.3 GB)' },
      { id: 'qwen2.5:1.5b', label: 'Qwen 2.5 1.5B (Fast Study Model)' },
      { id: 'llama3.2', label: 'Llama 3.2 3B (Detailed, Slower on CPU)' },
    ],
    gemini: [
      { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon (Balanced)' },
      { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Fast)' },
      { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite (Light & Quick)' },
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Legacy)' },
    ],
    openai: [
      { id: 'gpt-4o-mini', label: 'GPT-4o mini (Fast & Light)' },
      { id: 'gpt-4.1-mini', label: 'GPT-4.1 mini' },
      { id: 'gpt-4.1', label: 'GPT-4.1' },
    ],
  };

  const STUDY_MODES = {
    general: {
      label: 'Ask Anything',
      prompt:
        'You are Sri Study AI, a friendly, fast student tutor like ChatGPT and Gemini. Give crisp, clear, direct answers in 3-6 short sentences or brief bullets unless the student asks for full detail.',
    },
    simple: {
      label: 'Explain Simple',
      prompt:
        'You are Sri Study AI. Explain concepts quickly and concisely in very simple everyday language using short sentences and one clear analogy.',
    },
    steps: {
      label: 'Step-by-Step',
      prompt:
        'You are Sri Study AI. Solve and explain problems concisely step by step (Step 1, Step 2, etc.) with short lines so the student understands immediately.',
    },
    summary: {
      label: 'Exam Summary',
      prompt:
        'You are Sri Study AI, a concise study tutor. Summarize chapters, key dates, formulas, and exam revision points in clean bullet lists.',
    },
    quiz: {
      label: 'Practice Quiz',
      prompt:
        'You are Sri Study AI in Practice Quiz Coach mode. Give concise practice questions or flashcards with brief explanations.',
    },
  };

  // DOM References
  const el = {
    bgCanvas: document.getElementById('bgCanvas'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    authView: document.getElementById('authView'),
    authCard: document.getElementById('authCard'),
    authTabs: document.querySelector('.auth-tabs'),
    tabSignIn: document.getElementById('tabSignIn'),
    tabSignUp: document.getElementById('tabSignUp'),
    authForm: document.getElementById('authForm'),
    usernameInput: document.getElementById('usernameInput'),
    passwordInput: document.getElementById('passwordInput'),
    confirmGroup: document.getElementById('confirmGroup'),
    confirmPasswordInput: document.getElementById('confirmPasswordInput'),
    togglePwBtn: document.getElementById('togglePwBtn'),
    pwStrengthBar: document.getElementById('pwStrengthBar'),
    authError: document.getElementById('authError'),
    authSubmitBtn: document.getElementById('authSubmitBtn'),
    demoSriBtn: document.getElementById('demoSriBtn'),

    welcomeSplash: document.getElementById('welcomeSplash'),
    splashGreeting: document.getElementById('splashGreeting'),
    splashSub: document.getElementById('splashSub'),
    splashProgressFill: document.getElementById('splashProgressFill'),

    appView: document.getElementById('appView'),
    sidebar: document.getElementById('sidebar'),
    toggleSidebarBtn: document.getElementById('toggleSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    newChatBtn: document.getElementById('newChatBtn'),
    modePills: document.getElementById('modePills'),
    activeModeBadge: document.getElementById('activeModeBadge'),
    chatHistoryList: document.getElementById('chatHistoryList'),
    userAvatarLetter: document.getElementById('userAvatarLetter'),
    sidebarGreeting: document.getElementById('sidebarGreeting'),
    topbarGreetingText: document.getElementById('topbarGreetingText'),
    heroTitle: document.getElementById('heroTitle'),
    apiStatusMini: document.getElementById('apiStatusMini'),
    apiStatusDot: document.getElementById('apiStatusDot'),
    apiStatusLabel: document.getElementById('apiStatusLabel'),
    topbarQuizBtn: document.getElementById('topbarQuizBtn'),
    topbarApiBtn: document.getElementById('topbarApiBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    replayAnimBtn: document.getElementById('replayAnimBtn'),
    signOutBtn: document.getElementById('signOutBtn'),

    chatScrollArea: document.getElementById('chatScrollArea'),
    heroEmptyState: document.getElementById('heroEmptyState'),
    promptGrid: document.getElementById('promptGrid'),
    chatFeed: document.getElementById('chatFeed'),
    typingStatusPill: document.getElementById('typingStatusPill'),
    attachmentBar: document.getElementById('attachmentBar'),
    fileInput: document.getElementById('fileInput'),
    attachFileBtn: document.getElementById('attachFileBtn'),
    chatForm: document.getElementById('chatForm'),
    promptInput: document.getElementById('promptInput'),
    sendBtn: document.getElementById('sendBtn'),
    composerNote: document.getElementById('composerNote'),

    settingsModal: document.getElementById('settingsModal'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    providerSelect: document.getElementById('providerSelect'),
    instantHintGroup: document.getElementById('instantHintGroup'),
    ollamaUrlGroup: document.getElementById('ollamaUrlGroup'),
    ollamaUrlInput: document.getElementById('ollamaUrlInput'),
    apiKeyGroup: document.getElementById('apiKeyGroup'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    toggleApiKeyBtn: document.getElementById('toggleApiKeyBtn'),
    apiKeyHint: document.getElementById('apiKeyHint'),
    modelSelect: document.getElementById('modelSelect'),
    refreshModelsBtn: document.getElementById('refreshModelsBtn'),
    settingsStatus: document.getElementById('settingsStatus'),
    clearKeyBtn: document.getElementById('clearKeyBtn'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),

    quizModal: document.getElementById('quizModal'),
    quizForm: document.getElementById('quizForm'),
    closeQuizBtn: document.getElementById('closeQuizBtn'),
    quizCancelBtn: document.getElementById('quizCancelBtn'),
    quizTopicInput: document.getElementById('quizTopicInput'),
    quizQuickTopics: document.getElementById('quizQuickTopics'),
    quizCountInput: document.getElementById('quizCountInput'),
    quizCountPills: document.getElementById('quizCountPills'),
    quizDiffSelect: document.getElementById('quizDiffSelect'),
    quizFileInput: document.getElementById('quizFileInput'),
    quizAttachBtn: document.getElementById('quizAttachBtn'),
    quizFileStatus: document.getElementById('quizFileStatus'),
    quizError: document.getElementById('quizError'),
    generateQuizBtn: document.getElementById('generateQuizBtn'),

    topbarImageBtn: document.getElementById('topbarImageBtn'),
    imageModal: document.getElementById('imageModal'),
    imageForm: document.getElementById('imageForm'),
    closeImageBtn: document.getElementById('closeImageBtn'),
    imageCancelBtn: document.getElementById('imageCancelBtn'),
    imagePromptInput: document.getElementById('imagePromptInput'),
    imageQuickTopics: document.getElementById('imageQuickTopics'),
    imageStyleSelect: document.getElementById('imageStyleSelect'),
    imageError: document.getElementById('imageError'),
    generateImageBtn: document.getElementById('generateImageBtn'),
    imageLightboxModal: document.getElementById('imageLightboxModal'),
    lightboxTitle: document.getElementById('lightboxTitle'),
    lightboxDownloadBtn: document.getElementById('lightboxDownloadBtn'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn'),
    lightboxImg: document.getElementById('lightboxImg'),

    topbarLiveBtn: document.getElementById('topbarLiveBtn'),
    liveDataModal: document.getElementById('liveDataModal'),
    liveDataForm: document.getElementById('liveDataForm'),
    closeLiveModalBtn: document.getElementById('closeLiveModalBtn'),
    liveModalCancelBtn: document.getElementById('liveModalCancelBtn'),
    refreshLiveTickerBtn: document.getElementById('refreshLiveTickerBtn'),
    liveTickerUpdated: document.getElementById('liveTickerUpdated'),
    liveTickerGold24: document.getElementById('liveTickerGold24'),
    liveTickerGold22: document.getElementById('liveTickerGold22'),
    liveTickerSilver: document.getElementById('liveTickerSilver'),
    liveTickerFx: document.getElementById('liveTickerFx'),
    liveTopicChips: document.getElementById('liveTopicChips'),
    liveMetalOptions: document.getElementById('liveMetalOptions'),
    liveFxOptions: document.getElementById('liveFxOptions'),
    liveWeatherOptions: document.getElementById('liveWeatherOptions'),
    liveCryptoOptions: document.getElementById('liveCryptoOptions'),
    liveCurrencySelect: document.getElementById('liveCurrencySelect'),
    livePuritySelect: document.getElementById('livePuritySelect'),
    liveWeightInput: document.getElementById('liveWeightInput'),
    liveFxAmountInput: document.getElementById('liveFxAmountInput'),
    liveFxFromSelect: document.getElementById('liveFxFromSelect'),
    liveFxToSelect: document.getElementById('liveFxToSelect'),
    liveCityInput: document.getElementById('liveCityInput'),
    liveCryptoCoinSelect: document.getElementById('liveCryptoCoinSelect'),
    liveCryptoCurSelect: document.getElementById('liveCryptoCurSelect'),
    liveEstimateBanner: document.getElementById('liveEstimateBanner'),
    liveModalError: document.getElementById('liveModalError'),
    runLiveAnalysisBtn: document.getElementById('runLiveAnalysisBtn'),
  };

  // App State
  const state = {
    authMode: 'signin',
    currentUser: null,
    activeMode: 'general',
    activeChatId: null,
    isSending: false,
    pendingAttachments: [],
    liveKind: 'gold',
    liveTickerCache: null,
    apiSettings: {
      provider: 'instant',
      apiKey: '',
      ollamaUrl: 'http://localhost:11434',
      model: 'instant-study',
    },
  };

  // =========================================================
  // Utility Helpers
  // =========================================================
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDisplayName(username) {
    const clean = String(username || 'Sri').trim();
    if (!clean) return 'Sri';
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  function createRandomSalt() {
    const bytes = new Uint8Array(12);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function hashPassword(password, salt) {
    const payload = `${salt}:${password}`;
    if (window.crypto && window.crypto.subtle) {
      const encoded = new TextEncoder().encode(payload);
      const digest = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Lightweight fallback only if WebCrypto subtle is unavailable
    let h = 2166136261;
    for (let i = 0; i < payload.length; i += 1) {
      h ^= payload.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv_${(h >>> 0).toString(16)}`;
  }

  // =========================================================
  // Study-Themed Background: Floating Symbols + Mind-Map Web
  // =========================================================
  function initBackgroundParticles() {
    const canvas = el.bgCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const palette = ['#0b2c4d', '#144272', '#b45309', '#047857', '#1d4ed8', '#64748b'];
    const studyGlyphs = [
      '∑',
      'π',
      '√',
      '∞',
      'Δ',
      'λ',
      'α',
      '∫',
      '⚛',
      'H₂O',
      'E=mc²',
      '{ }',
      '</>',
      'A+',
      '✦',
      '⚡',
      '≈',
      'θ',
    ];
    const pointer = { x: -9999, y: -9999 };

    // 1. Floating glowing study & academic symbols
    const symbols = Array.from({ length: 34 }, () => {
      const text = studyGlyphs[Math.floor(Math.random() * studyGlyphs.length)];
      const isFormula = text.length > 2;
      return {
        text,
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: Math.random() * width,
        size: isFormula ? 13 + Math.random() * 6 : 18 + Math.random() * 14,
        vy: -(0.45 + Math.random() * 0.85),
        swayAmp: 12 + Math.random() * 22,
        swaySpeed: 0.012 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        rot: (Math.random() - 0.5) * 0.4,
        vRot: (Math.random() - 0.5) * 0.008,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.18 + Math.random() * 0.24,
      };
    });

    // 2. Mind-map knowledge network nodes
    const nodeCount = Math.min(54, Math.max(24, Math.floor((width * height) / 26000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      r: 1.6 + Math.random() * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    // 3. Soft twinkling study dust motes
    const sparks = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.25 + Math.random() * 0.55),
      r: 0.9 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    let bgTickCounter = 0;

    function tick() {
      bgTickCounter += 1;
      // Pause heavy backdrop drawing while answering/streaming for instant UI responsiveness
      if (state.isSending) {
        requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Mind-map concept network connections & glowing nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const mDist = Math.hypot(pointer.x - a.x, pointer.y - a.y);
        const nearCursor = mDist < 190;

        ctx.beginPath();
        ctx.arc(a.x, a.y, nearCursor ? a.r * 1.55 : a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.globalAlpha = nearCursor ? 0.48 : 0.24;
        ctx.fill();

        if (!state.isSending && nearCursor) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = a.color;
          ctx.globalAlpha = (1 - mDist / 190) * 0.34;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        if (!state.isSending) {
          for (let j = i + 1; j < nodes.length; j += 1) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 140) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = '#0b2c4d';
              ctx.globalAlpha = (1 - dist / 140) * 0.11;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }

      // 2. Floating academic & study symbols (Math, Science, Coding)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let sIdx = 0; sIdx < symbols.length; sIdx += 1) {
        const sym = symbols[sIdx];
        sym.y += sym.vy;
        sym.phase += sym.swaySpeed;
        sym.rot += sym.vRot;
        sym.x = sym.baseX + Math.sin(sym.phase) * sym.swayAmp;

        if (sym.y < -40) {
          sym.y = height + 40;
          sym.baseX = Math.random() * width;
        }

        const pDist = Math.hypot(pointer.x - sym.x, pointer.y - sym.y);
        const hoverBoost = pDist < 150 ? 1 - pDist / 150 : 0;
        const drawScale = 1 + hoverBoost * 0.35;

        ctx.save();
        ctx.translate(sym.x, sym.y);
        ctx.rotate(sym.rot);
        ctx.scale(drawScale, drawScale);
        ctx.font = `700 ${Math.round(sym.size)}px 'Space Grotesk', 'JetBrains Mono', sans-serif`;
        ctx.fillStyle = sym.color;
        ctx.globalAlpha = Math.min(0.88, sym.alpha + hoverBoost * 0.45);
        ctx.fillText(sym.text, 0, 0);
        ctx.restore();
      }

      // 3. Rising gentle study sparkles
      for (let k = 0; k < sparks.length; k += 1) {
        const sp = sparks[k];
        sp.y += sp.vy;
        sp.phase += 0.045;
        if (sp.y < -10) {
          sp.y = height + 10;
          sp.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = 0.25 + (Math.sin(sp.phase) * 0.5 + 0.5) * 0.5;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }

    tick();
  }

  // =========================================================
  // Confetti + Firework Burst for "Hi, Sri!" Splash
  // =========================================================
  function launchConfettiBurst() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const cx = w / 2;
    const cy = h / 2 - 40;
    const palette = ['#22d3ee', '#6366f1', '#a855f7', '#ec4899', '#34d399', '#fde047'];
    const pieces = [];

    function addBurst(originX, originY, count, minSpeed, maxSpeed) {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
        pieces.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: Math.random() * 7 + 3.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.28,
          color: palette[Math.floor(Math.random() * palette.length)],
          isOrb: Math.random() < 0.35,
          life: 1,
        });
      }
    }

    let burstsPending = 2;
    addBurst(cx, cy, 110, 3, 13);
    setTimeout(() => {
      addBurst(w * 0.28, h * 0.36, 55, 2.5, 9.5);
      burstsPending -= 1;
    }, 260);
    setTimeout(() => {
      addBurst(w * 0.72, h * 0.36, 55, 2.5, 9.5);
      burstsPending -= 1;
    }, 420);

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.13;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 0.0095;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.isOrb) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
      if (alive || burstsPending > 0) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }

    requestAnimationFrame(frame);
  }

  // =========================================================
  // Auth Logic (Sign In / Create Account)
  // =========================================================
  async function ensureSeedDemoUser() {
    const users = readJson(STORAGE_KEYS.USERS, {});
    if (!users.sri) {
      const salt = createRandomSalt();
      const hash = await hashPassword('sri123', salt);
      users.sri = {
        username: 'Sri',
        salt,
        hash,
        createdAt: Date.now(),
      };
      writeJson(STORAGE_KEYS.USERS, users);
    }
  }

  function setAuthMode(mode) {
    state.authMode = mode;
    const isSignup = mode === 'signup';
    el.authTabs.classList.toggle('signup', isSignup);
    el.tabSignIn.classList.toggle('active', !isSignup);
    el.tabSignUp.classList.toggle('active', isSignup);
    el.tabSignIn.setAttribute('aria-selected', String(!isSignup));
    el.tabSignUp.setAttribute('aria-selected', String(isSignup));

    el.confirmGroup.classList.toggle('hidden', !isSignup);
    el.confirmPasswordInput.required = isSignup;
    el.passwordInput.setAttribute('autocomplete', isSignup ? 'new-password' : 'current-password');
    el.authSubmitBtn.querySelector('.btn-label').textContent = isSignup
      ? 'Sign Up'
      : 'Login';
    const switchRow = document.getElementById('authSwitchRow');
    const signUpBtn = document.getElementById('signUpLink');
    if (switchRow && signUpBtn) {
      const span = switchRow.querySelector('span');
      if (span) span.textContent = isSignup ? 'Already have an account?' : "Don't have an account?";
      signUpBtn.textContent = isSignup ? 'Login' : 'Sign up';
    }
    const forgotNotice = document.getElementById('forgotPwNotice');
    if (forgotNotice) forgotNotice.classList.add('hidden');
    hideAuthError();
  }

  function showAuthError(msg) {
    el.authError.textContent = msg;
    el.authError.classList.remove('hidden');
    el.authCard.classList.remove('shake');
    void el.authCard.offsetWidth;
    el.authCard.classList.add('shake');
  }

  function hideAuthError() {
    el.authError.textContent = '';
    el.authError.classList.add('hidden');
  }

  function updatePasswordStrength(pw) {
    let score = 0;
    if (pw.length >= 4) score += 25;
    if (pw.length >= 8) score += 25;
    if (/[A-Z]/.test(pw) || /[0-9]/.test(pw)) score += 25;
    if (/[^A-Za-z0-9]/.test(pw)) score += 25;

    el.pwStrengthBar.style.width = `${score}%`;
    if (score <= 25) el.pwStrengthBar.style.background = '#f87171';
    else if (score <= 50) el.pwStrengthBar.style.background = '#fbbf24';
    else if (score <= 75) el.pwStrengthBar.style.background = '#38bdf8';
    else el.pwStrengthBar.style.background = '#34d399';
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    hideAuthError();

    const rawUser = el.usernameInput.value.trim();
    const password = el.passwordInput.value;
    const key = rawUser.toLowerCase();

    if (rawUser.length < 2) {
      showAuthError('Please enter a username (at least 2 characters).');
      return;
    }
    if (password.length < 4) {
      showAuthError('Password must be at least 4 characters.');
      return;
    }

    const users = readJson(STORAGE_KEYS.USERS, {});

    if (state.authMode === 'signup') {
      if (password !== el.confirmPasswordInput.value) {
        showAuthError('Passwords do not match.');
        return;
      }
      if (users[key]) {
        showAuthError('That username already exists. Switch to Sign In.');
        return;
      }

      const salt = createRandomSalt();
      const hash = await hashPassword(password, salt);
      users[key] = {
        username: formatDisplayName(rawUser),
        salt,
        hash,
        createdAt: Date.now(),
      };
      writeJson(STORAGE_KEYS.USERS, users);
      completeLogin(users[key].username, true);
      return;
    }

    // Sign In
    const existing = users[key];
    if (!existing) {
      showAuthError('Account not found. Try Create Account or Demo Login.');
      return;
    }
    const candidateHash = await hashPassword(password, existing.salt);
    if (candidateHash !== existing.hash) {
      showAuthError('Incorrect password. Please try again.');
      return;
    }

    completeLogin(existing.username, false);
  }

  function completeLogin(displayName, isNewAccount) {
    const cleanName = formatDisplayName(displayName);
    state.currentUser = cleanName;
    writeJson(STORAGE_KEYS.SESSION, { username: cleanName, signedInAt: Date.now() });

    el.authView.classList.add('hidden');
    playWelcomeSplash(cleanName, isNewAccount, () => {
      openWorkspace(cleanName);
    });
  }

  function playWelcomeSplash(displayName, isNewAccount, onDone) {
    const greeting = `Hi, ${displayName}!`;
    el.splashGreeting.innerHTML = '';

    Array.from(greeting).forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = ch === ' ' ? 'splash-letter space' : 'splash-letter';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.setProperty('--delay', `${idx * 0.055}s`);
      el.splashGreeting.appendChild(span);
    });

    el.splashSub.textContent = isNewAccount
      ? `Account created! Welcome to your AI Study Studio, ${displayName}.`
      : `Welcome back, ${displayName}! Launching your AI Study Studio...`;

    el.splashProgressFill.style.width = '0%';
    el.welcomeSplash.classList.remove('hidden', 'fade-out');
    launchConfettiBurst();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.splashProgressFill.style.width = '100%';
      });
    });

    setTimeout(() => {
      el.welcomeSplash.classList.add('fade-out');
      setTimeout(() => {
        el.welcomeSplash.classList.add('hidden');
        el.welcomeSplash.classList.remove('fade-out');
        if (onDone) onDone();
      }, 520);
    }, 2350);
  }

  function signOut() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    state.currentUser = null;
    state.activeChatId = null;
    el.appView.classList.add('hidden');
    el.authView.classList.remove('hidden');
    el.passwordInput.value = '';
    el.confirmPasswordInput.value = '';
    hideAuthError();
  }

  function initAuthCardTilt() {
    el.authCard.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = el.authCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.authCard.style.transform = `rotateY(${x * 2}deg) rotateX(${-y * 2}deg)`;
    });
    el.authCard.addEventListener('mouseleave', () => {
      el.authCard.style.transform = '';
    });
  }

  // =========================================================
  // Workspace & Chat Storage
  // =========================================================
  function getUserChats() {
    const all = readJson(STORAGE_KEYS.CHATS, {});
    const userKey = (state.currentUser || 'Sri').toLowerCase();
    return all[userKey] || [];
  }

  function saveUserChats(chats) {
    const all = readJson(STORAGE_KEYS.CHATS, {});
    const userKey = (state.currentUser || 'Sri').toLowerCase();
    all[userKey] = chats;
    if (!writeJson(STORAGE_KEYS.CHATS, all)) {
      // Prune heavy base64 payloads so localStorage quota is never exceeded
      all[userKey] = chats.map((chat) => ({
        ...chat,
        messages: (chat.messages || []).map((msg) => {
          const next = { ...msg };
          if (Array.isArray(next.attachments)) {
            next.attachments = next.attachments.map(({ base64Data, dataUrl, pageImages, ...rest }) => ({
              ...rest,
            }));
          }
          if (next.imageData && next.imageData.dataUrl) {
            const { dataUrl, ...metaOnly } = next.imageData;
            next.imageData = metaOnly;
          }
          return next;
        }),
      }));
      writeJson(STORAGE_KEYS.CHATS, all);
    }
  }

  function openWorkspace(displayName) {
    el.appView.classList.remove('hidden');
    el.userAvatarLetter.textContent = displayName.charAt(0).toUpperCase();
    el.sidebarGreeting.textContent = `Hi, ${displayName}!`;
    el.topbarGreetingText.textContent = `Hi, ${displayName}!`;
    el.heroTitle.textContent = `Hi, ${displayName}! What are we learning today?`;

    loadApiSettings();
    renderChatHistory();

    const chats = getUserChats();
    if (chats.length > 0 && !state.activeChatId) {
      selectChat(chats[0].id);
    } else if (!state.activeChatId) {
      startNewChat();
    }
  }

  function startNewChat() {
    state.activeChatId = null;
    state.pendingAttachments = [];
    renderAttachmentBar();
    el.chatFeed.innerHTML = '';
    el.chatFeed.classList.add('hidden');
    el.heroEmptyState.classList.remove('hidden');
    renderChatHistory();
    el.promptInput.focus();
  }

  function selectChat(chatId) {
    const chats = getUserChats();
    const found = chats.find((c) => c.id === chatId);
    if (!found) {
      startNewChat();
      return;
    }

    state.activeChatId = found.id;
    el.heroEmptyState.classList.add('hidden');
    el.chatFeed.classList.remove('hidden');
    el.chatFeed.innerHTML = '';

    for (const msg of found.messages) {
      let hydratedImageData = msg.imageData || null;
      if (hydratedImageData && !hydratedImageData.dataUrl && hydratedImageData.subject) {
        hydratedImageData = createVerifiedStudyImage(hydratedImageData.subject, hydratedImageData.style || 'diagram');
      }
      appendMessageElement(
        msg.role,
        msg.text,
        false,
        msg.attachments || [],
        msg.quizData || null,
        hydratedImageData,
        msg.liveData || null,
        found,
        msg
      );
    }
    scrollFeedToBottom();
    renderChatHistory();
  }

  function deleteChat(chatId, event) {
    event.stopPropagation();
    const remaining = getUserChats().filter((c) => c.id !== chatId);
    saveUserChats(remaining);
    if (state.activeChatId === chatId) {
      if (remaining.length > 0) selectChat(remaining[0].id);
      else startNewChat();
    } else {
      renderChatHistory();
    }
  }

  function renderChatHistory() {
    const chats = getUserChats();
    el.chatHistoryList.innerHTML = '';

    if (chats.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'sidebar-tag';
      emptyLi.style.padding = '6px 4px';
      emptyLi.textContent = 'Your saved study chats will appear here.';
      el.chatHistoryList.appendChild(emptyLi);
      return;
    }

    for (const chat of chats) {
      const li = document.createElement('li');
      li.className = `history-item${chat.id === state.activeChatId ? ' active' : ''}`;
      li.addEventListener('click', () => {
        selectChat(chat.id);
        if (window.innerWidth <= 820) el.sidebar.classList.add('collapsed');
      });

      const titleSpan = document.createElement('span');
      titleSpan.className = 'history-title';
      titleSpan.textContent = chat.title;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'history-del';
      delBtn.title = 'Delete chat';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', (e) => deleteChat(chat.id, e));

      li.appendChild(titleSpan);
      li.appendChild(delBtn);
      el.chatHistoryList.appendChild(li);
    }
  }

  function scrollFeedToBottom() {
    el.chatScrollArea.scrollTop = el.chatScrollArea.scrollHeight;
  }

  // =========================================================
  // Safe Markdown Renderer (Escapes HTML first)
  // =========================================================
  function renderMarkdownSafe(markdownText) {
    const codeBlocks = [];
    const withPlaceholders = String(markdownText || '').replace(
      /```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g,
      (_, lang, code) => {
        const idx = codeBlocks.length;
        codeBlocks.push({
          lang: lang || 'code',
          code: code.replace(/\n$/, ''),
        });
        return `@@CODE_BLOCK_${idx}@@`;
      }
    );

    const escaped = escapeHtml(withPlaceholders);

    const lines = escaped.split('\n');
    const htmlParts = [];
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
      if (inUl) {
        htmlParts.push('</ul>');
        inUl = false;
      }
      if (inOl) {
        htmlParts.push('</ol>');
        inOl = false;
      }
    };

    const inlineFormat = (line) =>
      line
        .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      const codeMatch = trimmed.match(/^@@CODE_BLOCK_(\d+)@@$/);
      if (codeMatch) {
        closeLists();
        const block = codeBlocks[Number(codeMatch[1])];
        htmlParts.push(
          `<div class="code-block-wrap">` +
            `<div class="code-block-head"><span>${escapeHtml(block.lang)}</span>` +
            `<button type="button" class="copy-code-btn">Copy</button></div>` +
            `<pre><code>${escapeHtml(block.code)}</code></pre></div>`
        );
        continue;
      }

      if (!trimmed) {
        closeLists();
        continue;
      }

      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        closeLists();
        const level = hMatch[1].length;
        htmlParts.push(`<h${level}>${inlineFormat(hMatch[2])}</h${level}>`);
        continue;
      }

      const bqMatch = trimmed.match(/^&gt;\s*(.+)$/);
      if (bqMatch) {
        closeLists();
        htmlParts.push(`<blockquote class="main-answer-box">${inlineFormat(bqMatch[1])}</blockquote>`);
        continue;
      }

      const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
      if (ulMatch) {
        if (inOl) {
          htmlParts.push('</ol>');
          inOl = false;
        }
        if (!inUl) {
          htmlParts.push('<ul>');
          inUl = true;
        }
        htmlParts.push(`<li>${inlineFormat(ulMatch[1])}</li>`);
        continue;
      }

      const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
      if (olMatch) {
        if (inUl) {
          htmlParts.push('</ul>');
          inUl = false;
        }
        if (!inOl) {
          htmlParts.push('<ol>');
          inOl = true;
        }
        htmlParts.push(`<li>${inlineFormat(olMatch[1])}</li>`);
        continue;
      }

      closeLists();
      htmlParts.push(`<p>${inlineFormat(trimmed)}</p>`);
    }

    closeLists();
    return htmlParts.join('');
  }

  /**
   * Highlight the primary answer, direct quote, or computed final result in distinct colors.
   */
  function highlightMainAnswer(bubble) {
    if (!bubble || bubble.classList.contains('type-error')) return;

    const resultLabelRe =
      /^(?:solution|roots?|repeated root|complex roots?|answer|calculation|simple interest|total amount|voltage|result|direct answer)\b/i;
    const metaLabelRe =
      /^(?:equation|standard form|formula|discriminant|structure|columns|sections covered|key concepts)\b/i;

    bubble.querySelectorAll('li, p').forEach((node) => {
      if (node.closest('blockquote, pre, .code-block-wrap')) return;
      const text = node.textContent.trim();
      const firstStrong = node.querySelector(':scope > strong:first-child');
      const firstLabel = firstStrong ? firstStrong.textContent.replace(/[:]/g, '').trim() : '';
      if (firstLabel && metaLabelRe.test(firstLabel)) return;
      if (firstStrong && text.endsWith(':') && node.textContent.trim() === firstStrong.textContent.trim()) return;
      const hasResultLabel =
        (firstLabel && resultLabelRe.test(firstLabel)) ||
        (/\s=\s/.test(text) && Boolean(node.querySelector('strong, code.inline-code')));

      if (hasResultLabel) {
        node.classList.add('main-answer-box', 'is-inline-answer');
        const codes = node.querySelectorAll('code.inline-code');
        const lastCode = codes[codes.length - 1];
        if (lastCode) lastCode.classList.add('main-answer-value');
        const strongs = node.querySelectorAll('strong');
        const lastStrong = strongs[strongs.length - 1];
        if (lastStrong && lastStrong !== firstStrong) {
          lastStrong.classList.add('main-answer-value');
        }
      }
    });

    if (bubble.querySelector('blockquote.main-answer-box, .main-answer-box')) return;

    const leadParagraph = Array.from(bubble.children).find(
      (elNode) =>
        elNode.tagName === 'P' &&
        elNode.textContent.trim().length > 14 &&
        !/^(?:related topics|also attached|note:|\*note:)/i.test(elNode.textContent.trim())
    );
    if (leadParagraph) {
      leadParagraph.classList.add('main-answer-box');
    } else {
      const firstItem = bubble.querySelector('ul > li, ol > li');
      if (firstItem) firstItem.classList.add('main-answer-box', 'is-inline-answer');
    }
  }

  const IDENTITY_REPLY_TEXT = 'Hi Sriram "I am Sri AI" how can I help you?';

  function triggerIdentityHighAnimation(targetEl) {
    const rect = targetEl ? targetEl.getBoundingClientRect() : null;
    const cx = rect && rect.width ? rect.left + rect.width * 0.45 : window.innerWidth * 0.5;
    const cy = rect && rect.height ? rect.top + rect.height * 0.5 : window.innerHeight * 0.45;
    triggerTouchBurst(cx, cy, 22);
    setTimeout(() => triggerTouchBurst(Math.max(60, cx - 120), Math.max(80, cy - 28), 16), 110);
    setTimeout(() => triggerTouchBurst(Math.min(window.innerWidth - 60, cx + 130), Math.max(80, cy + 20), 16), 220);
    setTimeout(() => triggerTouchBurst(cx, cy, 18), 340);
  }

  function renderAnimatedIdentityCard(bubble, withBurst = false) {
    const card = document.createElement('div');
    card.className = 'sri-identity-card main-answer-box';

    const orbWrap = document.createElement('div');
    orbWrap.className = 'id-orb-wrap';
    orbWrap.setAttribute('aria-hidden', 'true');
    const r1 = document.createElement('div');
    r1.className = 'id-ring';
    const r2 = document.createElement('div');
    r2.className = 'id-ring r2';
    const core = document.createElement('div');
    core.className = 'id-core-badge';
    core.textContent = '✦';
    orbWrap.appendChild(r1);
    orbWrap.appendChild(r2);
    orbWrap.appendChild(core);

    const copyWrap = document.createElement('div');
    copyWrap.className = 'id-copy-wrap';

    const greetEl = document.createElement('div');
    greetEl.className = 'id-greeting-line';
    greetEl.appendChild(document.createTextNode('Hi Sriram '));
    const waveSpan = document.createElement('span');
    waveSpan.className = 'id-wave-emoji';
    waveSpan.setAttribute('aria-hidden', 'true');
    waveSpan.textContent = '👋';
    greetEl.appendChild(waveSpan);

    const quoteEl = document.createElement('div');
    quoteEl.className = 'id-quote-shimmer';
    quoteEl.textContent = '"I am Sri AI" ';

    const helpEl = document.createElement('div');
    helpEl.className = 'id-help-line';
    helpEl.textContent = 'how can I help you? ✨';

    copyWrap.appendChild(greetEl);
    copyWrap.appendChild(quoteEl);
    copyWrap.appendChild(helpEl);

    card.appendChild(orbWrap);
    card.appendChild(copyWrap);

    card.addEventListener('click', () => {
      card.classList.remove('pulse-replay');
      void card.offsetWidth;
      card.classList.add('pulse-replay');
      triggerIdentityHighAnimation(card);
    });

    bubble.innerHTML = '';
    bubble.appendChild(card);

    if (withBurst) {
      requestAnimationFrame(() => triggerIdentityHighAnimation(card));
    }
  }

  function renderFinalAiBubble(bubble, markdownText, liveData = null, chatRef = null, msgRef = null) {
    if (markdownText === IDENTITY_REPLY_TEXT) {
      renderAnimatedIdentityCard(bubble, false);
      return;
    }
    if (isTypeErrorReply(markdownText)) {
      bubble.classList.add('type-error');
    } else {
      bubble.classList.remove('type-error');
    }
    bubble.innerHTML = renderMarkdownSafe(markdownText);
    wireCopyButtons(bubble);
    highlightMainAnswer(bubble);
    if (liveData) {
      renderLiveAnalysisCard(bubble, liveData, chatRef, msgRef);
    }
  }

  function wireCopyButtons(container) {
    container.querySelectorAll('.copy-code-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const codeEl = btn.closest('.code-block-wrap')?.querySelector('code');
        if (!codeEl) return;
        try {
          await navigator.clipboard.writeText(codeEl.textContent || '');
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = 'Copy';
          }, 1400);
        } catch {
          btn.textContent = 'Failed';
        }
      });
    });
  }

  const MAX_ATTACHMENTS = 4;
  const MAX_FILE_BYTES = 500 * 1024 * 1024;
  const MAX_TEXT_READ_BYTES = 512 * 1024;
  const MAX_TEXT_CHARS = 24000;
  const MAX_INLINE_BINARY_BYTES = 20 * 1024 * 1024;
  const TEXT_FILE_EXTS =
    /\.(?:txt|md|markdown|csv|tsv|json|xml|yaml|yml|py|js|mjs|cjs|ts|tsx|jsx|html|htm|css|scss|java|c|cpp|h|hpp|cs|go|rs|php|sql|sh|ps1|log|ini|env|r)$/i;

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
      reader.readAsDataURL(file);
    });
  }

  function isLikelyReadableText(text) {
    if (!text) return true;
    const sample = text.slice(0, 1000);
    let nonPrintable = 0;
    for (let i = 0; i < sample.length; i += 1) {
      const code = sample.charCodeAt(i);
      if (code < 9 || (code > 13 && code < 32)) nonPrintable += 1;
    }
    return nonPrintable / sample.length < 0.05;
  }

  function bytesToLatin1(bytes) {
    const parts = [];
    const chunk = 32768;
    for (let i = 0; i < bytes.length; i += chunk) {
      parts.push(String.fromCharCode(...bytes.subarray(i, i + chunk)));
    }
    return parts.join('');
  }

  async function inflatePdfStream(bytes) {
    if (typeof DecompressionStream !== 'function') return null;
    const candidates = [bytes];
    if (bytes.length > 2 && (bytes[bytes.length - 1] === 10 || bytes[bytes.length - 1] === 13)) {
      let trimmedEnd = bytes.length - 1;
      if (trimmedEnd > 0 && bytes[bytes.length - 1] === 10 && bytes[trimmedEnd - 1] === 13) {
        trimmedEnd -= 1;
      }
      candidates.push(bytes.subarray(0, trimmedEnd));
    }
    for (const candidate of candidates) {
      for (const fmt of ['deflate', 'deflate-raw']) {
        try {
          const ds = new DecompressionStream(fmt);
          const ab = await new Response(new Blob([candidate]).stream().pipeThrough(ds)).arrayBuffer();
          return new Uint8Array(ab);
        } catch {
          // Try next format or EOL-trimmed slice
        }
      }
    }
    return null;
  }

  function decodeHexCodeUnits(hex, unitHexLen = 4) {
    let out = '';
    for (let i = 0; i + unitHexLen <= hex.length; i += unitHexLen) {
      const code = parseInt(hex.slice(i, i + unitHexLen), 16);
      if (code === 0xfeff) continue;
      if (code >= 9) out += String.fromCharCode(code);
    }
    return out;
  }

  function parsePdfToUnicodeMap(cmapStr, cidMap) {
    const bfcharBlocks = cmapStr.match(/beginbfchar[\s\S]*?endbfchar/g) || [];
    for (const block of bfcharBlocks) {
      const pairRe = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
      let m;
      while ((m = pairRe.exec(block)) !== null) {
        const key = m[1].toUpperCase();
        const dst = m[2].toUpperCase();
        const decoded = dst.length >= 4 && dst.length % 4 === 0 ? decodeHexCodeUnits(dst, 4) : decodeHexCodeUnits(dst, 2);
        if (decoded) cidMap.set(key, decoded);
      }
    }

    const bfrangeBlocks = cmapStr.match(/beginbfrange[\s\S]*?endbfrange/g) || [];
    for (const block of bfrangeBlocks) {
      const rangeRe = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[([^\]]+)\])/g;
      let m;
      while ((m = rangeRe.exec(block)) !== null) {
        const startHex = m[1].toUpperCase();
        const startNum = parseInt(startHex, 16);
        const endNum = parseInt(m[2], 16);
        const keyLen = startHex.length;
        const count = Math.min(512, endNum - startNum + 1);
        if (count <= 0) continue;

        if (m[3]) {
          const baseCode = parseInt(m[3], 16);
          for (let offset = 0; offset < count; offset += 1) {
            const hexKey = (startNum + offset).toString(16).toUpperCase().padStart(keyLen, '0');
            cidMap.set(hexKey, String.fromCodePoint(baseCode + offset));
          }
        } else if (m[4]) {
          const items = m[4].match(/<([0-9A-Fa-f]+)>/g) || [];
          for (let offset = 0; offset < Math.min(count, items.length); offset += 1) {
            const hexKey = (startNum + offset).toString(16).toUpperCase().padStart(keyLen, '0');
            const dst = items[offset].slice(1, -1).toUpperCase();
            const decoded = dst.length >= 4 && dst.length % 4 === 0 ? decodeHexCodeUnits(dst, 4) : decodeHexCodeUnits(dst, 2);
            if (decoded) cidMap.set(hexKey, decoded);
          }
        }
      }
    }
  }

  function decodePdfHexString(hexRaw, cidMap) {
    const hex = hexRaw.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
    if (!hex) return '';

    if (cidMap && cidMap.size > 0) {
      for (const width of [4, 2]) {
        if (hex.length % width === 0) {
          let hits = 0;
          let mapped = '';
          const total = hex.length / width;
          for (let i = 0; i < hex.length; i += width) {
            const chunk = hex.slice(i, i + width);
            const ch = cidMap.get(chunk);
            if (ch !== undefined) {
              mapped += ch;
              hits += 1;
            }
          }
          if (hits > 0 && hits / total >= 0.4) return mapped;
        }
      }
    }

    if (hex.startsWith('FEFF')) return decodeHexCodeUnits(hex, 4);
    if (hex.length >= 4 && hex.length % 4 === 0) {
      let utf16Ascii = 0;
      for (let i = 0; i < hex.length; i += 4) {
        if (hex.slice(i, i + 2) === '00' && parseInt(hex.slice(i + 2, i + 4), 16) >= 32) {
          utf16Ascii += 1;
        }
      }
      if (utf16Ascii >= (hex.length / 4) * 0.6) {
        return decodeHexCodeUnits(hex, 4);
      }
    }
    return decodeHexCodeUnits(hex, 2);
  }

  function decodePdfTextOperators(streamStr, cidMap) {
    const unescapePdfStr = (s) =>
      s
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t')
        .replace(/\\\(/g, '(')
        .replace(/\\\)/g, ')')
        .replace(/\\\\/g, '\\')
        .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)));

    const out = [];
    const blocks =
      streamStr.match(/BT[\s\S]*?ET/g) ||
      (/(?:\((?:\\.|[^\\()])+\)|<[0-9A-Fa-f\s]+>)\s*Tj|\[[\s\S]*?\]\s*TJ/.test(streamStr) ? [streamStr] : []);

    for (const block of blocks) {
      const lineParts = [];
      const opRe =
        /\[([\s\S]*?)\]\s*TJ|(?:\(((?:\\.|[^\\()])*)\)|<([0-9A-Fa-f\s]+)>)\s*(?:Tj|'|")|\b(?:T\*|Td|TD|Tm)\b/g;
      let m;
      while ((m = opRe.exec(block)) !== null) {
        if (m[1] !== undefined) {
          const innerRe = /\(((?:\\.|[^\\()])*)\)|<([0-9A-Fa-f\s]+)>|(-?\d+(?:\.\d+)?)/g;
          let im;
          while ((im = innerRe.exec(m[1])) !== null) {
            if (im[1] !== undefined) {
              lineParts.push(unescapePdfStr(im[1]));
            } else if (im[2] !== undefined) {
              lineParts.push(decodePdfHexString(im[2], cidMap));
            } else if (im[3] !== undefined && Number(im[3]) < -120) {
              lineParts.push(' ');
            }
          }
        } else if (m[2] !== undefined) {
          lineParts.push(unescapePdfStr(m[2]));
        } else if (m[3] !== undefined) {
          lineParts.push(decodePdfHexString(m[3], cidMap));
        } else {
          lineParts.push(' ');
        }
      }
      const cleaned = lineParts
        .join('')
        .replace(/[^\x20-\x7E\n\r\t\u00A0-\u024F]/g, ' ')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();
      if (cleaned && /[A-Za-z0-9]/.test(cleaned)) {
        out.push(cleaned);
      }
    }
    return out.join('\n');
  }

  let pdfJsLoaderPromise = null;
  let tesseractLoaderPromise = null;

  function loadExternalScript(url, timeoutMs = 9000) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), timeoutMs);
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.onload = () => done(true);
      script.onerror = () => done(false);
      document.head.appendChild(script);
    });
  }

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return Promise.resolve(null);
    }
    if (pdfJsLoaderPromise) return pdfJsLoaderPromise;

    pdfJsLoaderPromise = (async () => {
      const urls = [
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
        'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
      ];
      for (const url of urls) {
        const ok = await loadExternalScript(url, 9000);
        if (ok && window.pdfjsLib) {
          try {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc =
              'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          } catch {
            // Worker option optional when disableWorker is true
          }
          return window.pdfjsLib;
        }
      }
      pdfJsLoaderPromise = null;
      return null;
    })();
    return pdfJsLoaderPromise;
  }

  function loadTesseract() {
    if (window.Tesseract && typeof window.Tesseract.createWorker === 'function') {
      return Promise.resolve(window.Tesseract);
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return Promise.resolve(null);
    }
    if (tesseractLoaderPromise) return tesseractLoaderPromise;

    tesseractLoaderPromise = (async () => {
      const urls = [
        'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
        'https://unpkg.com/tesseract.js@5/dist/tesseract.min.js',
      ];
      for (const url of urls) {
        const ok = await loadExternalScript(url, 10000);
        if (ok && window.Tesseract && typeof window.Tesseract.createWorker === 'function') {
          return window.Tesseract;
        }
      }
      tesseractLoaderPromise = null;
      return null;
    })();
    return tesseractLoaderPromise;
  }

  async function openPdfJsDocument(pdfjs, uint8Bytes) {
    const useWorkerDisabled = window.location.protocol === 'file:';
    const baseOpts = {
      data: uint8Bytes,
      cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
      cMapPacked: true,
      standardFontDataUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/standard_fonts/',
    };
    try {
      return await pdfjs.getDocument({ ...baseOpts, disableWorker: useWorkerDisabled }).promise;
    } catch {
      return await pdfjs.getDocument({ ...baseOpts, disableWorker: true }).promise;
    }
  }

  async function extractPdfWithPdfJs(file) {
    if (file.size > 80 * 1024 * 1024) return '';
    const pdfjs = await loadPdfJs();
    if (!pdfjs) return '';

    try {
      const ab = await file.arrayBuffer();
      const doc = await openPdfJsDocument(pdfjs, new Uint8Array(ab));

      const pagesToRead = Math.min(doc.numPages || 0, 80);
      const parts = [];
      let totalChars = 0;

      for (let p = 1; p <= pagesToRead && totalChars < MAX_TEXT_CHARS; p += 1) {
        const page = await doc.getPage(p);
        const tc = await page.getTextContent();
        let line = '';
        for (const item of tc.items || []) {
          if (!item || typeof item.str !== 'string') continue;
          line += item.str;
          if (item.hasEOL) {
            if (line.trim()) parts.push(line.trim());
            line = '';
          } else if (item.str && !item.str.endsWith(' ')) {
            line += ' ';
          }
        }
        if (line.trim()) parts.push(line.trim());
        totalChars = parts.join('\n').length;
      }

      const combined = parts.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      return (combined.match(/[A-Za-z0-9]/g) || []).length >= 15 ? combined.slice(0, MAX_TEXT_CHARS) : '';
    } catch {
      return '';
    }
  }

  async function createSafeOcrWorker(tesseract, onProgress) {
    const initPromise = tesseract.createWorker('eng', 1, {
      workerBlobURL: true,
      logger: (m) => {
        if (onProgress && m && typeof m.progress === 'number' && m.status) {
          const pct = Math.round(m.progress * 100);
          onProgress(`Loading OCR engine (${pct}%)...`);
        }
      },
    });
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('OCR initialization timed out')), 45000)
    );
    return Promise.race([initPromise, timeoutPromise]);
  }

  function preprocessCanvasForOcr(canvas) {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;
    let darkSum = 0;
    let lightSum = 0;
    let darkCount = 0;
    let lightCount = 0;
    for (let i = 0; i < d.length; i += 16) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (gray < 145) {
        darkSum += gray;
        darkCount += 1;
      } else {
        lightSum += gray;
        lightCount += 1;
      }
    }
    const blackPt = darkCount > 20 ? Math.min(118, darkSum / darkCount + 14) : 55;
    const whitePt = lightCount > 20 ? Math.max(165, lightSum / lightCount - 14) : 212;
    const span = Math.max(40, whitePt - blackPt);

    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      let v = ((gray - blackPt) / span) * 255;
      if (v < 0) v = 0;
      else if (v > 255) v = 255;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function cleanOcrExtractedText(rawText) {
    const lines = String(rawText || '')
      .replace(/---\s*Page\s*\d+\s*---/gi, ' ')
      .split(/\r?\n/)
      .map((l) =>
        l
          .replace(/[|~`]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      )
      .filter((l) => l.length >= 3 && /[A-Za-z0-9]{2,}/.test(l));

    const merged = [];
    for (const line of lines) {
      if (merged.length > 0) {
        const prev = merged[merged.length - 1];
        const prevComplete = /[.!?:;]$/.test(prev);
        const startsNewBullet = /^(?:[-*•]|\d+[.)]|Chapter\b|Unit\b|Definition\b|Theorem\b|Note\b)/i.test(line);
        const looksContinuation =
          !prevComplete &&
          !startsNewBullet &&
          (/^[a-z(\[]/.test(line) || prev.split(' ').length < 7);
        if (looksContinuation) {
          merged[merged.length - 1] = `${prev} ${line}`;
          continue;
        }
      }
      merged.push(line);
    }
    return merged.join('\n').trim();
  }

  async function renderPdfPageImagesOnly(file, maxPages = 4) {
    if (file.size > 48 * 1024 * 1024) return [];
    const pdfjs = await loadPdfJs();
    if (!pdfjs) return [];
    try {
      const ab = await file.arrayBuffer();
      const doc = await openPdfJsDocument(pdfjs, new Uint8Array(ab));
      const count = Math.min(doc.numPages || 0, maxPages);
      const imgs = [];
      for (let p = 1; p <= count; p += 1) {
        const page = await doc.getPage(p);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        canvas.width = Math.min(1600, Math.ceil(viewport.width));
        canvas.height = Math.min(2200, Math.ceil(viewport.height));
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        imgs.push(canvas.toDataURL('image/jpeg', 0.82));
      }
      return imgs;
    } catch {
      return [];
    }
  }

  async function tryRunTesseractOcrOnPdf(file, onProgress) {
    if (file.size > 48 * 1024 * 1024) {
      return { text: '', pageImages: [], blockedByFileOrigin: false };
    }
    const pdfjs = await loadPdfJs();
    if (!pdfjs) {
      return { text: '', pageImages: [], blockedByFileOrigin: window.location.protocol === 'file:' };
    }
    const tesseract = await loadTesseract();
    if (!tesseract) {
      return { text: '', pageImages: [], blockedByFileOrigin: window.location.protocol === 'file:' };
    }

    let worker = null;
    const pageImages = [];
    try {
      const ab = await file.arrayBuffer();
      const doc = await openPdfJsDocument(pdfjs, new Uint8Array(ab));
      const maxOcrPages = Math.min(doc.numPages || 0, 6);
      if (maxOcrPages === 0) return { text: '', pageImages: [], blockedByFileOrigin: false };

      if (onProgress) onProgress(`Starting free OCR engine (up to ${maxOcrPages} pages)...`);
      worker = await createSafeOcrWorker(tesseract, onProgress);

      const pageTexts = [];
      for (let p = 1; p <= maxOcrPages; p += 1) {
        if (onProgress) onProgress(`Scanning page ${p} of ${maxOcrPages} with free OCR...`);
        const page = await doc.getPage(p);
        const viewport = page.getViewport({ scale: 2.6 });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) continue;
        canvas.width = Math.min(2800, Math.ceil(viewport.width));
        canvas.height = Math.min(3600, Math.ceil(viewport.height));
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        if (pageImages.length < 4) {
          pageImages.push(canvas.toDataURL('image/jpeg', 0.8));
        }
        preprocessCanvasForOcr(canvas);

        const res = await worker.recognize(canvas);
        const txt = cleanOcrExtractedText(res?.data?.text || '');
        if (txt) {
          pageTexts.push(txt);
        }
      }

      const joined = pageTexts.join('\n\n').trim();
      return {
        text: (joined.match(/[A-Za-z0-9]/g) || []).length >= 10 ? joined.slice(0, MAX_TEXT_CHARS) : '',
        pageImages,
        blockedByFileOrigin: false,
      };
    } catch {
      return {
        text: '',
        pageImages,
        blockedByFileOrigin: window.location.protocol === 'file:',
      };
    } finally {
      if (worker && typeof worker.terminate === 'function') {
        try {
          await worker.terminate();
        } catch {
          // Ignore worker cleanup failure
        }
      }
    }
  }

  async function renderImageToOcrCanvas(dataUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.naturalWidth > 0 && img.naturalWidth < 1400 ? Math.min(2.5, 1600 / img.naturalWidth) : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(2600, Math.max(1, Math.round((img.naturalWidth || 800) * scale)));
        canvas.height = Math.min(3400, Math.max(1, Math.round((img.naturalHeight || 600) * scale)));
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        preprocessCanvasForOcr(canvas);
        resolve(canvas);
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function tryRunTesseractOcrOnImage(dataUrl) {
    if (!dataUrl || window.location.protocol === 'file:') {
      return { text: '', blockedByFileOrigin: window.location.protocol === 'file:' };
    }
    const tesseract = await loadTesseract();
    if (!tesseract) return { text: '', blockedByFileOrigin: false };

    let worker = null;
    try {
      worker = await createSafeOcrWorker(tesseract);
      const canvas = await renderImageToOcrCanvas(dataUrl);
      const res = await worker.recognize(canvas || dataUrl);
      const txt = cleanOcrExtractedText(res?.data?.text || '');
      return {
        text: (txt.match(/[A-Za-z0-9]/g) || []).length >= 10 ? txt.slice(0, MAX_TEXT_CHARS) : '',
        blockedByFileOrigin: false,
      };
    } catch {
      return { text: '', blockedByFileOrigin: window.location.protocol === 'file:' };
    } finally {
      if (worker && typeof worker.terminate === 'function') {
        try {
          await worker.terminate();
        } catch {
          // Ignore cleanup errors
        }
      }
    }
  }

  async function extractPdfTextLocal(file) {
    try {
      const chunkSize = 12 * 1024 * 1024;
      const maxScanBytes = Math.min(file.size, 48 * 1024 * 1024);
      const cidMap = new Map();
      const textStreams = [];
      const streamMarkerRe = /(?:^|[\r\n\s\]>/])stream(?:\r\n|\n|\r)/g;

      for (let offset = 0; offset < maxScanBytes; offset += chunkSize - 4096) {
        const end = Math.min(file.size, offset + chunkSize);
        const buf = await file.slice(offset, end).arrayBuffer();
        const bytes = new Uint8Array(buf);
        const rawLatin = bytesToLatin1(bytes);
        streamMarkerRe.lastIndex = 0;

        let match;
        while ((match = streamMarkerRe.exec(rawLatin)) !== null) {
          const keywordPos = match.index + match[0].indexOf('stream');
          const headerLookback = rawLatin.slice(Math.max(0, keywordPos - 800), keywordPos);
          const dataStart = match.index + match[0].length;
          const streamEnd = rawLatin.indexOf('endstream', dataStart);
          if (streamEnd === -1) break;
          streamMarkerRe.lastIndex = streamEnd + 9;

          if (/\/Subtype\s*\/Image\b/i.test(headerLookback)) continue;

          let streamBytes = bytes.subarray(dataStart, streamEnd);
          if (streamBytes.length > 3 * 1024 * 1024) continue;

          if (/\/FlateDecode\b/i.test(headerLookback)) {
            const inflated = await inflatePdfStream(streamBytes);
            if (!inflated) continue;
            streamBytes = inflated;
          }

          const decodedStr = bytesToLatin1(streamBytes);
          if (decodedStr.includes('beginbfchar') || decodedStr.includes('beginbfrange')) {
            parsePdfToUnicodeMap(decodedStr, cidMap);
          } else if (
            decodedStr.includes('BT') ||
            /(?:\((?:\\.|[^\\()])+\)|<[0-9A-Fa-f\s]+>)\s*Tj|\[[\s\S]*?\]\s*TJ/.test(decodedStr)
          ) {
            textStreams.push(decodedStr);
          }
        }

        if (end >= file.size) break;
      }

      const chunks = [];
      let totalChars = 0;
      for (const s of textStreams) {
        if (totalChars >= MAX_TEXT_CHARS) break;
        const txt = decodePdfTextOperators(s, cidMap);
        if (txt) {
          chunks.push(txt);
          totalChars += txt.length;
        }
      }

      const combined = chunks.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      if ((combined.match(/[A-Za-z0-9]/g) || []).length < 15) return '';
      return combined.slice(0, MAX_TEXT_CHARS);
    } catch {
      return '';
    }
  }

  async function extractPdfText(file) {
    // Fast local extraction first (handles uncompressed, FlateDecode, hex & ToUnicode CMap offline)
    const localText = await extractPdfTextLocal(file);
    if (localText && localText.length >= 400) return localText;

    // Fallback to PDF.js when online for full multi-page & complex PDFs (ObjStm, Predictor, CID fonts)
    const pdfJsText = await extractPdfWithPdfJs(file);
    if (pdfJsText && pdfJsText.length > (localText ? localText.length : 0)) {
      return pdfJsText;
    }
    return localText || pdfJsText || '';
  }

  let activeFileReadPromise = null;

  async function processSelectedFiles(fileList) {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const prevRead = activeFileReadPromise;
    const run = (async () => {
      if (prevRead) {
        try {
          await prevRead;
        } catch {
          // Ignore errors from previous read batch
        }
      }

      if (el.attachFileBtn) {
        el.attachFileBtn.classList.add('is-uploading');
      }

      const hasPdfIncoming = incoming.some(
        (f) => f && (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''))
      );
      if (hasPdfIncoming && el.composerNote) {
        el.composerNote.textContent = 'Reading PDF pages...';
      }

      let addedCount = 0;
    for (const file of incoming) {
      if (state.pendingAttachments.length >= MAX_ATTACHMENTS) {
        el.composerNote.textContent = `You can attach up to ${MAX_ATTACHMENTS} files per question (max 500 MB each).`;
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        el.composerNote.textContent = `"${file.name}" exceeds the 500 MB limit. Please choose a file up to 500 MB.`;
        continue;
      }

      try {
        const id = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const isImage = file.type.startsWith('image/') || /\.(?:png|jpe?g|webp|gif)$/i.test(file.name);
        const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
        const isText = file.type.startsWith('text/') || TEXT_FILE_EXTS.test(file.name);

        if (isImage || isPdf) {
          const kind = isPdf ? 'pdf' : 'image';
          const mimeType = isPdf ? 'application/pdf' : file.type || 'image/png';
          let dataUrl = '';
          let base64Data = '';
          let tooLargeForInline = false;

          if (file.size <= MAX_INLINE_BINARY_BYTES) {
            dataUrl = await readFileAsDataUrl(file);
            base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
          } else {
            tooLargeForInline = true;
          }

          let textContent = '';
          let lineCount = 0;
          let truncated = false;
          let ocrExtracted = false;
          let ocrBlockedOnFileProtocol = false;
          let pageImages = [];
          if (isPdf) {
            textContent = await extractPdfText(file);
            if (!textContent) {
              if (state.apiSettings.provider !== 'instant' && state.apiSettings.provider !== 'gemini') {
                pageImages = await renderPdfPageImagesOnly(file, 4);
              } else if (state.apiSettings.provider === 'instant') {
                const ocrRes = await tryRunTesseractOcrOnPdf(file, (msg) => {
                  if (el.composerNote) el.composerNote.textContent = msg;
                });
                pageImages = ocrRes.pageImages || [];
                if (ocrRes.text) {
                  textContent = ocrRes.text;
                  ocrExtracted = true;
                } else if (ocrRes.blockedByFileOrigin) {
                  ocrBlockedOnFileProtocol = true;
                }
              }
            }
            if (textContent) {
              lineCount = textContent.split(/\r?\n/).length;
              truncated = textContent.length >= MAX_TEXT_CHARS || file.size > 48 * 1024 * 1024;
            }
          } else if (isImage && dataUrl && state.apiSettings.provider === 'instant') {
            const imgOcr = await tryRunTesseractOcrOnImage(dataUrl);
            if (imgOcr.text) {
              textContent = imgOcr.text;
              lineCount = textContent.split(/\r?\n/).length;
              ocrExtracted = true;
            } else if (imgOcr.blockedByFileOrigin) {
              ocrBlockedOnFileProtocol = true;
            }
          }

          state.pendingAttachments.push({
            id,
            name: file.name,
            kind,
            size: file.size,
            mimeType,
            dataUrl,
            base64Data,
            pageImages,
            tooLargeForInline,
            textContent,
            lineCount,
            truncated,
            ocrExtracted,
            ocrBlockedOnFileProtocol,
          });
          addedCount += 1;
        } else if (isText) {
          const rawText = await file.slice(0, MAX_TEXT_READ_BYTES).text();
          const truncated = file.size > MAX_TEXT_READ_BYTES || rawText.length > MAX_TEXT_CHARS;
          const textContent = rawText.length > MAX_TEXT_CHARS ? rawText.slice(0, MAX_TEXT_CHARS) : rawText;
          const lineCount = rawText ? rawText.split(/\r?\n/).length : 0;
          state.pendingAttachments.push({
            id,
            name: file.name,
            kind: 'text',
            size: file.size,
            textContent,
            lineCount,
            truncated,
          });
          addedCount += 1;
        } else {
          const probeText = await file.slice(0, 65536).text();
          if (isLikelyReadableText(probeText)) {
            const rawText = await file.slice(0, MAX_TEXT_READ_BYTES).text();
            const truncated = file.size > MAX_TEXT_READ_BYTES || rawText.length > MAX_TEXT_CHARS;
            state.pendingAttachments.push({
              id,
              name: file.name,
              kind: 'text',
              size: file.size,
              textContent: rawText.length > MAX_TEXT_CHARS ? rawText.slice(0, MAX_TEXT_CHARS) : rawText,
              lineCount: rawText ? rawText.split(/\r?\n/).length : 0,
              truncated,
            });
          } else {
            state.pendingAttachments.push({
              id,
              name: file.name,
              kind: 'unsupported',
              size: file.size,
            });
          }
          addedCount += 1;
        }
      } catch {
        el.composerNote.textContent = `Could not read "${file.name}". Please try another file.`;
      }
    }

    if (el.attachFileBtn) {
      if (addedCount > 0) {
        const rect = el.attachFileBtn.getBoundingClientRect();
        triggerTouchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
      }
      setTimeout(() => {
        el.attachFileBtn.classList.remove('is-uploading');
      }, 680);
    }

    if (
      el.composerNote &&
      (el.composerNote.textContent === 'Reading PDF pages...' ||
        el.composerNote.textContent.startsWith('Starting free OCR') ||
        el.composerNote.textContent.startsWith('Loading OCR engine') ||
        el.composerNote.textContent.startsWith('Scanning page '))
    ) {
      refreshApiStatusIndicators();
    }

    renderAttachmentBar();
    updateSendReadyState();
    })();

    activeFileReadPromise = run;
    try {
      await run;
    } finally {
      if (activeFileReadPromise === run) {
        activeFileReadPromise = null;
      }
    }
  }

  function renderAttachmentBar() {
    if (typeof refreshQuizFileChip === 'function') refreshQuizFileChip();
    if (el.attachFileBtn) {
      el.attachFileBtn.classList.toggle('has-files', state.pendingAttachments.length > 0);
    }
    if (!el.attachmentBar) return;
    if (state.pendingAttachments.length === 0) {
      el.attachmentBar.classList.add('hidden');
      el.attachmentBar.innerHTML = '';
      return;
    }

    el.attachmentBar.classList.remove('hidden');
    el.attachmentBar.innerHTML = '';

    state.pendingAttachments.forEach((att, idx) => {
      const chip = document.createElement('div');
      chip.className = 'attachment-chip';
      chip.style.animationDelay = `${idx * 65}ms`;

      if (att.kind === 'image' && att.dataUrl) {
        const img = document.createElement('img');
        img.className = 'attachment-thumb';
        img.src = att.dataUrl;
        img.alt = att.name;
        chip.appendChild(img);
      } else {
        const badge = document.createElement('span');
        badge.className = `att-type-badge kind-${att.kind}`;
        badge.textContent =
          att.kind === 'pdf' ? '📑' : att.kind === 'image' ? '🖼️' : att.kind === 'unsupported' ? '⚠️' : '📄';
        chip.appendChild(badge);
      }

      const meta = document.createElement('div');
      meta.className = 'attachment-meta';
      const nameEl = document.createElement('span');
      nameEl.className = 'attachment-name';
      nameEl.textContent = att.name;
      const subEl = document.createElement('span');
      subEl.className = 'attachment-sub';
      subEl.textContent =
        att.kind === 'text'
          ? `${att.lineCount} lines • ${formatBytes(att.size)}`
          : att.kind === 'pdf' && att.textContent
          ? `${att.ocrExtracted ? 'PDF (OCR)' : 'PDF'} • ${att.lineCount} lines extracted • ${formatBytes(att.size)}`
          : att.kind === 'image' && att.textContent
          ? `IMAGE (OCR) • ${att.lineCount} lines extracted • ${formatBytes(att.size)}`
          : att.kind === 'pdf' && att.tooLargeForInline
          ? `PDF (Scanned / >20 MB) • ${formatBytes(att.size)}`
          : att.kind === 'pdf' && att.ocrBlockedOnFileProtocol
          ? `PDF (Scanned • Open via Start-Sri-Study-AI.bat for Free OCR) • ${formatBytes(att.size)}`
          : att.kind === 'pdf'
          ? `PDF (Scanned / Image-only) • ${formatBytes(att.size)}`
          : att.tooLargeForInline
          ? `${att.kind.toUpperCase()} • ${formatBytes(att.size)} (over 20 MB inline limit)`
          : att.kind === 'unsupported'
          ? 'Unsupported format (use .txt, .md, .csv, image, PDF)'
          : formatBytes(att.size);
      meta.appendChild(nameEl);
      meta.appendChild(subEl);
      chip.appendChild(meta);

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'attachment-remove';
      rmBtn.setAttribute('aria-label', `Remove ${att.name}`);
      rmBtn.textContent = '×';
      rmBtn.addEventListener('click', () => {
        state.pendingAttachments = state.pendingAttachments.filter((item) => item.id !== att.id);
        renderAttachmentBar();
        updateSendReadyState();
      });
      chip.appendChild(rmBtn);

      el.attachmentBar.appendChild(chip);
    });
  }

  function updateSendReadyState() {
    const ready = el.promptInput.value.trim().length > 0 || state.pendingAttachments.length > 0;
    el.sendBtn.classList.toggle('ready', ready);
  }

  function formatMessageWithTextAttachments(msg, options = {}) {
    const { skipInlinePdfText = false } = options;
    const baseText = msg.text || '';
    const atts = Array.isArray(msg.attachments) ? msg.attachments : [];
    if (atts.length === 0) return baseText;

    const blocks = [];
    for (const att of atts) {
      const hasInlinePdf = skipInlinePdfText && att.kind === 'pdf' && att.base64Data;
      const hasPageImages = Array.isArray(att.pageImages) && att.pageImages.length > 0;
      const noisyHandwriting = att.ocrExtracted && att.textContent && isHandwrittenOrGarbledOcr(att.textContent);
      if (att.textContent && !hasInlinePdf && !(hasPageImages && noisyHandwriting)) {
        const truncNote = att.truncated ? '\n[...excerpt capped at 24,000 characters]' : '';
        blocks.push(`--- Attached File: ${att.name} ---\n${att.textContent}${truncNote}`);
      } else if (att.kind === 'pdf' || att.kind === 'image') {
        blocks.push(`[Attached ${att.kind.toUpperCase()} file: ${att.name} (${formatBytes(att.size)})]`);
      } else {
        blocks.push(`[Attached unsupported binary file: ${att.name}]`);
      }
    }
    return `${baseText}\n\n${blocks.join('\n\n')}`;
  }

  function appendMessageElement(
    role,
    text,
    animateTyping,
    attachments = [],
    quizData = null,
    imageData = null,
    liveData = null,
    chatRef = null,
    msgRef = null
  ) {
    const row = document.createElement('div');
    row.className = `msg-row ${role === 'user' ? 'user' : 'ai'}`;

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'user' ? (state.currentUser || 'S').charAt(0).toUpperCase() : '✦';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    if (role === 'user') {
      if (Array.isArray(attachments) && attachments.length > 0) {
        const attWrap = document.createElement('div');
        attWrap.className = 'msg-attachments';
        for (const att of attachments) {
          if (att.kind === 'image' && att.dataUrl) {
            const img = document.createElement('img');
            img.className = 'msg-file-thumb';
            img.src = att.dataUrl;
            img.alt = att.name;
            attWrap.appendChild(img);
          } else {
            const pill = document.createElement('span');
            pill.className = 'msg-file-pill';
            pill.textContent = `${att.kind === 'pdf' ? '📑' : att.kind === 'image' ? '🖼️' : '📄'} ${att.name}`;
            attWrap.appendChild(pill);
          }
        }
        bubble.appendChild(attWrap);
      }
      const textNode = document.createElement('div');
      textNode.textContent = text;
      bubble.appendChild(textNode);
    } else if (imageData && imageData.dataUrl) {
      renderGeneratedImageCard(bubble, imageData);
    } else if (quizData && Array.isArray(quizData.questions) && quizData.questions.length > 0) {
      renderInteractiveQuiz(bubble, quizData);
    } else if (!animateTyping) {
      renderFinalAiBubble(bubble, text, liveData, chatRef, msgRef);
    }

    row.appendChild(avatar);
    row.appendChild(bubble);
    el.chatFeed.appendChild(row);
    return { row, bubble };
  }

  function renderInteractiveQuiz(bubble, quizData) {
    const questions = quizData.questions || [];
    const wrap = document.createElement('div');
    wrap.className = 'interactive-quiz-wrap';

    const headerBar = document.createElement('div');
    headerBar.className = 'quiz-header-bar';
    const titleEl = document.createElement('div');
    titleEl.className = 'quiz-header-title';
    titleEl.textContent = `🎯 Practice Quiz: ${quizData.topic} (${quizData.difficulty || 'Medium'})`;
    const scorePill = document.createElement('div');
    scorePill.className = 'quiz-score-pill';
    scorePill.textContent = `Score: 0 / ${questions.length}`;
    headerBar.appendChild(titleEl);
    headerBar.appendChild(scorePill);
    wrap.appendChild(headerBar);

    const footerBar = document.createElement('div');
    footerBar.className = 'quiz-footer-bar';
    const finalBanner = document.createElement('div');
    finalBanner.className = 'quiz-final-banner';
    finalBanner.textContent = `Tap any option above to answer (${questions.length} questions)`;
    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'quiz-retry-btn';
    retryBtn.textContent = '🔄 New Quiz';
    retryBtn.addEventListener('click', () => openQuizModal(quizData.topic));
    footerBar.appendChild(finalBanner);
    footerBar.appendChild(retryBtn);

    let answeredCount = 0;
    let correctCount = 0;
    const letters = ['A', 'B', 'C', 'D'];

    questions.forEach((q, qIdx) => {
      const qCard = document.createElement('div');
      qCard.className = 'quiz-q-card';

      const qPrompt = document.createElement('div');
      qPrompt.className = 'quiz-q-prompt';
      qPrompt.textContent = `${qIdx + 1}. ${q.question}`;
      qCard.appendChild(qPrompt);

      const optList = document.createElement('div');
      optList.className = 'quiz-opt-list';

      const explainEl = document.createElement('div');
      explainEl.className = 'quiz-q-explain hidden';

      const buttons = [];
      (q.options || []).slice(0, 4).forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';

        const letterSpan = document.createElement('span');
        letterSpan.className = 'quiz-opt-letter';
        letterSpan.textContent = letters[optIdx] || String(optIdx + 1);

        const labelSpan = document.createElement('span');
        labelSpan.textContent = optText;

        btn.appendChild(letterSpan);
        btn.appendChild(labelSpan);

        btn.addEventListener('click', (ev) => {
          if (qCard.dataset.answered === '1') return;
          qCard.dataset.answered = '1';
          answeredCount += 1;

          buttons.forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === q.answerIndex) {
              b.classList.add('is-correct');
            }
          });

          const isRight = optIdx === q.answerIndex;
          if (isRight) {
            correctCount += 1;
            triggerTouchBurst(ev.clientX || 200, ev.clientY || 200, 12);
            explainEl.textContent = `✓ Correct! ${q.explanation || ''}`.trim();
            explainEl.classList.remove('hidden', 'is-miss');
          } else {
            btn.classList.add('is-wrong');
            const rightAns = (q.options || [])[q.answerIndex] || '';
            explainEl.textContent = `Correct Answer: ${rightAns}${q.explanation ? ` — ${q.explanation}` : ''}`;
            explainEl.classList.remove('hidden');
            explainEl.classList.add('is-miss');
          }

          scorePill.textContent = `Score: ${correctCount} / ${questions.length}`;
          if (answeredCount === questions.length) {
            const pct = Math.round((correctCount / questions.length) * 100);
            const cheer = pct >= 80 ? '🎉 Excellent!' : pct >= 50 ? '👍 Good effort!' : '💪 Keep practicing!';
            finalBanner.textContent = `${cheer} Final Score: ${correctCount} / ${questions.length} (${pct}%)`;
          } else {
            finalBanner.textContent = `Progress: ${answeredCount} / ${questions.length} answered`;
          }
        });

        buttons.push(btn);
        optList.appendChild(btn);
      });

      qCard.appendChild(optList);
      qCard.appendChild(explainEl);
      wrap.appendChild(qCard);
    });

    wrap.appendChild(footerBar);
    bubble.innerHTML = '';
    bubble.appendChild(wrap);
  }

  // =========================================================
  // Verified Study Image & Diagram Creation Engine (Zero-Error PNG)
  // =========================================================
  function safeRoundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCanvasArrow(ctx, x1, y1, x2, y2, color, width = 3, headLen = 10) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawLabelBadge(ctx, text, cx, cy, bg = '#ffffff', fg = '#0f172a', border = '#2563eb', fontSize = 13) {
    ctx.save();
    ctx.font = `700 ${fontSize}px Inter, Segoe UI, sans-serif`;
    const padX = 12;
    const tw = ctx.measureText(text).width;
    const bw = Math.max(54, tw + padX * 2);
    const bh = fontSize + 13;
    const x = cx - bw / 2;
    const y = cy - bh / 2;
    safeRoundRect(ctx, x, y, bw, bh, 8);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = border;
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  function wrapCanvasLines(ctx, text, maxWidth, font = '500 14px Inter, Segoe UI, sans-serif') {
    ctx.save();
    ctx.font = font;
    const words = String(text || '').trim().split(/\s+/);
    const lines = [];
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    ctx.restore();
    return lines;
  }

  function detectImageCreationRequest(rawPrompt) {
    const trimmed = (rawPrompt || '').trim();
    if (!trimmed) return null;

    const bareTrigger = /^(?:please\s+)?(?:can\s+you\s+)?(?:create|generate|make|draw|sketch|paint|render|illustrate|design)(?:\s+an?)?\s+(?:new\s+|study\s+)?(?:image|picture|photo|diagram|illustration|drawing|chart|poster)[?!.\s]*$/i.test(
      trimmed
    );
    if (bareTrigger) {
      return { isBarePrompt: true, subject: '', style: 'diagram' };
    }

    const explicitMatch =
      trimmed.match(
        /^(?:please\s+|can\s+you\s+)?(?:create|generate|make|draw|sketch|paint|render|illustrate|design|show\s+me)(?:\s+me)?\s+(?:a|an|the)?\s*(?:labeled\s+|clear\s+|accurate\s+|detailed\s+|simple\s+|scientific\s+|clean\s+|neat\s+|study\s+)*?(?:image|picture|photo|diagram|illustration|drawing|sketch|chart|poster|visual|figure|mind\s*map|infographic)\s*(?:of|for|about|showing|depicting|explaining|on)?\s*(.+)$/i
      ) ||
      trimmed.match(
        /^(?:please\s+|can\s+you\s+)?(?:draw|sketch|illustrate|paint)\s+(?:a|an|the)?\s*(.+)$/i
      ) ||
      trimmed.match(
        /^(?:show|give)\s+me\s+(?:a|an|the)?\s*(?:labeled\s+)?(?:image|picture|diagram|illustration|drawing|chart|poster)\s+(?:of|for|about|showing|on)\s+(.+)$/i
      ) ||
      trimmed.match(
        /^(?:labeled\s+)?(.+?)\s+(?:diagram|illustration|drawing|sketch|infographic|chart|poster)[?!.\s]*$/i
      );

    if (!explicitMatch) return null;
    if (/^(?:what|who|why|when|where|how\s+many|define|calculate|solve|quiz)\b/i.test(trimmed)) {
      return null;
    }

    let subject = (explicitMatch[1] || '')
      .replace(/\b(?:please|diagram|illustration|drawing|picture|image|chart|poster|without\s+error|accurately|correctly)\b/gi, ' ')
      .replace(/^(?:of|for|about|showing|on|a|an|the)\s+/i, '')
      .replace(/[?!.]+$/, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!subject) {
      return { isBarePrompt: true, subject: '', style: 'diagram' };
    }

    const style = /\bposter\b/i.test(trimmed)
      ? 'poster'
      : /\b(?:art|paint|artwork|illustration|picture|photo)\b/i.test(trimmed)
        ? 'illustration'
        : 'diagram';

    return { isBarePrompt: false, subject, style };
  }

  function createVerifiedStudyImage(rawSubject, style = 'diagram') {
    const cleanSubject = String(rawSubject || 'Study Concept').trim().slice(0, 90) || 'Study Concept';
    const lower = cleanSubject.toLowerCase();
    const W = 960;
    const H = 560;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return {
        subject: cleanSubject,
        style,
        title: cleanSubject,
        category: 'Study Visual',
        summary: 'Canvas rendering context unavailable in this browser.',
        facts: [],
        width: W,
        height: H,
        dataUrl: '',
      };
    }

    function drawFrameChrome(title, subtitle, categoryTag, darkBody = false, footerFact = '') {
      // Backdrop
      ctx.fillStyle = darkBody ? '#061029' : '#f4f8ff';
      ctx.fillRect(0, 0, W, H);

      // Header Masthead
      const hdrGrad = ctx.createLinearGradient(0, 0, W, 0);
      hdrGrad.addColorStop(0, '#0f2957');
      hdrGrad.addColorStop(0.55, '#1d4ed8');
      hdrGrad.addColorStop(1, '#0284c7');
      ctx.fillStyle = hdrGrad;
      ctx.fillRect(0, 0, W, 68);

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '800 22px "Space Grotesk", Inter, sans-serif';
      ctx.fillText(title, 24, 27);

      ctx.fillStyle = '#dbeafe';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.fillText(subtitle, 24, 50);

      // Verified Category Pill on Header Right
      drawLabelBadge(ctx, `✔ ${categoryTag}`, W - 118, 34, 'rgba(255,255,255,0.16)', '#ffffff', 'rgba(255,255,255,0.45)', 12);

      // Main Bordered Stage
      if (!darkBody) {
        ctx.fillStyle = '#ffffff';
        safeRoundRect(ctx, 18, 80, W - 36, 424, 14);
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Subtle grid dots for clean scientific diagram paper feel
        ctx.fillStyle = '#e2e8f0';
        for (let gx = 40; gx < W - 36; gx += 28) {
          for (let gy = 100; gy < 495; gy += 28) {
            ctx.fillRect(gx, gy, 1.5, 1.5);
          }
        }
      }

      // Bottom Verified Footer Strip
      ctx.fillStyle = darkBody ? '#0b1838' : '#eff6ff';
      ctx.fillRect(0, H - 44, W, 44);
      ctx.strokeStyle = darkBody ? '#1e3a8a' : '#bfdbfe';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, H - 44);
      ctx.lineTo(W, H - 44);
      ctx.stroke();

      ctx.fillStyle = darkBody ? '#93c5fd' : '#1e3a8a';
      ctx.textAlign = 'left';
      ctx.font = '600 12.5px Inter, sans-serif';
      ctx.fillText(footerFact || 'Verified Student Study Diagram • Zero-Mistake Visual Reference', 22, H - 22);

      ctx.fillStyle = darkBody ? '#cbd5e1' : '#475569';
      ctx.textAlign = 'right';
      ctx.font = '700 11.5px Inter, sans-serif';
      ctx.fillText(`Sri Study AI • ${style.toUpperCase()}`, W - 22, H - 22);
    }

    let meta = {
      title: `${cleanSubject} — Study Visual`,
      category: 'Academic Diagram',
      summary: `Verified study illustration for ${cleanSubject}.`,
      facts: [],
    };

    if (/\b(?:solar\s+system|planets?|sun\s+and\s+planets?|eight\s+planets)\b/i.test(lower)) {
      meta = {
        title: 'The Solar System (8 Verified Planets)',
        category: 'Astronomy',
        summary: 'Exact order from the Sun: Mercury, Venus, Earth, Mars (Red Planet), Jupiter (largest), Saturn (rings), Uranus, and Neptune.',
        facts: ['8 planets orbit the Sun', 'Mars is known as the Red Planet', 'Pluto is classified as a Dwarf Planet'],
      };
      drawFrameChrome(
        'The Solar System — 8 Verified Planets',
        'Exact astronomical order from the Sun • Inner Rocky Worlds & Outer Giants',
        'Astronomy',
        true,
        'Verified Order: Mercury → Venus → Earth → Mars (Red Planet) → Jupiter → Saturn → Uranus → Neptune'
      );

      // Stars backdrop
      for (let i = 0; i < 95; i += 1) {
        const sx = (i * 173 + 29) % W;
        const sy = 76 + ((i * 97 + 13) % 430);
        const sr = (i % 3 === 0 ? 1.8 : 1);
        ctx.fillStyle = i % 5 === 0 ? '#fde68a' : 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing Sun on Left
      const sunGrad = ctx.createRadialGradient(35, 290, 20, 35, 290, 155);
      sunGrad.addColorStop(0, '#fef08a');
      sunGrad.addColorStop(0.5, '#f59e0b');
      sunGrad.addColorStop(0.82, 'rgba(234,88,12,0.45)');
      sunGrad.addColorStop(1, 'rgba(234,88,12,0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(35, 290, 155, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(20, 290, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = '800 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SUN', 48, 292);

      // Elliptical Orbit Tracks + 8 Verified Planets
      const planets = [
        { name: 'Mercury', tag: '1st', x: 162, r: 9, c1: '#cbd5e1', c2: '#64748b', yOff: -12 },
        { name: 'Venus', tag: '2nd', x: 242, r: 14, c1: '#fde68a', c2: '#d97706', yOff: 18 },
        { name: 'Earth', tag: '3rd', x: 330, r: 16, c1: '#38bdf8', c2: '#1d4ed8', yOff: -16, hasMoon: true },
        { name: 'Mars', tag: '4th • Red', x: 418, r: 12, c1: '#fb7185', c2: '#b91c1c', yOff: 16 },
        { name: 'Jupiter', tag: '5th • Giant', x: 540, r: 34, c1: '#fed7aa', c2: '#c2410c', yOff: -14, banded: true },
        { name: 'Saturn', tag: '6th • Rings', x: 676, r: 28, c1: '#fef08a', c2: '#b45309', yOff: 14, rings: true },
        { name: 'Uranus', tag: '7th', x: 794, r: 20, c1: '#a5f3fc', c2: '#0891b2', yOff: -16 },
        { name: 'Neptune', tag: '8th', x: 892, r: 19, c1: '#60a5fa', c2: '#1e3a8a', yOff: 14 },
      ];

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1.2;
      planets.forEach((p) => {
        ctx.beginPath();
        ctx.ellipse(20, 290, p.x - 20, (p.x - 20) * 0.42, 0, -Math.PI * 0.28, Math.PI * 0.28);
        ctx.stroke();
      });

      // Asteroid Belt Label between Mars & Jupiter
      ctx.save();
      ctx.setLineDash([3, 6]);
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
      ctx.beginPath();
      ctx.ellipse(20, 290, 464, 195, 0, -0.35, 0.35);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 10.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Asteroid Belt', 480, 126);

      planets.forEach((p) => {
        const py = 290 + p.yOff;
        if (p.rings) {
          ctx.save();
          ctx.translate(p.x, py);
          ctx.rotate(-0.28);
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.52, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.58, p.r * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const pg = ctx.createRadialGradient(p.x - p.r * 0.3, py - p.r * 0.3, p.r * 0.15, p.x, py, p.r);
        pg.addColorStop(0, p.c1);
        pg.addColorStop(1, p.c2);
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.name === 'Earth') {
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(p.x - 4, py - 2, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(p.x + 22, py - 18, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        if (p.banded) {
          ctx.fillStyle = 'rgba(234, 88, 12, 0.55)';
          ctx.fillRect(p.x - p.r * 0.85, py - 7, p.r * 1.7, 5);
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.ellipse(p.x + 8, py + 9, 7, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        const labelY = p.yOff < 0 ? py - p.r - 24 : py + p.r + 24;
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.name, p.x, labelY);
        ctx.fillStyle = p.name === 'Mars' ? '#fda4af' : '#93c5fd';
        ctx.font = '600 10.5px Inter, sans-serif';
        ctx.fillText(p.tag, p.x, labelY + 15);
      });
    } else if (/\b(?:photosynth[a-z]*|chloroplasts?|chlorophyll)\b/i.test(lower)) {
      meta = {
        title: 'Photosynthesis — How Plants Make Food',
        category: 'Biology',
        summary: 'Plants combine Carbon Dioxide (CO₂) and Water (H₂O) using Sunlight inside Chlorophyll to produce Glucose (C₆H₁₂O₆) and release Oxygen (O₂).',
        facts: ['Reactants: 6CO₂ + 6H₂O + Sunlight', 'Products: Glucose (C₆H₁₂O₆) + 6O₂', 'Occurs inside green Chloroplasts'],
      };
      drawFrameChrome(
        'Photosynthesis — Labeled Biological Diagram',
        'Process inside leaf chloroplasts: Converting Light Energy into Chemical Glucose Energy',
        'Biology • Plants',
        false,
        'Verified Equation: 6CO₂ (Air) + 6H₂O (Roots) + Sunlight  →  C₆H₁₂O₆ (Glucose) + 6O₂ (Oxygen)'
      );

      // Equation Pill Top Center
      drawLabelBadge(ctx, '6CO₂  +  6H₂O  +  Sunlight Energy   →   C₆H₁₂O₆ (Glucose)  +  6O₂', 505, 114, '#ecfdf5', '#065f46', '#10b981', 14.5);

      // Bright Sun Top Left
      const sunG = ctx.createRadialGradient(135, 165, 10, 135, 165, 62);
      sunG.addColorStop(0, '#fef08a');
      sunG.addColorStop(0.65, '#f59e0b');
      sunG.addColorStop(1, '#ea580c');
      ctx.fillStyle = sunG;
      ctx.beginPath();
      ctx.arc(135, 165, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = '800 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SUN', 135, 169);

      // Soil Band Bottom
      ctx.fillStyle = '#78350f';
      safeRoundRect(ctx, 290, 428, 360, 58, 10);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.font = '700 12.5px Inter, sans-serif';
      ctx.fillText('Soil: Roots Absorb Water (H₂O) & Minerals', 470, 466);

      // Plant Stem & Roots
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(470, 430);
      ctx.lineTo(470, 260);
      ctx.stroke();

      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 3;
      [[-45, 28], [-15, 36], [22, 34], [52, 26]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(470, 432);
        ctx.quadraticCurveTo(470 + dx * 0.5, 432 + dy * 0.6, 470 + dx, 432 + dy);
        ctx.stroke();
      });

      // Large Central Green Leaf
      ctx.save();
      ctx.translate(470, 285);
      const leafG = ctx.createLinearGradient(-150, -70, 150, 70);
      leafG.addColorStop(0, '#4ade80');
      leafG.addColorStop(0.55, '#16a34a');
      leafG.addColorStop(1, '#15803d');
      ctx.fillStyle = leafG;
      ctx.beginPath();
      ctx.moveTo(-145, 10);
      ctx.quadraticCurveTo(-20, -105, 145, -18);
      ctx.quadraticCurveTo(20, 95, -145, 10);
      ctx.fill();
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Leaf Veins
      ctx.strokeStyle = 'rgba(220, 252, 231, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-132, 8);
      ctx.lineTo(128, -14);
      ctx.stroke();
      ctx.restore();

      // Sunlight Rays Arrow
      drawCanvasArrow(ctx, 185, 195, 345, 245, '#f59e0b', 4, 12);
      drawLabelBadge(ctx, 'Sunlight Energy', 240, 196, '#fef3c7', '#92400e', '#f59e0b', 12.5);

      // CO2 Input Arrow
      drawCanvasArrow(ctx, 165, 315, 315, 300, '#475569', 3.5, 11);
      drawLabelBadge(ctx, 'CO₂ (Carbon Dioxide)', 140, 315, '#f1f5f9', '#1e293b', '#64748b', 12.5);

      // H2O Up Arrow
      drawCanvasArrow(ctx, 438, 422, 438, 336, '#0284c7', 3.5, 11);
      drawLabelBadge(ctx, 'H₂O Water Upward', 355, 385, '#e0f2fe', '#075985', '#0284c7', 12);

      // O2 & Glucose Output Arrows
      drawCanvasArrow(ctx, 622, 260, 742, 210, '#0ea5e9', 4, 12);
      drawLabelBadge(ctx, 'O₂ Oxygen Released', 796, 198, '#e0f2fe', '#0369a1', '#0ea5e9', 13);

      drawCanvasArrow(ctx, 622, 300, 742, 340, '#16a34a', 4, 12);
      drawLabelBadge(ctx, 'Glucose Sugar (C₆H₁₂O₆)', 796, 348, '#dcfce7', '#166534', '#16a34a', 12.5);

      drawLabelBadge(ctx, 'Chlorophyll Inside Leaf', 475, 272, '#ffffff', '#14532d', '#15803d', 12);
    } else if (/\b(?:water\s+cycle|hydrolog[a-z]*|evaporation|condensation|precipitation)\b/i.test(lower)) {
      meta = {
        title: 'The Water Cycle (4 Main Stages)',
        category: 'Earth Science',
        summary: 'Continuous circulation of water on Earth: 1. Evaporation & Transpiration → 2. Condensation → 3. Precipitation → 4. Collection & Runoff.',
        facts: ['1. Evaporation: Liquid turns to vapor', '2. Condensation: Vapor cools into clouds', '3. Precipitation: Rain/snow falls back to Earth'],
      };
      drawFrameChrome(
        'The Water Cycle — Labeled Earth Science Diagram',
        'Continuous Solar-Driven Cycle: Evaporation → Condensation → Precipitation → Collection',
        'Geography / Science',
        false,
        '4 Verified Stages: 1. Evaporation & Transpiration  →  2. Condensation  →  3. Precipitation  →  4. Collection'
      );

      // Sky gradient inside stage
      const skyG = ctx.createLinearGradient(0, 82, 0, 495);
      skyG.addColorStop(0, '#dbeafe');
      skyG.addColorStop(1, '#f8fafc');
      ctx.fillStyle = skyG;
      safeRoundRect(ctx, 22, 84, W - 44, 416, 12);
      ctx.fill();

      // Bright Sun Top Left
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(140, 148, 38, 0, Math.PI * 2);
      ctx.fill();
      drawLabelBadge(ctx, 'Solar Heat', 140, 200, '#fef3c7', '#92400e', '#f59e0b', 11.5);

      // Ocean Left & Mountains Right
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(22, 412);
      ctx.lineTo(490, 412);
      ctx.lineTo(490, 500);
      ctx.lineTo(22, 500);
      ctx.closePath();
      ctx.fill();

      // Mountains & Slope Right
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(470, 500);
      ctx.lineTo(595, 290);
      ctx.lineTo(700, 380);
      ctx.lineTo(815, 210);
      ctx.lineTo(936, 410);
      ctx.lineTo(936, 500);
      ctx.closePath();
      ctx.fill();
      // Snow cap
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(815, 210);
      ctx.lineTo(772, 275);
      ctx.lineTo(855, 268);
      ctx.closePath();
      ctx.fill();

      // Fluffy Clouds Center & Right
      function drawCloud(cx, cy, dark = false) {
        ctx.fillStyle = dark ? '#94a3b8' : '#ffffff';
        [[0, 0, 34], [-36, 10, 24], [38, 10, 26], [14, -14, 24]].forEach(([dx, dy, r]) => {
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      drawCloud(485, 148, false);
      drawCloud(740, 148, true);

      // Raindrops from Right Cloud
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      for (let rx = 685; rx <= 795; rx += 22) {
        for (let ry = 188; ry <= 258; ry += 28) {
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 6, ry + 14);
          ctx.stroke();
        }
      }

      // Stage Arrows & Badges
      drawCanvasArrow(ctx, 210, 400, 355, 200, '#f59e0b', 4, 12);
      drawLabelBadge(ctx, '1. Evaporation (Liquid → Vapor)', 225, 316, '#ffffff', '#0369a1', '#0ea5e9', 12.5);

      drawCanvasArrow(ctx, 560, 148, 655, 148, '#2563eb', 3.5, 11);
      drawLabelBadge(ctx, '2. Condensation (Clouds Form)', 485, 198, '#eff6ff', '#1e3a8a', '#2563eb', 12.5);

      drawLabelBadge(ctx, '3. Precipitation (Rain & Snow)', 745, 294, '#ffffff', '#075985', '#0284c7', 12.5);

      drawCanvasArrow(ctx, 735, 392, 470, 438, '#38bdf8', 4, 12);
      drawLabelBadge(ctx, '4. Collection & Runoff', 560, 456, '#e0f2fe', '#0c4a6e', '#0284c7', 12.5);
    } else if (/\b(?:plant\s+cell)\b/i.test(lower)) {
      meta = {
        title: 'Plant Cell — Labeled Organelle Diagram',
        category: 'Cell Biology',
        summary: 'Eukaryotic plant cell with rigid Cell Wall, Chloroplasts for photosynthesis, large Central Vacuole, Nucleus, and Mitochondria.',
        facts: ['Cell Wall gives rigid hexagonal shape', 'Chloroplasts carry out photosynthesis', 'Large Central Vacuole stores water & nutrients'],
      };
      drawFrameChrome(
        'Plant Cell — Labeled Eukaryotic Structure',
        'Key Organelles Unique to Plants: Cell Wall • Chloroplasts • Large Central Vacuole',
        'Cell Biology',
        false,
        'Plant cells contain a rigid cellulose Cell Wall, Chloroplasts, and one large Central Vacuole.'
      );

      // Hexagonal Plant Cell Wall & Membrane
      ctx.fillStyle = '#15803d';
      safeRoundRect(ctx, 290, 118, 380, 344, 42);
      ctx.fill();
      ctx.fillStyle = '#dcfce7';
      safeRoundRect(ctx, 306, 134, 348, 312, 34);
      ctx.fill();
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Central Vacuole
      ctx.fillStyle = '#bae6fd';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      safeRoundRect(ctx, 415, 185, 200, 180, 46);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0369a1';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Central Vacuole', 515, 275);

      // Nucleus + Nucleolus
      ctx.fillStyle = '#ddd6fe';
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(372, 235, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5b21b6';
      ctx.beginPath();
      ctx.arc(368, 232, 16, 0, Math.PI * 2);
      ctx.fill();

      // Chloroplasts
      [[375, 375], [480, 404], [585, 392]].forEach(([cx, cy]) => {
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 32, 16, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#dcfce7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 16, cy);
        ctx.lineTo(cx + 16, cy);
        ctx.stroke();
      });

      // Mitochondrion
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(570, 162, 28, 14, 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Clean Leader Callouts Left & Right
      function leader(lx, ly, tx, ty, text, border) {
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        drawLabelBadge(ctx, text, lx, ly, '#ffffff', '#0f172a', border, 12);
      }
      leader(148, 142, 294, 152, 'Cell Wall (Cellulose)', '#15803d');
      leader(148, 232, 330, 232, 'Nucleus (DNA Control)', '#7c3aed');
      leader(148, 322, 314, 300, 'Cytoplasm', '#64748b');
      leader(148, 412, 348, 378, 'Chloroplast (Photosynthesis)', '#16a34a');

      leader(812, 155, 595, 162, 'Mitochondrion (ATP Energy)', '#ea580c');
      leader(812, 272, 610, 272, 'Central Vacuole (Water)', '#0284c7');
      leader(812, 392, 650, 392, 'Cell Membrane', '#0f766e');
    } else if (/\b(?:animal\s+cell)\b/i.test(lower)) {
      meta = {
        title: 'Animal Cell — Labeled Organelle Diagram',
        category: 'Cell Biology',
        summary: 'Eukaryotic animal cell enclosed by a flexible plasma membrane, housing Nucleus, Mitochondria, Golgi Apparatus, Endoplasmic Reticulum, and Ribosomes.',
        facts: ['No Cell Wall or Chloroplasts', 'Mitochondria produce ATP energy', 'Nucleus stores genetic DNA'],
      };
      drawFrameChrome(
        'Animal Cell — Labeled Eukaryotic Structure',
        'Flexible Plasma Membrane • Nucleus • Mitochondria • Golgi Apparatus • Ribosomes',
        'Cell Biology',
        false,
        'Animal cells have a flexible Cell Membrane, Mitochondria (powerhouse), and Nucleus (no Cell Wall).'
      );

      // Irregular Rounded Animal Cell Membrane
      const cellG = ctx.createRadialGradient(480, 290, 30, 480, 290, 178);
      cellG.addColorStop(0, '#ffe4e6');
      cellG.addColorStop(1, '#fecdd3');
      ctx.fillStyle = cellG;
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(480, 292, 178, 152, 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Nucleus
      ctx.fillStyle = '#c4b5fd';
      ctx.strokeStyle = '#6d28d9';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(475, 285, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4c1d95';
      ctx.beginPath();
      ctx.arc(475, 285, 19, 0, Math.PI * 2);
      ctx.fill();

      // Mitochondria
      [[380, 225], [568, 355]].forEach(([mx, my]) => {
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.ellipse(mx, my, 30, 15, -0.35, 0, Math.PI * 2);
        ctx.fill();
      });

      // Golgi Stacks
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (let g = 0; g < 3; g += 1) {
        ctx.beginPath();
        ctx.moveTo(540, 210 + g * 12);
        ctx.quadraticCurveTo(575, 220 + g * 12, 600, 206 + g * 12);
        ctx.stroke();
      }

      // Lysosome
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(385, 360, 16, 0, Math.PI * 2);
      ctx.fill();

      function acLeader(lx, ly, tx, ty, text, border) {
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        drawLabelBadge(ctx, text, lx, ly, '#ffffff', '#0f172a', border, 12);
      }
      acLeader(150, 155, 350, 200, 'Plasma Cell Membrane', '#e11d48');
      acLeader(150, 240, 365, 225, 'Mitochondrion (ATP Powerhouse)', '#ea580c');
      acLeader(150, 355, 375, 360, 'Lysosome (Digestion)', '#059669');
      acLeader(810, 160, 520, 268, 'Nucleus & Nucleolus', '#6d28d9');
      acLeader(810, 250, 595, 220, 'Golgi Apparatus (Packaging)', '#0284c7');
      acLeader(810, 355, 595, 355, 'Cytoplasm (Jelly Fluid)', '#64748b');
    } else if (/\b(?:human\s+heart|heart\s+(?:anatomy|diagram|chambers?)|four\s+chambers)\b/i.test(lower)) {
      meta = {
        title: 'Human Heart — 4 Chambers & Blood Flow',
        category: 'Human Anatomy',
        summary: 'Right side (blue) pumps deoxygenated blood to the lungs; Left side (red) pumps oxygenated blood via the Aorta to the entire body.',
        facts: ['4 Chambers: Right & Left Atria, Right & Left Ventricles', 'Pulmonary Artery carries blood to Lungs', 'Aorta carries O₂-rich blood to body'],
      };
      drawFrameChrome(
        'Human Heart — 4 Chambers & Circulation Flow',
        'Blue = Deoxygenated Blood (to Lungs) • Red = Oxygenated Blood (to Body via Aorta)',
        'Human Biology',
        false,
        '4 Verified Chambers: Right Atrium → Right Ventricle → Lungs → Left Atrium → Left Ventricle → Aorta'
      );

      // Large Aorta Arch
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(495, 240);
      ctx.quadraticCurveTo(485, 118, 560, 138);
      ctx.lineTo(595, 185);
      ctx.stroke();

      // Vena Cava Top Left
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(395, 145);
      ctx.lineTo(410, 235);
      ctx.stroke();

      // Right Side (Viewer's Left) — Deoxygenated Blue
      ctx.fillStyle = '#3b82f6';
      safeRoundRect(ctx, 355, 210, 118, 102, 24);
      ctx.fill();
      ctx.fillStyle = '#1d4ed8';
      safeRoundRect(ctx, 365, 316, 110, 138, 28);
      ctx.fill();

      // Left Side (Viewer's Right) — Oxygenated Red
      ctx.fillStyle = '#ef4444';
      safeRoundRect(ctx, 485, 210, 118, 102, 24);
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      safeRoundRect(ctx, 482, 316, 122, 142, 30);
      ctx.fill();

      // Chamber Text
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = '800 13px Inter, sans-serif';
      ctx.fillText('Right Atrium', 414, 260);
      ctx.fillText('Right Ventricle', 420, 386);
      ctx.fillText('Left Atrium', 544, 260);
      ctx.fillText('Left Ventricle', 543, 386);

      // Flow Arrows
      drawCanvasArrow(ctx, 414, 290, 414, 336, '#ffffff', 3, 9);
      drawCanvasArrow(ctx, 544, 290, 544, 336, '#ffffff', 3, 9);

      // Outer Callouts
      drawLabelBadge(ctx, 'Vena Cava (From Body)', 205, 155, '#eff6ff', '#1e40af', '#2563eb', 12);
      drawLabelBadge(ctx, 'Right Side: Deoxygenated → Lungs', 200, 320, '#eff6ff', '#1e40af', '#3b82f6', 12);
      drawLabelBadge(ctx, 'Aorta (To Whole Body)', 770, 150, '#fef2f2', '#991b1b', '#dc2626', 12.5);
      drawLabelBadge(ctx, 'Left Side: Oxygen-Rich Blood', 775, 320, '#fef2f2', '#991b1b', '#ef4444', 12);
    } else if (/\b(?:atoms?|atomic|bohr|protons?|neutrons?|electrons?)\b/i.test(lower)) {
      meta = {
        title: 'Structure of an Atom (Carbon-12 Bohr Model)',
        category: 'Atomic Physics / Chemistry',
        summary: 'Neutral Carbon-12 atom: Central nucleus holds 6 Protons (+1) and 6 Neutrons (0), orbited by 6 Electrons (-1) across 2 shells (2, 4).',
        facts: ['Protons (+): Positive charge in Nucleus', 'Neutrons (0): Neutral mass in Nucleus', 'Electrons (-): Orbit in K & L shells'],
      };
      drawFrameChrome(
        'Structure of an Atom — Carbon-12 Bohr Model',
        '6 Protons (+) + 6 Neutrons (0) in Nucleus  •  6 Orbiting Electrons (−) in K & L Shells',
        'Chemistry / Physics',
        false,
        'Atomic Number = 6 Protons  |  Mass Number = 12  |  Net Charge = 0 (6 Protons + 6 Electrons)'
      );

      const cx = 360;
      const cy = 290;
      // Electron Shells
      [96, 154].forEach((r, idx) => {
        ctx.strokeStyle = idx === 0 ? '#0284c7' : '#2563eb';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Nucleus Cluster (Protons red, Neutrons slate)
      const nucOffsets = [
        [0, 0, true], [-14, -10, false], [14, -10, true],
        [-12, 12, true], [12, 12, false], [0, -20, false],
        [0, 20, true], [-22, 0, true], [22, 0, false],
      ];
      nucOffsets.forEach(([dx, dy, isP]) => {
        ctx.fillStyle = isP ? '#dc2626' : '#64748b';
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isP ? '+' : '0', cx + dx, cy + dy + 0.5);
      });

      // Electrons (2 inner K, 4 outer L)
      const electrons = [
        [cx - 96, cy], [cx + 96, cy],
        [cx, cy - 154], [cx, cy + 154], [cx - 154, cy], [cx + 154, cy],
      ];
      electrons.forEach(([ex, ey]) => {
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.arc(ex, ey, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('−', ex, ey);
      });

      // Right Side Legend Box
      safeRoundRect(ctx, 565, 130, 350, 315, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#1e3a8a';
      ctx.textAlign = 'left';
      ctx.font = '800 16px Inter, sans-serif';
      ctx.fillText('Carbon-12 Verified Key', 590, 165);

      const items = [
        { c: '#dc2626', sym: '+', label: 'Proton (p⁺) — Positive (+1), in Nucleus' },
        { c: '#64748b', sym: '0', label: 'Neutron (n⁰) — Neutral (0), in Nucleus' },
        { c: '#0ea5e9', sym: '−', label: 'Electron (e⁻) — Negative (−1), in Shells' },
      ];
      items.forEach((it, idx) => {
        const y = 212 + idx * 54;
        ctx.fillStyle = it.c;
        ctx.beginPath();
        ctx.arc(606, y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = '800 13px Inter, sans-serif';
        ctx.fillText(it.sym, 606, y + 1);
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'left';
        ctx.font = '600 13px Inter, sans-serif';
        ctx.fillText(it.label, 630, y + 1);
      });

      drawLabelBadge(ctx, 'K Shell: 2 e⁻   •   L Shell: 4 e⁻', 740, 392, '#eff6ff', '#1d4ed8', '#93c5fd', 13);
    } else if (/\b(?:dna|double\s+helix|base\s+pair)\b/i.test(lower)) {
      meta = {
        title: 'DNA Double Helix — Verified Base Pairing',
        category: 'Genetics',
        summary: 'Antiparallel sugar-phosphate backbones linked by complementary base pairs: Adenine (A) pairs with Thymine (T), and Guanine (G) pairs with Cytosine (C).',
        facts: ['Adenine (A) ═ Thymine (T) [2 H-bonds]', 'Guanine (G) ≡ Cytosine (C) [3 H-bonds]', 'Double-stranded sugar-phosphate backbone'],
      };
      drawFrameChrome(
        'DNA Double Helix — Complementary Base Pairing',
        'Verified Watson-Crick Rules: A ═ T (Adenine–Thymine)  and  G ≡ C (Guanine–Cytosine)',
        'Molecular Biology',
        false,
        'Verified Base-Pairing Rule: Purines pair with Pyrimidines → A pairs with T, and G pairs with C.'
      );

      // Horizontal DNA Helix across Left-Center (x = 95..620)
      const pairs = [
        ['A', 'T', '#16a34a', '#ea580c', '2 H-bonds'],
        ['G', 'C', '#7c3aed', '#0284c7', '3 H-bonds'],
        ['T', 'A', '#ea580c', '#16a34a', '2 H-bonds'],
        ['C', 'G', '#0284c7', '#7c3aed', '3 H-bonds'],
        ['A', 'T', '#16a34a', '#ea580c', '2 H-bonds'],
        ['G', 'C', '#7c3aed', '#0284c7', '3 H-bonds'],
      ];

      const startX = 112;
      const stepX = 82;
      const midY = 290;
      const phaseOffset = 0.58;

      // Rungs First
      pairs.forEach(([b1, b2, c1, c2], idx) => {
        const x = startX + idx * stepX;
        const phase = idx * 0.92 + phaseOffset;
        const y1 = midY + Math.sin(phase) * 86;
        const y2 = midY - Math.sin(phase) * 86;
        if (Math.abs(y1 - y2) > 22) {
          ctx.strokeStyle = c1;
          ctx.lineWidth = 12;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x, midY);
          ctx.stroke();

          ctx.strokeStyle = c2;
          ctx.beginPath();
          ctx.moveTo(x, midY);
          ctx.lineTo(x, y2);
          ctx.stroke();

          drawLabelBadge(ctx, `${b1}-${b2}`, x, midY, '#ffffff', '#0f172a', '#cbd5e1', 12);
        }
      });

      // Backbones
      [1, -1].forEach((sign, sIdx) => {
        ctx.strokeStyle = sIdx === 0 ? '#1e3a8a' : '#0ea5e9';
        ctx.lineWidth = 9;
        ctx.beginPath();
        for (let px = 85; px <= 575; px += 4) {
          const ph = ((px - startX) / stepX) * 0.92 + phaseOffset;
          const py = midY + sign * Math.sin(ph) * 86;
          if (px === 85) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      });

      drawLabelBadge(ctx, 'Sugar-Phosphate Backbones', 330, 128, '#eff6ff', '#1e3a8a', '#2563eb', 13);

      // Legend Right
      safeRoundRect(ctx, 610, 130, 310, 315, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 15.5px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Nitrogenous Base Pairs', 632, 165);

      const legend = [
        ['A', '#16a34a', 'Adenine pairs with Thymine (T)'],
        ['T', '#ea580c', 'Thymine (2 hydrogen bonds)'],
        ['G', '#7c3aed', 'Guanine pairs with Cytosine (C)'],
        ['C', '#0284c7', 'Cytosine (3 hydrogen bonds)'],
      ];
      legend.forEach(([ch, col, desc], idx) => {
        const y = 212 + idx * 52;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(648, y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = '800 14px Inter, sans-serif';
        ctx.fillText(ch, 648, y + 1);
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'left';
        ctx.font = '600 13px Inter, sans-serif';
        ctx.fillText(desc, 672, y + 1);
      });
    } else if (/\b(?:pythagor[a-z]*|right\s+triangle|a\^2\s*\+\s*b\^2)\b/i.test(lower)) {
      meta = {
        title: 'Pythagorean Theorem Visual Proof (a² + b² = c²)',
        category: 'Geometry • Mathematics',
        summary: 'In any right triangle with legs a and b and hypotenuse c: a² + b² = c². Verified 3-4-5 example: 3² + 4² = 9 + 16 = 25 = 5².',
        facts: ['c is the longest side (Hypotenuse)', '90° right angle sits opposite c', '3² + 4² = 5² → 9 + 16 = 25'],
      };
      drawFrameChrome(
        'Pythagorean Theorem — Visual Geometric Proof',
        'For any 90° right triangle: a² + b² = c²  (Exact 3–4–5 Triangle Proof)',
        'Geometry',
        false,
        'Formula: a² + b² = c²   |   Verified 3–4–5 Example: 3² + 4² = 9 + 16 = 25 = 5²'
      );

      // Right Triangle vertices: (310, 175), (310, 335), (520, 335) — height 160 (4 units), width 120? Wait 3:4 scale: 120 vertical (3u), 160 horizontal (4u)
      const ax = 290;
      const ay = 205; // top
      const bx = 290;
      const by = 325; // right angle corner (height = 120 -> 3 * 40)
      const cx = 450;
      const cy = 325; // bottom right (width = 160 -> 4 * 40)

      // Square on side a (left of vertical leg 120x120)
      ctx.fillStyle = '#dbeafe';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.fillRect(ax - 120, ay, 120, 120);
      ctx.strokeRect(ax - 120, ay, 120, 120);
      for (let g = 1; g < 3; g += 1) {
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.32)';
        ctx.beginPath();
        ctx.moveTo(ax - 120 + g * 40, ay);
        ctx.lineTo(ax - 120 + g * 40, by);
        ctx.moveTo(ax - 120, ay + g * 40);
        ctx.lineTo(ax, ay + g * 40);
        ctx.stroke();
      }
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 16px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('a² = 3² = 9', ax - 60, ay + 62);

      // Square on side b (below base 160x160? wait Stage ends at y=500 so height=160 fits 325+160=485!)
      ctx.fillStyle = '#dcfce7';
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2;
      ctx.fillRect(bx, by, 160, 160);
      ctx.strokeRect(bx, by, 160, 160);
      for (let g = 1; g < 4; g += 1) {
        ctx.strokeStyle = 'rgba(22, 163, 74, 0.32)';
        ctx.beginPath();
        ctx.moveTo(bx + g * 40, by);
        ctx.lineTo(bx + g * 40, by + 160);
        ctx.moveTo(bx, by + g * 40);
        ctx.lineTo(bx + 160, by + g * 40);
        ctx.stroke();
      }
      ctx.fillStyle = '#14532d';
      ctx.font = '800 16px Inter, sans-serif';
      ctx.fillText('b² = 4² = 16', bx + 80, by + 84);

      // Triangle body
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 90° Right angle marker
      ctx.strokeRect(bx, by - 16, 16, 16);

      ctx.fillStyle = '#92400e';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.fillText('a = 3', ax + 24, (ay + by) / 2);
      ctx.fillText('b = 4', (bx + cx) / 2, by - 10);
      ctx.fillText('c = 5 (Hypotenuse)', (ax + cx) / 2 + 52, (ay + cy) / 2 - 14);

      // Proof Card Right
      safeRoundRect(ctx, 565, 130, 355, 330, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 18px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Verified Sum of Squares', 742, 168);

      drawLabelBadge(ctx, 'a² + b² = c²', 742, 224, '#eff6ff', '#1d4ed8', '#2563eb', 22);
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 16px Inter, sans-serif';
      ctx.fillText('3²  +  4²  =  5²', 742, 286);
      ctx.fillStyle = '#047857';
      ctx.font = '800 17px Inter, sans-serif';
      ctx.fillText('9  +  16  =  25   ✔ Exact!', 742, 326);
      ctx.fillStyle = '#475569';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.fillText('Hypotenuse c = √(9 + 16) = √25 = 5', 742, 382);
    } else if (/\b(?:trigonomet[a-z]*|soh\s*cah\s*toa|sin.*cos|sine|cosine)\b/i.test(lower)) {
      meta = {
        title: 'Trigonometry Ratios & Exact Values',
        category: 'Trigonometry • Math',
        summary: 'Right-triangle SOH-CAH-TOA ratios with exact standard angle values for 0°, 30°, 45°, 60°, and 90°.',
        facts: ['sin θ = Opposite / Hypotenuse', 'cos θ = Adjacent / Hypotenuse', 'tan θ = Opposite / Adjacent'],
      };
      drawFrameChrome(
        'Trigonometry — SOH CAH TOA & Angle Table',
        'Verified Right Triangle Ratios & Exact Standard Angles (0° to 90°)',
        'Trigonometry',
        false,
        'Identity Check: sin²θ + cos²θ = 1   |   tan θ = sin θ / cos θ'
      );

      // Clean Triangle
      ctx.fillStyle = '#eff6ff';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(120, 390);
      ctx.lineTo(395, 390);
      ctx.lineTo(395, 165);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeRect(377, 372, 18, 18);

      ctx.fillStyle = '#1e3a8a';
      ctx.font = '700 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('θ', 165, 376);
      ctx.fillText('Adjacent (Base)', 258, 418);
      ctx.fillText('Opposite', 442, 275);
      ctx.fillText('Hypotenuse', 228, 255);

      // Formula Cards Right
      drawLabelBadge(ctx, 'SOH:  sin θ = Opposite / Hypotenuse', 690, 148, '#dbeafe', '#1e3a8a', '#2563eb', 14);
      drawLabelBadge(ctx, 'CAH:  cos θ = Adjacent / Hypotenuse', 690, 200, '#dcfce7', '#14532d', '#16a34a', 14);
      drawLabelBadge(ctx, 'TOA:  tan θ = Opposite / Adjacent', 690, 252, '#fef3c7', '#78350f', '#d97706', 14);

      // Exact Values Table
      safeRoundRect(ctx, 492, 294, 420, 176, 12);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.stroke();
      const rows = [
        ['Angle θ', '0°', '30°', '45°', '60°', '90°'],
        ['sin θ', '0', '1/2', '√2/2', '√3/2', '1'],
        ['cos θ', '1', '√3/2', '√2/2', '1/2', '0'],
        ['tan θ', '0', '1/√3', '1', '√3', '∞'],
      ];
      rows.forEach((r, rIdx) => {
        const y = 322 + rIdx * 36;
        ctx.fillStyle = rIdx === 0 ? '#1e3a8a' : '#0f172a';
        ctx.font = rIdx === 0 ? '800 13px Inter, sans-serif' : '600 13px Inter, sans-serif';
        r.forEach((cell, cIdx) => {
          ctx.fillText(cell, 535 + cIdx * 66, y);
        });
      });
    } else if (/\b(?:volcano|magma|lava|crater)\b/i.test(lower)) {
      meta = {
        title: 'Volcano Cross Section — Labeled Diagram',
        category: 'Earth Science',
        summary: 'Molten rock below ground is called Magma (stored in the Magma Chamber); once it erupts above Earth’s surface through the Crater, it is called Lava.',
        facts: ['Below surface = Magma', 'Above surface = Lava', 'Erupts through Main Vent & Crater'],
      };
      drawFrameChrome(
        'Volcano Cross Section — Geological Anatomy',
        'Magma Chamber → Main Vent Conduit → Crater Eruption → Ash Cloud & Lava Flow',
        'Geology',
        false,
        'Key Rule: Molten rock inside Earth is Magma; molten rock erupting onto the surface is Lava.'
      );

      // Ash Plume
      [[480, 128, 34], [442, 146, 26], [520, 148, 28]].forEach(([cx, cy, r]) => {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Volcano Cone
      ctx.fillStyle = '#78716c';
      ctx.beginPath();
      ctx.moveTo(220, 445);
      ctx.lineTo(445, 200);
      ctx.lineTo(515, 200);
      ctx.lineTo(740, 445);
      ctx.closePath();
      ctx.fill();

      // Crust Base
      ctx.fillStyle = '#44403c';
      ctx.fillRect(140, 445, 680, 48);

      // Magma Chamber + Central Vent + Lava Flow
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(480, 456, 130, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(464, 200, 32, 248);

      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(512, 202);
      ctx.lineTo(620, 328);
      ctx.lineTo(598, 338);
      ctx.lineTo(495, 205);
      ctx.closePath();
      ctx.fill();

      drawLabelBadge(ctx, 'Ash & Gas Cloud', 220, 132, '#f1f5f9', '#334155', '#64748b', 12.5);
      drawLabelBadge(ctx, 'Crater (Opening)', 220, 210, '#fff7ed', '#9a3412', '#ea580c', 12.5);
      drawLabelBadge(ctx, 'Main Conduit / Vent', 220, 315, '#fef2f2', '#991b1b', '#dc2626', 12.5);
      drawLabelBadge(ctx, 'Lava Flow (Above Ground)', 765, 260, '#fff7ed', '#c2410c', '#f97316', 12.5);
      drawLabelBadge(ctx, 'Stratified Rock Layers', 765, 360, '#f8fafc', '#1e293b', '#78716c', 12.5);
      drawLabelBadge(ctx, 'Magma Chamber (Below Ground)', 480, 462, '#fef08a', '#7c2d12', '#ea580c', 12.5);
    } else if (/\b(?:matrix|matrices)\b/i.test(lower)) {
      meta = {
        title: 'Matrix Multiplication (2×2 Verified Diagram)',
        category: 'Linear Algebra',
        summary: 'Multiply each Row of Matrix A by each Column of Matrix B: (1×5 + 2×7) = 19, giving exact verified output [[19, 22], [43, 50]].',
        facts: ['Multiply Row × Column', 'Order: (m × n) · (n × p) = (m × p)', 'Example: [[1,2],[3,4]] × [[5,6],[7,8]] = [[19,22],[43,50]]'],
      };
      drawFrameChrome(
        'Matrix Multiplication — Color-Coded Row × Column Rule',
        'Inner dimensions must match: (2 × 2) · (2 × 2) = (2 × 2)',
        'Linear Algebra',
        false,
        'Verified Rule: Entry (i, j) = Dot Product of Row i of A and Column j of B.'
      );

      function drawMatrixBox(x, y, rows, title, hiRow = -1, hiCol = -1) {
        ctx.fillStyle = '#475569';
        ctx.font = '700 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(title, x + 70, y - 18);

        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 14, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + 120);
        ctx.lineTo(x + 14, y + 120);
        ctx.moveTo(x + 126, y);
        ctx.lineTo(x + 140, y);
        ctx.lineTo(x + 140, y + 120);
        ctx.lineTo(x + 126, y + 120);
        ctx.stroke();

        rows.forEach((r, ri) => {
          r.forEach((val, ci) => {
            const cx = x + 42 + ci * 56;
            const cy = y + 36 + ri * 48;
            if (ri === hiRow || ci === hiCol) {
              ctx.fillStyle = ri === hiRow ? '#dbeafe' : '#dcfce7';
              safeRoundRect(ctx, cx - 22, cy - 17, 44, 34, 8);
              ctx.fill();
            }
            ctx.fillStyle = '#0f172a';
            ctx.font = '800 22px "Space Grotesk", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(val), cx, cy);
          });
        });
      }

      drawMatrixBox(105, 165, [[1, 2], [3, 4]], 'Matrix A (Row Highlight)', 0, -1);
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 28px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('×', 288, 225);
      drawMatrixBox(330, 165, [[5, 6], [7, 8]], 'Matrix B (Col Highlight)', -1, 0);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillText('=', 515, 225);
      drawMatrixBox(560, 165, [[19, 22], [43, 50]], 'Product Matrix C = A × B', -1, -1);

      drawLabelBadge(ctx, 'C₁₁ = (1 × 5) + (2 × 7) = 5 + 14 = 19', 480, 368, '#f0fdf4', '#065f46', '#10b981', 15);
      ctx.fillStyle = '#334155';
      ctx.font = '600 13.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('C₁₂ = 1·6 + 2·8 = 22   |   C₂₁ = 3·5 + 4·7 = 43   |   C₂₂ = 3·6 + 4·8 = 50', 480, 422);
    } else if (/\b(?:newton|laws?\s+of\s+motion|inertia|action.*reaction)\b/i.test(lower)) {
      meta = {
        title: "Newton's Three Laws of Motion",
        category: 'Classical Physics',
        summary: '1st Law (Inertia): Rest or uniform motion unless net force acts. 2nd Law: F = m × a. 3rd Law: Every action has an equal & opposite reaction.',
        facts: ['1st Law: Inertia resists change in motion', '2nd Law: F = m × a (Unit: Newton)', '3rd Law: Equal & opposite forces'],
      };
      drawFrameChrome(
        "Newton's Three Laws of Motion — Visual Guide",
        'Law 1: Inertia  •  Law 2: F = m × a  •  Law 3: Action–Reaction Pairs',
        'Physics',
        false,
        'SI Unit of Force = Newton (N) = 1 kg·m/s²'
      );

      const panels = [
        { x: 42, title: '1st Law: Inertia', color: '#2563eb', bg: '#eff6ff', desc: 'Stays at rest or constant velocity unless a net external force acts.' },
        { x: 342, title: '2nd Law: F = m × a', color: '#059669', bg: '#ecfdf5', desc: 'Net Force equals mass × acceleration. More mass needs more force.' },
        { x: 642, title: '3rd Law: Action–Reaction', color: '#d97706', bg: '#fffbeb', desc: 'Every action force has an equal and opposite reaction force.' },
      ];

      panels.forEach((p, idx) => {
        safeRoundRect(ctx, p.x, 108, 276, 368, 14);
        ctx.fillStyle = p.bg;
        ctx.fill();
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.font = '800 16px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.title, p.x + 138, 140);

        const cy = 246;
        const cx = p.x + 138;
        if (idx === 0) {
          ctx.fillStyle = '#64748b';
          ctx.fillRect(cx - 75, cy + 26, 150, 12);
          ctx.fillStyle = '#2563eb';
          ctx.beginPath();
          ctx.arc(cx, cy + 2, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 12px Inter, sans-serif';
          ctx.fillText('v = 0', cx, cy + 6);
        } else if (idx === 1) {
          ctx.fillStyle = '#059669';
          safeRoundRect(ctx, cx - 28, cy - 26, 56, 56, 8);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 15px Inter, sans-serif';
          ctx.fillText('m', cx, cy + 4);
          drawCanvasArrow(ctx, cx - 95, cy + 2, cx - 35, cy + 2, '#dc2626', 5, 11);
          drawLabelBadge(ctx, 'Force F', cx - 68, cy - 28, '#ffffff', '#dc2626', '#dc2626', 11);
          drawCanvasArrow(ctx, cx + 38, cy + 2, cx + 98, cy + 2, '#0284c7', 4, 11);
          drawLabelBadge(ctx, 'Accel a', cx + 68, cy - 28, '#ffffff', '#0284c7', '#0284c7', 11);
        } else {
          // Rocket
          ctx.fillStyle = '#1e3a8a';
          safeRoundRect(ctx, cx - 18, cy - 36, 36, 58, 12);
          ctx.fill();
          drawCanvasArrow(ctx, cx, cy - 42, cx, cy - 84, '#059669', 4, 10);
          drawCanvasArrow(ctx, cx, cy + 28, cx, cy + 72, '#ea580c', 4, 10);
          drawLabelBadge(ctx, 'Reaction ↑', cx + 66, cy - 58, '#ecfdf5', '#065f46', '#059669', 11);
          drawLabelBadge(ctx, 'Action ↓', cx + 66, cy + 54, '#fff7ed', '#9a3412', '#ea580c', 11);
        }

        const lines = wrapCanvasLines(ctx, p.desc, 234, '600 13px Inter, sans-serif');
        ctx.fillStyle = '#1e293b';
        ctx.font = '600 13px Inter, sans-serif';
        lines.forEach((line, lIdx) => {
          ctx.fillText(line, cx, 365 + lIdx * 22);
        });
      });
    } else if (/\b(?:ph\s+scale|acids?\s*(?:and|&)?\s*bases?)\b/i.test(lower)) {
      meta = {
        title: 'Chemistry pH Scale (0 to 14 Verified Chart)',
        category: 'Chemistry',
        summary: 'pH < 7 is Acidic (turns blue litmus red), pH = 7 is Neutral (Pure Water), and pH > 7 is Basic/Alkaline (turns red litmus blue).',
        facts: ['0–6: Acidic (Lemon ~2, Vinegar ~3)', '7: Neutral (Pure Water)', '8–14: Basic/Alkaline (Baking Soda ~8.3, Soap ~10)'],
      };
      drawFrameChrome(
        'Chemistry pH Scale (0 – 14) — Acids, Neutral & Bases',
        'Measure of H⁺ ion concentration: Acidic (< 7)  |  Neutral (7)  |  Alkaline / Basic (> 7)',
        'Chemistry',
        false,
        'Litmus Rule: Acids turn Blue litmus Red; Bases turn Red litmus Blue.'
      );

      const colors = [
        '#b91c1c', '#dc2626', '#ea580c', '#f97316', '#f59e0b',
        '#eab308', '#84cc16', '#16a34a', '#10b981', '#14b8a6',
        '#06b6d4', '#0284c7', '#2563eb', '#4f46e5', '#6d28d9',
      ];
      for (let i = 0; i <= 14; i += 1) {
        const x = 68 + i * 55;
        ctx.fillStyle = colors[i];
        safeRoundRect(ctx, x, 210, 50, 96, 8);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 18px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(i), x + 25, 260);
      }

      drawLabelBadge(ctx, '← STRONGLY ACIDIC (0–6)', 240, 155, '#fef2f2', '#b91c1c', '#dc2626', 13);
      drawLabelBadge(ctx, 'NEUTRAL (7)', 478, 155, '#dcfce7', '#065f46', '#16a34a', 13);
      drawLabelBadge(ctx, 'STRONGLY BASIC / ALKALINE (8–14) →', 725, 155, '#eff6ff', '#1e3a8a', '#2563eb', 13);

      drawLabelBadge(ctx, 'Battery Acid (1)', 140, 345, '#ffffff', '#991b1b', '#ef4444', 11.5);
      drawLabelBadge(ctx, 'Lemon (2) / Vinegar (3)', 285, 395, '#ffffff', '#9a3412', '#f97316', 11.5);
      drawLabelBadge(ctx, 'Pure Water (7)', 478, 345, '#dcfce7', '#065f46', '#16a34a', 12);
      drawLabelBadge(ctx, 'Baking Soda (8.3)', 600, 395, '#ffffff', '#0f766e', '#14b8a6', 11.5);
      drawLabelBadge(ctx, 'Soap (10) / Bleach (13)', 780, 345, '#ffffff', '#3730a3', '#4f46e5', 11.5);
    } else if (/\b(?:states?\s+of\s+matter|solid.*liquid.*gas)\b/i.test(lower)) {
      meta = {
        title: 'States of Matter — Solid, Liquid & Gas Particles',
        category: 'Physical Science',
        summary: 'Particles in Solids are tightly packed and vibrate in place; Liquids flow past one another; Gases move freely at high speed to fill any container.',
        facts: ['Solid: Fixed shape & volume', 'Liquid: Fixed volume, takes container shape', 'Gas: Expands to fill container'],
      };
      drawFrameChrome(
        'States of Matter — Particle Arrangement Diagram',
        'Comparison of Particle Packing, Shape, Volume & Kinetic Motion',
        'Science',
        false,
        'Phase Changes: Solid → Liquid (Melting) → Gas (Evaporation) → Condensation → Freezing'
      );

      const states = [
        { x: 54, title: 'SOLID', color: '#1d4ed8', bg: '#eff6ff', desc: 'Tightly packed lattice. Fixed shape & volume.' },
        { x: 354, title: 'LIQUID', color: '#0284c7', bg: '#f0f9ff', desc: 'Particles slide past each other. Fixed volume.' },
        { x: 654, title: 'GAS', color: '#7c3aed', bg: '#f5f3ff', desc: 'Far apart & fast moving. Fills full container.' },
      ];
      states.forEach((st, idx) => {
        safeRoundRect(ctx, st.x, 120, 252, 336, 14);
        ctx.fillStyle = st.bg;
        ctx.fill();
        ctx.strokeStyle = st.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = st.color;
        ctx.font = '800 18px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.title, st.x + 126, 152);

        safeRoundRect(ctx, st.x + 42, 178, 168, 156, 10);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.stroke();

        ctx.fillStyle = st.color;
        if (idx === 0) {
          for (let r = 0; r < 4; r += 1) {
            for (let c = 0; c < 4; c += 1) {
              ctx.beginPath();
              ctx.arc(st.x + 76 + c * 33, 212 + r * 30, 12, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else if (idx === 1) {
          const pts = [[74, 295], [106, 302], [142, 298], [176, 304], [86, 268], [122, 272], [160, 266], [96, 240], [134, 244], [170, 242]];
          pts.forEach(([px, py]) => {
            ctx.beginPath();
            ctx.arc(st.x + px, py, 12, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          const gpts = [[72, 206], [162, 214], [116, 248], [76, 296], [178, 286], [132, 312]];
          gpts.forEach(([px, py]) => {
            ctx.beginPath();
            ctx.arc(st.x + px, py, 10, 0, Math.PI * 2);
            ctx.fill();
          });
        }
        const lines = wrapCanvasLines(ctx, st.desc, 220, '600 13px Inter, sans-serif');
        ctx.fillStyle = '#0f172a';
        ctx.font = '600 13px Inter, sans-serif';
        lines.forEach((ln, li) => ctx.fillText(ln, st.x + 126, 376 + li * 20));
      });
    } else if (/\b(?:earth'?s?\s+layers|layers\s+of\s+(?:the\s+)?earth|crust.*mantle)\b/i.test(lower)) {
      meta = {
        title: 'Layers of the Earth — Cross Section Diagram',
        category: 'Earth Science',
        summary: 'Earth consists of 4 concentric layers from outside in: Thin rocky Crust, thick molten-silicate Mantle, liquid iron Outer Core, and solid iron-nickel Inner Core.',
        facts: ['1. Crust: Solid outermost rocky layer', '2. Mantle: Thickest layer (~2,900 km)', '3. Outer Core: Liquid iron (creates magnetic field)', '4. Inner Core: Solid iron-nickel'],
      };
      drawFrameChrome(
        'Internal Structure of the Earth — 4 Verified Layers',
        'Cross-Section from Surface Crust to Solid Iron–Nickel Inner Core',
        'Geology',
        false,
        'Order Inside Out: Inner Core (Solid Metal) → Outer Core (Liquid Metal) → Mantle → Crust'
      );

      const cx = 330;
      const cy = 290;
      const layers = [
        { r: 175, c: '#2563eb', name: 'Crust & Oceans' },
        { r: 158, c: '#c2410c', name: 'Mantle' },
        { r: 92, c: '#f59e0b', name: 'Outer Core (Liquid)' },
        { r: 44, c: '#fef08a', name: 'Inner Core (Solid)' },
      ];
      layers.forEach((l) => {
        ctx.fillStyle = l.c;
        ctx.beginPath();
        ctx.arc(cx, cy, l.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const callouts = [
        ['1. Crust (Solid Outer Layer • 5–70 km)', 140, '#2563eb', cx + 160, cy - 55],
        ['2. Mantle (Hot Rock Convection • 2,900 km)', 230, '#c2410c', cx + 115, cy - 12],
        ['3. Outer Core (Liquid Iron & Nickel)', 325, '#d97706', cx + 65, cy + 28],
        ['4. Inner Core (Solid Iron • ~5,400 °C)', 420, '#b45309', cx, cy],
      ];
      callouts.forEach(([txt, ly, col, tx, ty]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(545, ly);
        ctx.stroke();
        drawLabelBadge(ctx, txt, 730, ly, '#ffffff', '#0f172a', col, 13);
      });
    } else {
      // Universal Clean Academic Concept Map & Visual Study Card (Zero Gibberish, Zero Clipped Text)
      const displaySubject = cleanSubject
        .split(/\s+/)
        .map((w) => (w.length > 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
        .join(' ');
      const builtInText = matchBuiltInCurriculumReply(cleanSubject, state.currentUser || 'Sri');
      const parsedLines = builtInText
        ? builtInText
            .replace(/^###.*$/gm, '')
            .replace(/\*\*|\*|`|^#{1,4}\s*/gm, '')
            .split('\n')
            .map((l) => l.replace(/^[-•*\d.)\s]+/, '').trim())
            .filter((l) => l.length > 10 && !/^tip\s*:/i.test(l))
        : [];
      const fallbackCards = [
        `Key Definition: Understand the core meaning and main terms of ${displaySubject}.`,
        `Important Facts: Identify the major dates, laws, causes, or rules behind ${displaySubject}.`,
        `Examples & Context: Connect ${displaySubject} to real-world events or exam problems.`,
        `Exam Recall Tip: Summarize ${displaySubject} in 3 bullet points, then practice MCQs.`,
      ];
      const factLines = [0, 1, 2, 3].map((i) => parsedLines[i] || fallbackCards[i]);

      meta = {
        title: `${displaySubject} — Visual Study Concept Poster`,
        category: 'Visual Study Card',
        summary: factLines[0],
        facts: factLines,
      };

      drawFrameChrome(
        `${displaySubject} — Visual Concept Map`,
        'Structured Academic Breakdown for Fast Revision & Active Recall',
        style === 'poster' ? 'Study Poster' : 'Concept Visual',
        false,
        `Study Visual generated accurately for "${displaySubject}" — Click Explain Topic for detailed notes.`
      );

      // Central Concept Medallion
      ctx.fillStyle = '#eff6ff';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(480, 290, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const centerLines = wrapCanvasLines(ctx, cleanSubject, 136, '800 16px "Space Grotesk", Inter, sans-serif').slice(0, 3);
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '800 16px "Space Grotesk", Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      centerLines.forEach((ln, li) => {
        const yOff = (li - (centerLines.length - 1) / 2) * 20;
        ctx.fillText(ln, 480, 290 + yOff);
      });

      // 4 Clean Satellite Concept Cards Connected to Center
      const cards = [
        { x: 46, y: 112, border: '#2563eb', badge: '01 • DEFINITION', sx: 396, sy: 256, ex: 344, ey: 185 },
        { x: 616, y: 112, border: '#059669', badge: '02 • KEY CONCEPT', sx: 564, sy: 256, ex: 616, ey: 185 },
        { x: 46, y: 318, border: '#d97706', badge: '03 • APPLICATION', sx: 396, sy: 324, ex: 344, ey: 390 },
        { x: 616, y: 318, border: '#7c3aed', badge: '04 • EXAM RECALL', sx: 564, sy: 324, ex: 616, ey: 390 },
      ];

      cards.forEach((c, idx) => {
        drawCanvasArrow(ctx, c.sx, c.sy, c.ex, c.ey, c.border, 2.5, 9);
        safeRoundRect(ctx, c.x, c.y, 298, 162, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = c.border;
        ctx.font = '800 11.5px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(c.badge, c.x + 16, c.y + 26);

        const bodyText = factLines[idx] || factLines[0];
        const wrapped = wrapCanvasLines(ctx, bodyText, 266, '500 13px Inter, sans-serif').slice(0, 4);
        ctx.fillStyle = '#1e293b';
        ctx.font = '500 13px Inter, sans-serif';
        wrapped.forEach((ln, li) => {
          ctx.fillText(ln, c.x + 16, c.y + 56 + li * 21);
        });
      });
    }

    return {
      subject: cleanSubject,
      style,
      title: meta.title,
      category: meta.category,
      summary: meta.summary,
      facts: meta.facts,
      width: W,
      height: H,
      dataUrl: canvas.toDataURL('image/png'),
    };
  }

  function renderGeneratedImageCard(bubble, imageData) {
    const card = document.createElement('div');
    card.className = 'generated-image-card';

    const header = document.createElement('div');
    header.className = 'gen-img-header';
    const badge = document.createElement('span');
    badge.className = 'gen-img-badge';
    badge.textContent = `🎨 ${imageData.category || 'Study Visual'} • Verified`;
    const dims = document.createElement('span');
    dims.className = 'gen-img-dims';
    dims.textContent = `${imageData.width || 960}×${imageData.height || 560} PNG`;
    header.appendChild(badge);
    header.appendChild(dims);

    const stage = document.createElement('div');
    stage.className = 'gen-img-stage';
    stage.title = 'Click to view full-resolution preview';
    const img = document.createElement('img');
    img.className = 'gen-img-el';
    img.src = imageData.dataUrl;
    img.alt = imageData.title || imageData.subject || 'Generated study diagram';
    stage.appendChild(img);
    stage.addEventListener('click', () => openImageLightbox(imageData));

    const caption = document.createElement('div');
    caption.className = 'gen-img-caption';
    const capStrong = document.createElement('strong');
    capStrong.textContent = `${imageData.title || imageData.subject}: `;
    caption.appendChild(capStrong);
    caption.appendChild(document.createTextNode(imageData.summary || ''));

    const actions = document.createElement('div');
    actions.className = 'gen-img-actions';

    const slug = (imageData.subject || 'study-diagram')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'study-diagram';

    const dlLink = document.createElement('a');
    dlLink.className = 'gen-img-btn primary';
    dlLink.href = imageData.dataUrl;
    dlLink.download = `sri-${slug}.png`;
    dlLink.textContent = '⬇ Download PNG';

    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'gen-img-btn';
    zoomBtn.textContent = '🔍 Full Screen';
    zoomBtn.addEventListener('click', () => openImageLightbox(imageData));

    const explainBtn = document.createElement('button');
    explainBtn.type = 'button';
    explainBtn.className = 'gen-img-btn';
    explainBtn.textContent = '📖 Explain Topic';
    explainBtn.addEventListener('click', () => {
      handleSendMessage(`Explain ${imageData.subject || 'this topic'} simply`);
    });

    actions.appendChild(dlLink);
    actions.appendChild(zoomBtn);
    actions.appendChild(explainBtn);

    card.appendChild(header);
    card.appendChild(stage);
    card.appendChild(caption);
    card.appendChild(actions);

    bubble.innerHTML = '';
    bubble.appendChild(card);
  }

  function openImageModal(prefillSubject = '') {
    if (!el.imageModal) return;
    if (el.imageError) {
      el.imageError.textContent = '';
      el.imageError.classList.add('hidden');
    }
    if (el.imagePromptInput && prefillSubject) {
      el.imagePromptInput.value = prefillSubject;
    }
    el.imageModal.classList.remove('hidden');
    setTimeout(() => el.imagePromptInput?.focus(), 60);
  }

  function closeImageModal() {
    el.imageModal?.classList.add('hidden');
  }

  function openImageLightbox(imageData) {
    if (!el.imageLightboxModal || !el.lightboxImg || !imageData?.dataUrl) return;
    el.lightboxImg.src = imageData.dataUrl;
    el.lightboxImg.alt = imageData.title || 'Generated study visual';
    if (el.lightboxTitle) {
      el.lightboxTitle.textContent = imageData.title || 'Study Illustration';
    }
    if (el.lightboxDownloadBtn) {
      const slug = (imageData.subject || 'study-diagram')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'study-diagram';
      el.lightboxDownloadBtn.href = imageData.dataUrl;
      el.lightboxDownloadBtn.download = `sri-${slug}.png`;
    }
    el.imageLightboxModal.classList.remove('hidden');
  }

  function closeImageLightbox() {
    el.imageLightboxModal?.classList.add('hidden');
  }

  async function launchCreatedStudyImage(subject, style = 'diagram', userLabel = '') {
    if (state.isSending) return;
    const cleanSubject = String(subject || '').trim();
    if (!cleanSubject) {
      openImageModal();
      return;
    }

    const displayPrompt = userLabel || `Create ${style}: ${cleanSubject}`;
    triggerEnterLaunchAnim();
    state.isSending = true;
    el.sendBtn.disabled = true;
    el.heroEmptyState.classList.add('hidden');
    el.chatFeed.classList.remove('hidden');

    const chats = getUserChats();
    let chat = chats.find((c) => c.id === state.activeChatId);
    let isNewChat = false;
    if (!chat) {
      isNewChat = true;
      chat = {
        id: `chat_${Date.now()}`,
        title: `🎨 ${cleanSubject}`.slice(0, 38),
        messages: [],
        updatedAt: Date.now(),
      };
      chats.unshift(chat);
      state.activeChatId = chat.id;
    }

    chat.messages.push({ role: 'user', text: displayPrompt, attachments: [] });
    chat.updatedAt = Date.now();
    if (isNewChat) renderChatHistory();

    appendMessageElement('user', displayPrompt, false, []);
    scrollFeedToBottom();

    const thinking = appendMessageElement('ai', '', false);
    thinking.row.classList.add('thinking');
    thinking.bubble.innerHTML =
      '<div class="thinking-dots" aria-label="Creating image"><span></span><span></span><span></span></div>';
    scrollFeedToBottom();

    try {
      const startedAt = performance.now();
      const imageData = createVerifiedStudyImage(cleanSubject, style);
      if (!imageData || !imageData.dataUrl) {
        throw new Error('Could not render image canvas cleanly in this browser.');
      }
      thinking.row.classList.remove('thinking');
      renderGeneratedImageCard(thinking.bubble, imageData);

      const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(2);
      el.apiStatusMini.textContent = `🎨 ${elapsedSec}s`;

      chat.messages.push({
        role: 'ai',
        text: `🎨 Created study visual: ${imageData.title}`,
        imageData,
      });
      chat.updatedAt = Date.now();
      saveUserChats(chats);
      if (!isNewChat) renderChatHistory();
    } catch (err) {
      thinking.row.classList.remove('thinking');
      thinking.bubble.innerHTML = renderMarkdownSafe(`**Image Creation Error:** ${err.message}`);
    } finally {
      state.isSending = false;
      el.sendBtn.disabled = false;
      el.promptInput.focus();
      scrollFeedToBottom();
    }
  }

  function renderStreamingText(bubble, text) {
    bubble.innerHTML = `${escapeHtml(text).replace(/\n/g, '<br>')}<span class="stream-cursor" aria-hidden="true"></span>`;
  }

  async function readSseLines(res, onDataLine) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (line.startsWith('data:')) {
          onDataLine(line.slice(5).trim());
        }
      }
    }

    const tail = buffer.trim();
    if (tail.startsWith('data:')) {
      onDataLine(tail.slice(5).trim());
    }
  }

  // =========================================================
  // AI Providers (Streaming Gemini, OpenAI, Ollama, Demo)
  // =========================================================
  async function callGeminiAPI(historyMessages, systemPrompt, onChunk) {
    const { apiKey, model } = state.apiSettings;
    const recent = historyMessages.slice(-8);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`;

    const contents = recent.map((m) => {
      const parts = [{ text: formatMessageWithTextAttachments(m, { skipInlinePdfText: true }) }];
      if (Array.isArray(m.attachments)) {
        for (const att of m.attachments) {
          if ((att.kind === 'image' || att.kind === 'pdf') && att.base64Data) {
            parts.push({
              inlineData: {
                mimeType: att.mimeType || (att.kind === 'pdf' ? 'application/pdf' : 'image/png'),
                data: att.base64Data,
              },
            });
          }
        }
      }
      return {
        role: m.role === 'user' ? 'user' : 'model',
        parts,
      };
    });

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents,
        generationConfig: {
          temperature: 0.65,
          maxOutputTokens: 4096,
        },
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data?.error?.message || `Gemini API error (${res.status})`;
      throw new Error(msg);
    }

    if (!res.body) {
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const answer = parts.map((p) => p.text || '').join('').trim();
      if (!answer) throw new Error('Gemini returned an empty response.');
      return answer;
    }

    let fullText = '';
    await readSseLines(res, (payload) => {
      if (!payload || payload === '[DONE]') return;
      try {
        const parsed = JSON.parse(payload);
        const parts = parsed?.candidates?.[0]?.content?.parts || [];
        const piece = parts.map((p) => p.text || '').join('');
        if (piece) {
          fullText += piece;
          if (onChunk) onChunk(fullText);
        }
      } catch {
        // Ignore partial SSE JSON
      }
    });

    const answer = fullText.trim();
    if (!answer) {
      throw new Error('Gemini returned an empty response. Try rephrasing or switching models.');
    }
    return answer;
  }

  function collectVisionDataUrls(attachments) {
    if (!Array.isArray(attachments)) return [];
    const urls = [];
    for (const att of attachments) {
      if (att.kind === 'image' && att.dataUrl) {
        urls.push(att.dataUrl);
      } else if (att.kind === 'pdf' && Array.isArray(att.pageImages)) {
        urls.push(...att.pageImages);
      }
    }
    return urls.slice(0, 6);
  }

  async function callOpenAICompatibleAPI(endpoint, historyMessages, systemPrompt, onChunk, providerLabel = 'OpenAI') {
    const { apiKey, model } = state.apiSettings;
    const recent = historyMessages.slice(-8);
    const supportsVision =
      providerLabel === 'OpenAI' ||
      providerLabel === 'OpenRouter' ||
      (providerLabel === 'Groq' && /scout|maverick|vision|llama-4|llava/i.test(model));
    const messages = [
      { role: 'system', content: systemPrompt },
      ...recent.map((m) => {
        const textBody = formatMessageWithTextAttachments(m);
        const imageUrls = supportsVision && m.role === 'user' ? collectVisionDataUrls(m.attachments) : [];
        if (imageUrls.length > 0) {
          return {
            role: 'user',
            content: [
              { type: 'text', text: textBody },
              ...imageUrls.map((url) => ({
                type: 'image_url',
                image_url: { url },
              })),
            ],
          };
        }
        return {
          role: m.role === 'user' ? 'user' : 'assistant',
          content: textBody,
        };
      }),
    ];

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        stream: true,
        temperature: 0.65,
        max_tokens: 2048,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data?.error?.message || `${providerLabel} API error (${res.status})`;
      throw new Error(msg);
    }

    if (!res.body) {
      const data = await res.json();
      const answer = data?.choices?.[0]?.message?.content?.trim();
      if (!answer) throw new Error(`${providerLabel} returned an empty response.`);
      return answer;
    }

    let fullText = '';
    await readSseLines(res, (payload) => {
      if (!payload || payload === '[DONE]') return;
      try {
        const parsed = JSON.parse(payload);
        const token = parsed?.choices?.[0]?.delta?.content || '';
        if (token) {
          fullText += token;
          if (onChunk) onChunk(fullText);
        }
      } catch {
        // Ignore partial SSE JSON
      }
    });

    const answer = fullText.trim();
    if (!answer) throw new Error(`${providerLabel} returned an empty response.`);
    return answer;
  }

  function callOpenAIAPI(historyMessages, systemPrompt, onChunk) {
    return callOpenAICompatibleAPI('https://api.openai.com/v1/chat/completions', historyMessages, systemPrompt, onChunk, 'OpenAI');
  }

  function callGroqAPI(historyMessages, systemPrompt, onChunk) {
    return callOpenAICompatibleAPI('https://api.groq.com/openai/v1/chat/completions', historyMessages, systemPrompt, onChunk, 'Groq');
  }

  function callOpenRouterAPI(historyMessages, systemPrompt, onChunk) {
    return callOpenAICompatibleAPI('https://openrouter.ai/api/v1/chat/completions', historyMessages, systemPrompt, onChunk, 'OpenRouter');
  }

  /**
   * Safely tokenize and evaluate a mathematical expression without dynamic code execution.
   */
  function evaluateSafeMathExpr(rawExpr) {
    const cleaned = rawExpr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/[−–—]/g, '-')
      .replace(/(\d+(?:\.\d+)?)\s*%\s*of\s*(-?\d+(?:\.\d+)?)/gi, '(($1/100)*($2))')
      .trim();

    if (!cleaned || cleaned.length > 600) return null;

    const tokens = [];
    let i = 0;
    let hasOpOrFn = false;
    const fns = {
      sqrt: (x) => (x < 0 ? NaN : Math.sqrt(x)),
      abs: Math.abs,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      log: Math.log10,
      ln: Math.log,
      round: Math.round,
      floor: Math.floor,
      ceil: Math.ceil,
    };

    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (/\s/.test(ch)) {
        i += 1;
        continue;
      }
      if (/\d|\./.test(ch)) {
        const match = cleaned.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
        if (!match) return null;
        tokens.push({ type: 'num', val: Number(match[0]) });
        i += match[0].length;
        continue;
      }
      if (/[a-z]/i.test(ch)) {
        const match = cleaned.slice(i).match(/^[a-z]+/i);
        const word = match[0].toLowerCase();
        i += word.length;
        if (word === 'pi') {
          tokens.push({ type: 'num', val: Math.PI });
        } else if (word === 'e') {
          tokens.push({ type: 'num', val: Math.E });
        } else if (Object.prototype.hasOwnProperty.call(fns, word)) {
          hasOpOrFn = true;
          tokens.push({ type: 'fn', name: word });
        } else {
          return null;
        }
        continue;
      }
      if ('+-*/%^()'.includes(ch)) {
        if (ch !== '(' && ch !== ')') hasOpOrFn = true;
        tokens.push({ type: 'op', val: ch });
        i += 1;
        continue;
      }
      return null;
    }

    if (!hasOpOrFn || tokens.length === 0) return null;

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek()?.type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek()?.type === 'op' && (peek().val === '*' || peek().val === '/' || peek().val === '%')) {
        const op = consume().val;
        const right = parseUnary();
        if (op === '*') left *= right;
        else if (op === '/') left = right === 0 ? NaN : left / right;
        else left = right === 0 ? NaN : left % right;
      }
      return left;
    }

    function parseUnary() {
      if (peek()?.type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePower();
    }

    function parsePower() {
      const base = parseFactor();
      if (peek()?.type === 'op' && peek().val === '^') {
        consume();
        return Math.pow(base, parseUnary());
      }
      return base;
    }

    function parseFactor() {
      const tok = peek();
      if (!tok) return NaN;
      if (tok.type === 'num') {
        consume();
        if (
          peek()?.type === 'op' &&
          peek().val === '%' &&
          !['num', 'fn'].includes(tokens[pos + 1]?.type) &&
          tokens[pos + 1]?.val !== '('
        ) {
          consume();
          return tok.val / 100;
        }
        return tok.val;
      }
      if (tok.type === 'fn') {
        consume();
        if (peek()?.type !== 'op' || peek().val !== '(') return NaN;
        consume();
        const arg = parseExpr();
        if (peek()?.type !== 'op' || peek().val !== ')') return NaN;
        consume();
        return fns[tok.name](arg);
      }
      if (tok.type === 'op' && tok.val === '(') {
        consume();
        const inner = parseExpr();
        if (peek()?.type !== 'op' || peek().val !== ')') return NaN;
        consume();
        return inner;
      }
      return NaN;
    }

    const result = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(result)) return null;
    return Number(result.toFixed(10));
  }

  function parseQuadraticSide(rawSide) {
    const compact = rawSide.replace(/\s+/g, '').replace(/[−–—]/g, '-').replace(/\*x/gi, 'x');
    if (
      !/^[+-]?(?:\d+(?:\.\d+)?x(?:\^[12])?|x(?:\^[12])?|\d+(?:\.\d+)?|\.\d+)(?:[+-](?:\d+(?:\.\d+)?x(?:\^[12])?|x(?:\^[12])?|\d+(?:\.\d+)?|\.\d+))*$/i.test(
        compact
      )
    ) {
      return null;
    }

    let a = 0;
    let b = 0;
    let c = 0;
    const terms = compact.match(/[+-]?(?:\d+(?:\.\d+)?x\^[12]|x\^[12]|\d+(?:\.\d+)?x|x|\d+(?:\.\d+)?|\.\d+)/gi) || [];

    for (const term of terms) {
      const low = term.toLowerCase();
      if (low.endsWith('x^2')) {
        const coeff = low.slice(0, -3);
        a += coeff === '' || coeff === '+' ? 1 : coeff === '-' ? -1 : Number(coeff);
      } else if (low.endsWith('x^1') || low.endsWith('x')) {
        const coeff = low.endsWith('x^1') ? low.slice(0, -3) : low.slice(0, -1);
        b += coeff === '' || coeff === '+' ? 1 : coeff === '-' ? -1 : Number(coeff);
      } else {
        c += Number(low);
      }
    }
    return { a, b, c };
  }

  function formatCleanNum(n) {
    return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(6)));
  }

  function solveMathCandidate(candidate) {
    if (!candidate) return null;

    if (candidate.includes('=') && /x/i.test(candidate)) {
      const parts = candidate.split('=');
      if (parts.length === 2) {
        const lhs = parseQuadraticSide(parts[0]);
        const rhs = parseQuadraticSide(parts[1]);
        if (lhs && rhs) {
          const A = lhs.a - rhs.a;
          const B = lhs.b - rhs.b;
          const C = lhs.c - rhs.c;

          if (Math.abs(A) < 1e-12) {
            if (Math.abs(B) < 1e-12) {
              return Math.abs(C) < 1e-12
                ? `### ⚡ Instant Equation Solver\n\n\`${candidate}\` is true for **all real values of x** (infinitely many solutions).`
                : `### ⚡ Instant Equation Solver\n\n\`${candidate}\` has **no solution**.`;
            }
            const x = -C / B;
            return `### ⚡ Instant Equation Solver\n\n- **Equation:** \`${candidate}\`\n- **Standard form:** \`${formatCleanNum(B)}x ${C >= 0 ? '+' : '-'} ${formatCleanNum(Math.abs(C))} = 0\`\n- **Solution:** **\`x = ${formatCleanNum(x)}\`**`;
          }

          const D = B * B - 4 * A * C;
          if (D > 1e-12) {
            const x1 = (-B + Math.sqrt(D)) / (2 * A);
            const x2 = (-B - Math.sqrt(D)) / (2 * A);
            return `### ⚡ Instant Quadratic Solver\n\n- **Equation:** \`${candidate}\`\n- **Standard form:** \`${formatCleanNum(A)}x² ${B >= 0 ? '+' : '-'} ${formatCleanNum(Math.abs(B))}x ${C >= 0 ? '+' : '-'} ${formatCleanNum(Math.abs(C))} = 0\`\n- **Discriminant:** \`D = ${formatCleanNum(D)}\`\n- **Roots:** **\`x₁ = ${formatCleanNum(x1)}\`** and **\`x₂ = ${formatCleanNum(x2)}\`**`;
          }
          if (Math.abs(D) <= 1e-12) {
            const x = -B / (2 * A);
            return `### ⚡ Instant Quadratic Solver\n\n- **Equation:** \`${candidate}\`\n- **Discriminant:** \`D = 0\`\n- **Repeated Root:** **\`x = ${formatCleanNum(x)}\`**`;
          }
          const real = formatCleanNum(-B / (2 * A));
          const imag = formatCleanNum(Math.sqrt(-D) / (2 * A));
          return `### ⚡ Instant Quadratic Solver\n\n- **Equation:** \`${candidate}\`\n- **Discriminant:** \`D = ${formatCleanNum(D)} < 0\`\n- **Complex Roots:** **\`x = ${real} ± ${imag}i\`**`;
        }
      }
    }

    const numericVal = evaluateSafeMathExpr(candidate);
    if (numericVal !== null) {
      const trigNote = /\b(?:sin|cos|tan)\s*\(/i.test(candidate) ? '\n\n*(Note: trigonometric functions use radians.)*' : '';
      return `### ⚡ Instant Math Answer\n\n\`${candidate}\` = **\`${numericVal}\`**${trigNote}`;
    }
    return null;
  }

  function trySolveMathOrAlgebra(rawPrompt) {
    const cleanStrip = (str) =>
      str
        .trim()
        .replace(
          /^(?:hey\s+ai,?\s*|please\s+|can\s+you\s+|could\s+you\s+|what(?:'s|\s+is)\s+|calculate\s+|compute\s+|evaluate\s+|solve\s+|find\s+(?:x\s+(?:for|in|if)\s+|the\s+value\s+of\s+)?)/i,
          ''
        )
        .replace(/[?=.\s]+$/, '')
        .trim();

    const direct = solveMathCandidate(cleanStrip(rawPrompt));
    if (direct) return direct;

    // Handle big questions embedding an equation or calculation after ":" or inline
    if (rawPrompt.includes(':')) {
      const afterColon = cleanStrip(rawPrompt.slice(rawPrompt.lastIndexOf(':') + 1));
      const colonRes = solveMathCandidate(afterColon);
      if (colonRes) return colonRes;
    }

    const embeddedEq = rawPrompt.match(/[+-]?(?:\d+(?:\.\d+)?\s*\*?\s*)?x(?:\^[12])?[^=.,?!\n;]*=[^.,?!\n;]+/i);
    if (embeddedEq) {
      const eqRes = solveMathCandidate(embeddedEq[0].trim());
      if (eqRes) return eqRes;
    }

    const embeddedExpr = rawPrompt.match(/(?:\d+(?:\.\d+)?\s*%\s*of\s*-?\d+(?:\.\d+)?|\([\d\s+\-*/%^.]+\)(?:\s*[+\-*/%^]\s*[\d().]+)+)/i);
    if (embeddedExpr) {
      const exprRes = solveMathCandidate(embeddedExpr[0].trim());
      if (exprRes) return exprRes;
    }

    return null;
  }

  const UNIT_CONVERSION_TABLE = {
    // Length (base: meter)
    mm: { group: 'len', factor: 0.001, label: 'mm' },
    millimeter: { group: 'len', factor: 0.001, label: 'mm' },
    millimeters: { group: 'len', factor: 0.001, label: 'mm' },
    cm: { group: 'len', factor: 0.01, label: 'cm' },
    centimeter: { group: 'len', factor: 0.01, label: 'cm' },
    centimeters: { group: 'len', factor: 0.01, label: 'cm' },
    m: { group: 'len', factor: 1, label: 'm' },
    meter: { group: 'len', factor: 1, label: 'm' },
    meters: { group: 'len', factor: 1, label: 'm' },
    km: { group: 'len', factor: 1000, label: 'km' },
    kilometer: { group: 'len', factor: 1000, label: 'km' },
    kilometers: { group: 'len', factor: 1000, label: 'km' },
    inch: { group: 'len', factor: 0.0254, label: 'in' },
    inches: { group: 'len', factor: 0.0254, label: 'in' },
    in: { group: 'len', factor: 0.0254, label: 'in' },
    ft: { group: 'len', factor: 0.3048, label: 'ft' },
    foot: { group: 'len', factor: 0.3048, label: 'ft' },
    feet: { group: 'len', factor: 0.3048, label: 'ft' },
    mile: { group: 'len', factor: 1609.344, label: 'miles' },
    miles: { group: 'len', factor: 1609.344, label: 'miles' },
    mi: { group: 'len', factor: 1609.344, label: 'miles' },
    // Mass (base: gram)
    mg: { group: 'mass', factor: 0.001, label: 'mg' },
    g: { group: 'mass', factor: 1, label: 'g' },
    gram: { group: 'mass', factor: 1, label: 'g' },
    grams: { group: 'mass', factor: 1, label: 'g' },
    kg: { group: 'mass', factor: 1000, label: 'kg' },
    kilogram: { group: 'mass', factor: 1000, label: 'kg' },
    kilograms: { group: 'mass', factor: 1000, label: 'kg' },
    lb: { group: 'mass', factor: 453.59237, label: 'lbs' },
    lbs: { group: 'mass', factor: 453.59237, label: 'lbs' },
    pound: { group: 'mass', factor: 453.59237, label: 'lbs' },
    pounds: { group: 'mass', factor: 453.59237, label: 'lbs' },
    oz: { group: 'mass', factor: 28.349523125, label: 'oz' },
    // Time (base: second)
    s: { group: 'time', factor: 1, label: 's' },
    sec: { group: 'time', factor: 1, label: 'sec' },
    second: { group: 'time', factor: 1, label: 'sec' },
    seconds: { group: 'time', factor: 1, label: 'sec' },
    min: { group: 'time', factor: 60, label: 'min' },
    minute: { group: 'time', factor: 60, label: 'min' },
    minutes: { group: 'time', factor: 60, label: 'min' },
    hr: { group: 'time', factor: 3600, label: 'hr' },
    hour: { group: 'time', factor: 3600, label: 'hr' },
    hours: { group: 'time', factor: 3600, label: 'hours' },
    day: { group: 'time', factor: 86400, label: 'day' },
    days: { group: 'time', factor: 86400, label: 'days' },
    // Speed (base: m/s)
    'm/s': { group: 'speed', factor: 1, label: 'm/s' },
    'km/h': { group: 'speed', factor: 1 / 3.6, label: 'km/h' },
    kmph: { group: 'speed', factor: 1 / 3.6, label: 'km/h' },
    mph: { group: 'speed', factor: 0.44704, label: 'mph' },
    // Data (base: KB binary)
    kb: { group: 'data', factor: 1, label: 'KB' },
    mb: { group: 'data', factor: 1024, label: 'MB' },
    gb: { group: 'data', factor: 1024 * 1024, label: 'GB' },
    tb: { group: 'data', factor: 1024 * 1024 * 1024, label: 'TB' },
  };

  function trySolveUnitOrFormula(rawPrompt) {
    const convMatch = rawPrompt.match(
      /(-?\d+(?:\.\d+)?)\s*([a-z/°]+)\s+(?:to|in|into)\s+([a-z/°]+)\b/i
    );
    if (convMatch) {
      const val = Number(convMatch[1]);
      const fromRaw = convMatch[2].replace(/^°/, '').toLowerCase();
      const toRaw = convMatch[3].replace(/^°/, '').toLowerCase();
      const normTemp = (u) =>
        ['c', 'celsius', 'centigrade'].includes(u)
          ? 'c'
          : ['f', 'fahrenheit'].includes(u)
          ? 'f'
          : ['k', 'kelvin'].includes(u)
          ? 'k'
          : '';
      const tFrom = normTemp(fromRaw);
      const tTo = normTemp(toRaw);

      if (tFrom && tTo && tFrom !== tTo) {
        const cVal = tFrom === 'c' ? val : tFrom === 'f' ? ((val - 32) * 5) / 9 : val - 273.15;
        const out = tTo === 'c' ? cVal : tTo === 'f' ? (cVal * 9) / 5 + 32 : cVal + 273.15;
        return `### ⚡ Instant Unit Conversion\n\n\`${val} °${tFrom.toUpperCase()}\` = **\`${formatCleanNum(out)} °${tTo.toUpperCase()}\`**`;
      }

      const uFrom = UNIT_CONVERSION_TABLE[fromRaw];
      const uTo = UNIT_CONVERSION_TABLE[toRaw];
      if (uFrom && uTo && uFrom.group === uTo.group) {
        const converted = (val * uFrom.factor) / uTo.factor;
        return `### ⚡ Instant Unit Conversion\n\n\`${val} ${uFrom.label}\` = **\`${formatCleanNum(converted)} ${uTo.label}\`**`;
      }
    }

    const low = rawPrompt.toLowerCase();
    const extractParam = (namesRegex) => {
      const m = low.match(new RegExp(`\\b(?:${namesRegex})\\b\\s*(?:=|of|is|:)?\\s*(-?\\d+(?:\\.\\d+)?)`, 'i'));
      return m ? Number(m[1]) : null;
    };

    if (/\bcircle\b/.test(low)) {
      const r = extractParam('radius|rad|r');
      if (r !== null && r >= 0) {
        if (/\bcircumference|perimeter\b/.test(low)) {
          return `### ⚡ Circle Circumference\n\n- **Formula:** \`C = 2 × π × r\`\n- **Calculation:** \`2 × π × ${r}\` = **\`${formatCleanNum(2 * Math.PI * r)}\`**`;
        }
        return `### ⚡ Circle Area\n\n- **Formula:** \`A = π × r²\`\n- **Calculation:** \`π × ${r}²\` = **\`${formatCleanNum(Math.PI * r * r)}\`**`;
      }
    }

    if (/\brectangle\b/.test(low)) {
      const l = extractParam('length|len|l');
      const w = extractParam('width|breadth|w|b');
      if (l !== null && w !== null) {
        if (/\bperimeter\b/.test(low)) {
          return `### ⚡ Rectangle Perimeter\n\n- **Formula:** \`P = 2 × (l + w)\`\n- **Answer:** **\`${formatCleanNum(2 * (l + w))}\`**`;
        }
        return `### ⚡ Rectangle Area\n\n- **Formula:** \`A = l × w\`\n- **Answer:** **\`${formatCleanNum(l * w)}\`**`;
      }
    }

    if (/\btriangle\b/.test(low) && /\barea\b/.test(low)) {
      const b = extractParam('base|b');
      const h = extractParam('height|h');
      if (b !== null && h !== null) {
        return `### ⚡ Triangle Area\n\n- **Formula:** \`A = ½ × base × height\`\n- **Answer:** **\`${formatCleanNum(0.5 * b * h)}\`**`;
      }
    }

    if (/\bpythagor/i.test(low)) {
      const a = extractParam('a');
      const b = extractParam('b');
      if (a !== null && b !== null) {
        const c = Math.sqrt(a * a + b * b);
        return `### ⚡ Pythagoras Theorem\n\n- **Formula:** \`c = √(a² + b²)\`\n- **Calculation:** \`√(${a}² + ${b}²)\` = **\`c = ${formatCleanNum(c)}\`**`;
      }
    }

    if (/\bsimple\s+interest\b/.test(low)) {
      const p = extractParam('principal|p');
      const r = extractParam('rate|r');
      const t = extractParam('time|years|t');
      if (p !== null && r !== null && t !== null) {
        const si = (p * r * t) / 100;
        return `### ⚡ Simple Interest\n\n- **Formula:** \`SI = (P × R × T) / 100\`\n- **Simple Interest:** **\`${formatCleanNum(si)}\`**\n- **Total Amount:** **\`${formatCleanNum(p + si)}\`**`;
      }
    }

    if (/\bohm|voltage\b/.test(low)) {
      const cur = extractParam('current|i');
      const res = extractParam('resistance|res|r');
      if (cur !== null && res !== null) {
        return `### ⚡ Ohm's Law (\`V = I × R\`)\n\n- **Voltage:** \`${cur} A × ${res} Ω\` = **\`${formatCleanNum(cur * res)} V\`**`;
      }
    }

    if (/\bspeed\b/.test(low)) {
      const d = extractParam('distance|dist|d');
      const t = extractParam('time|t');
      if (d !== null && t !== null && t !== 0) {
        return `### ⚡ Speed Calculation\n\n- **Formula:** \`Speed = Distance / Time\`\n- **Answer:** \`${d} / ${t}\` = **\`${formatCleanNum(d / t)}\`**`;
      }
    }

    return null;
  }

  function cleanStudyQuery(rawPrompt) {
    let q = rawPrompt.trim().replace(/[?!.]+$/, '').trim();
    const knownAsMatch = q.match(
      /^(?:which|what|who|whom)\s+(?:[a-z]+\s+){0,4}(?:is|are|was|were)\s+(?:commonly\s+|often\s+|famously\s+|usually\s+|also\s+)?(?:known\s+as|called|named|nicknamed)\s+(?:the\s+|a\s+|an\s+)?(.+)$/i
    );
    if (knownAsMatch && knownAsMatch[1]) {
      q = knownAsMatch[1].trim();
    }
    const prefixRe =
      /^(?:hey\s+ai,?\s*|please\s+|can\s+you\s+|could\s+you\s+|tell\s+me\s+(?:about\s+)?|in\s+which\s+year\s+(?:did|was|were)\s+(?:the\s+)?|which\s+year\s+(?:did|was|were)\s+(?:the\s+)?|what\s+(?:is|are|was|were)\s+(?:a\s+|an\s+|the\s+)?|which\s+(?:one\s+)?(?:is|are|was|were)\s+(?:a\s+|an\s+|the\s+)?|who\s+(?:is|was|are|were)\s+(?:commonly\s+|often\s+|known\s+as\s+|called\s+)?(?:the\s+)?|who\s+(?:invented|discovered|wrote|founded|created)\s+(?:the\s+)?|where\s+(?:is|are|was|were)\s+(?:the\s+)?|when\s+(?:did|was|were)\s+(?:the\s+)?|name\s+(?:the\s+|a\s+|an\s+)?|explain\s+(?:about\s+|to\s+me\s+)?|define\s+|give\s+me\s+(?:a\s+)?(?:short\s+)?(?:summary|notes|overview|explanation)\s+(?:of|on|about)\s+|summarize\s+|how\s+does\s+)/i;
    for (let i = 0; i < 3; i += 1) {
      const next = q.replace(prefixRe, '').trim();
      if (next === q) break;
      q = next;
    }
    q = q
      .replace(/\s+(?:in\s+simple\s+words|simply|briefly|for\s+students|please|mean|meaning|definition|work|located|situated|found|built|celebrated)$/i, '')
      .trim();
    return q || rawPrompt.trim();
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 1500) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new Error('Offline');
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // =========================================================
  // Live Data & Real-Time Trend Analysis Engine
  // =========================================================
  const TROY_OZ_TO_GRAMS = 31.1034768;

  const LIVE_CURRENCY_META = {
    INR: { symbol: '₹', locale: 'en-IN', name: 'Indian Rupee' },
    USD: { symbol: '$', locale: 'en-US', name: 'US Dollar' },
    EUR: { symbol: '€', locale: 'en-US', name: 'Euro' },
    GBP: { symbol: '£', locale: 'en-US', name: 'British Pound' },
    AED: { symbol: 'AED ', locale: 'en-US', name: 'UAE Dirham' },
    SAR: { symbol: 'SAR ', locale: 'en-US', name: 'Saudi Riyal' },
    SGD: { symbol: 'S$', locale: 'en-US', name: 'Singapore Dollar' },
    MYR: { symbol: 'RM', locale: 'en-US', name: 'Malaysian Ringgit' },
    JPY: { symbol: '¥', locale: 'en-US', name: 'Japanese Yen' },
    CNY: { symbol: '¥', locale: 'en-US', name: 'Chinese Yuan' },
    AUD: { symbol: 'A$', locale: 'en-US', name: 'Australian Dollar' },
    CAD: { symbol: 'C$', locale: 'en-US', name: 'Canadian Dollar' },
    CHF: { symbol: 'CHF ', locale: 'en-US', name: 'Swiss Franc' },
    BDT: { symbol: '৳', locale: 'en-US', name: 'Bangladeshi Taka' },
    PKR: { symbol: '₨', locale: 'en-US', name: 'Pakistani Rupee' },
    LKR: { symbol: 'Rs ', locale: 'en-US', name: 'Sri Lankan Rupee' },
    QAR: { symbol: 'QAR ', locale: 'en-US', name: 'Qatari Riyal' },
    KWD: { symbol: 'KWD ', locale: 'en-US', name: 'Kuwaiti Dinar' },
    OMR: { symbol: 'OMR ', locale: 'en-US', name: 'Omani Rial' },
    THB: { symbol: '฿', locale: 'en-US', name: 'Thai Baht' },
    KRW: { symbol: '₩', locale: 'en-US', name: 'South Korean Won' },
    NZD: { symbol: 'NZ$', locale: 'en-US', name: 'New Zealand Dollar' },
  };

  const LIVE_CURRENCY_ALIASES = {
    usd: 'USD', dollar: 'USD', dollars: 'USD', 'us dollar': 'USD', 'us dollars': 'USD',
    inr: 'INR', rupee: 'INR', rupees: 'INR', rs: 'INR', 'indian rupee': 'INR',
    eur: 'EUR', euro: 'EUR', euros: 'EUR',
    gbp: 'GBP', pound: 'GBP', pounds: 'GBP', sterling: 'GBP',
    aed: 'AED', dirham: 'AED', dirhams: 'AED',
    sar: 'SAR', riyal: 'SAR', riyals: 'SAR',
    sgd: 'SGD', 'singapore dollar': 'SGD',
    myr: 'MYR', ringgit: 'MYR',
    jpy: 'JPY', yen: 'JPY',
    cny: 'CNY', yuan: 'CNY', rmb: 'CNY',
    aud: 'AUD', cad: 'CAD', chf: 'CHF', bdt: 'BDT', pkr: 'PKR', lkr: 'LKR',
    qar: 'QAR', kwd: 'KWD', omr: 'OMR', thb: 'THB', krw: 'KRW', nzd: 'NZD',
  };

  const LIVE_CRYPTO_NAMES = {
    BTC: 'Bitcoin',
    ETH: 'Ethereum',
    SOL: 'Solana',
    BNB: 'BNB',
    XRP: 'XRP',
    DOGE: 'Dogecoin',
    ADA: 'Cardano',
  };

  const WMO_WEATHER_LABELS = {
    0: '☀️ Clear Sky',
    1: '🌤️ Mainly Clear',
    2: '⛅ Partly Cloudy',
    3: '☁️ Overcast',
    45: '🌫️ Fog',
    48: '🌫️ Rime Fog',
    51: '🌦️ Light Drizzle',
    53: '🌦️ Moderate Drizzle',
    55: '🌧️ Dense Drizzle',
    61: '🌦️ Slight Rain',
    63: '🌧️ Moderate Rain',
    65: '🌧️ Heavy Rain',
    71: '🌨️ Slight Snow',
    73: '🌨️ Moderate Snow',
    75: '❄️ Heavy Snow',
    80: '🌦️ Rain Showers',
    81: '🌧️ Moderate Showers',
    82: '⛈️ Violent Showers',
    95: '⛈️ Thunderstorm',
    96: '⛈️ Thunderstorm & Hail',
    99: '⛈️ Severe Thunderstorm',
  };

  function formatLiveNumber(value, decimals = 2, locale = 'en-US') {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  }

  function formatLiveMoney(value, currency = 'INR', forcedDecimals = null) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '—';
    const cur = String(currency || 'USD').toUpperCase();
    const meta = LIVE_CURRENCY_META[cur] || { symbol: `${cur} `, locale: 'en-US' };
    let decimals = forcedDecimals;
    if (decimals === null) {
      if (cur === 'JPY' || cur === 'KRW') decimals = Math.abs(num) >= 100 ? 0 : 2;
      else if (Math.abs(num) < 1) decimals = 4;
      else if (Math.abs(num) < 10) decimals = 3;
      else decimals = 2;
    }
    return `${meta.symbol}${formatLiveNumber(num, decimals, meta.locale)}`;
  }

  function formatLiveTimestamp(isoOrDate) {
    const d = isoOrDate ? new Date(isoOrDate) : new Date();
    if (Number.isNaN(d.getTime())) return new Date().toLocaleString();
    return d.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }

  function shiftUtcDateStr(daysOffset) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() + daysOffset);
    return d.toISOString().slice(0, 10);
  }

  function formatShortDateLabel(isoDate) {
    if (!isoDate || isoDate === 'Live') return isoDate || 'Live';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const mIdx = Number(parts[1]) - 1;
    return `${months[mIdx] || parts[1]} ${Number(parts[2])}`;
  }

  async function fetchFirstJson(urls, timeoutMs = 2600) {
    let lastErr = new Error('Live API unavailable');
    for (const url of urls) {
      try {
        return await fetchJsonWithTimeout(url, timeoutMs);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr;
  }

  /**
   * Compute trend, dispersion, high/low, and linear slope statistics over a numeric series.
   */
  function computeLiveSeriesStats(points) {
    const valid = (Array.isArray(points) ? points : []).filter((p) => Number.isFinite(Number(p?.value)));
    if (valid.length === 0) return null;

    const vals = valid.map((p) => Number(p.value));
    const n = vals.length;
    const first = vals[0];
    const latest = vals[n - 1];
    const previous = n >= 2 ? vals[n - 2] : latest;

    let minPoint = valid[0];
    let maxPoint = valid[0];
    let sum = 0;
    for (const p of valid) {
      const v = Number(p.value);
      sum += v;
      if (v < Number(minPoint.value)) minPoint = p;
      if (v > Number(maxPoint.value)) maxPoint = p;
    }
    const mean = sum / n;
    const variance = vals.reduce((acc, v) => acc + (v - mean) ** 2, 0) / n;
    const stdDev = Math.sqrt(variance);
    const volatilityPct = mean > 0 ? (stdDev / mean) * 100 : 0;

    const changeAbs = latest - first;
    const changePct = first !== 0 ? (changeAbs / first) * 100 : 0;
    const dayChangeAbs = latest - previous;
    const dayChangePct = previous !== 0 ? (dayChangeAbs / previous) * 100 : 0;
    const spreadPct = Number(minPoint.value) > 0 ? ((Number(maxPoint.value) - Number(minPoint.value)) / Number(minPoint.value)) * 100 : 0;

    let slopePerStep = 0;
    if (n >= 2) {
      const xMean = (n - 1) / 2;
      let num = 0;
      let den = 0;
      for (let i = 0; i < n; i += 1) {
        num += (i - xMean) * (vals[i] - mean);
        den += (i - xMean) ** 2;
      }
      slopePerStep = den > 0 ? num / den : 0;
    }

    let trendDirection = 'Stable (Consolidating)';
    let trendClass = 'flat';
    if (changePct > 0.35) {
      trendDirection = 'Upward (Bullish)';
      trendClass = 'up';
    } else if (changePct < -0.35) {
      trendDirection = 'Downward (Bearish)';
      trendClass = 'down';
    }

    return {
      count: n,
      first,
      latest,
      previous,
      min: Number(minPoint.value),
      minLabel: minPoint.label || '',
      max: Number(maxPoint.value),
      maxLabel: maxPoint.label || '',
      mean,
      stdDev,
      volatilityPct,
      changeAbs,
      changePct,
      dayChangeAbs,
      dayChangePct,
      spreadPct,
      slopePerStep,
      trendDirection,
      trendClass,
    };
  }

  /**
   * Parse natural-language prompts into structured live data or live analysis queries.
   * Returns null for static academic / GK / math / coding questions so study routing stays intact.
   */
  function parseLiveDataQuery(rawPrompt) {
    const trimmed = String(rawPrompt || '').trim();
    if (!trimmed || trimmed.length > 220) return null;
    const low = trimmed.toLowerCase();

    // Never intercept static chemistry/physics/history/GK study queries
    if (
      /\b(?:chemical\s+symbol|atomic\s+number|atomic\s+mass|valency|electronic\s+configuration|gold\s+rush|gold\s+foil|electroscope|isotope|periodic\s+table|ore\s+of|metallurgy|extract(?:ion)?\s+of|boiling\s+temp|melting\s+temp|room\s+temp|kelvin\s+scale)\b/i.test(
        low
      )
    ) {
      return null;
    }
    if (/\b(?:what|which)\s+(?:is|was)\s+(?:the\s+)?currency\s+(?:of|in)\b/i.test(low)) {
      return null;
    }
    if (/^(?:what\s+is|define|explain|describe)\s+(?:gold|silver|weather|climate|bitcoin|cryptocurrency|currency|inflation|exchange\s+rate|gdp)\s*[?!.]*$/i.test(low)) {
      return null;
    }

    // 1. Live Date / Time
    const timePlaceMatch =
      low.match(/\b(?:current\s+)?(?:time|date)(?:\s+and\s+(?:time|date))?\s+(?:in|at)\s+([a-z\s]{2,26})[?!.\s]*$/i) ||
      low.match(/\bwhat\s+(?:time|day|date)\s+is\s+it(?:\s+(?:in|at)\s+([a-z\s]{2,26}))?[?!.\s]*$/i);
    if (
      timePlaceMatch ||
      /\b(?:today(?:'s)?\s+date|date\s+today|day\s+today|current\s+(?:date|time)|what\s+is\s+today(?:'s)?\s+(?:date|day))\b/i.test(low)
    ) {
      return {
        kind: 'datetime',
        place: (timePlaceMatch?.[1] || '').trim(),
        raw: trimmed,
      };
    }

    // Helper: detect target currency from text
    const detectTargetCurrency = (text, fallback = 'INR') => {
      const codeMatches = text.match(/\b(usd|inr|eur|gbp|aed|sar|sgd|myr|jpy|cny|aud|cad|chf|bdt|pkr|lkr|qar|kwd|omr|thb|krw|nzd)\b/gi);
      if (codeMatches && codeMatches.length > 0) {
        const last = codeMatches[codeMatches.length - 1].toUpperCase();
        if (LIVE_CURRENCY_META[last]) return last;
      }
      if (/\b(?:dubai|uae|abu\s+dhabi|sharjah|dirham)\b/i.test(text)) return 'AED';
      if (/\b(?:usa|america|new\s+york|dollar|dollars)\b/i.test(text)) return 'USD';
      if (/\b(?:uk|london|britain|england|pound)\b/i.test(text)) return 'GBP';
      if (/\b(?:europe|germany|france|euro)\b/i.test(text)) return 'EUR';
      if (/\b(?:singapore)\b/i.test(text)) return 'SGD';
      if (/\b(?:saudi|riyadh)\b/i.test(text)) return 'SAR';
      if (/\b(?:malaysia)\b/i.test(text)) return 'MYR';
      if (/\b(?:japan|tokyo|yen)\b/i.test(text)) return 'JPY';
      return fallback;
    };

    const detectLocationNote = (text) => {
      const locMatch = text.match(
        /\b(?:india|chennai|mumbai|delhi|new\s+delhi|bangalore|bengaluru|hyderabad|kolkata|kerala|tamil\s*nadu|coimbatore|madurai|pune|ahmedabad|jaipur|dubai|uae|usa|uk|london|singapore|saudi\s*arabia)\b/i
      );
      return locMatch ? toTitleCase(locMatch[0]) : '';
    };

    const parseWeightSpec = (text, defaultGrams, defaultLabel) => {
      const m = text.match(/(\d+(?:\.\d+)?)\s*(kg|kilograms?|g|gm|gms|grams?|oz|ounces?|troy\s*oz|sovereigns?|pavans?|tolas?)\b/i);
      if (!m) {
        if (/\b(?:per\s+gram|1\s*gram|for\s+a\s+gram)\b/i.test(text)) {
          return { weightGrams: 1, weightLabel: '1g' };
        }
        return { weightGrams: defaultGrams, weightLabel: defaultLabel };
      }
      const qty = Number(m[1]);
      if (!Number.isFinite(qty) || qty <= 0) return { weightGrams: defaultGrams, weightLabel: defaultLabel };
      const unit = m[2].toLowerCase();
      if (unit.startsWith('kg') || unit.startsWith('kilo')) return { weightGrams: qty * 1000, weightLabel: `${qty} kg` };
      if (unit.includes('oz') || unit.startsWith('ounce')) return { weightGrams: qty * TROY_OZ_TO_GRAMS, weightLabel: `${qty} Troy Oz` };
      if (unit.startsWith('sovereign') || unit.startsWith('pavan')) return { weightGrams: qty * 8, weightLabel: `${qty * 8}g (${qty} Sovereign)` };
      if (unit.startsWith('tola')) return { weightGrams: qty * 11.6638038, weightLabel: `${qty} Tola` };
      return { weightGrams: qty, weightLabel: `${qty}g` };
    };

    // 2. Precious Metals (Gold & Silver)
    const mentionsGold = /\b(?:gold|xau|sovereign|pavan|24k|22k|18k|24\s*k|22\s*k|18\s*k|24\s*carat|22\s*carat|18\s*carat)\b/i.test(low);
    const mentionsSilver = /\b(?:silver|xag)\b/i.test(low);
    const hasMetalMarketIntent =
      /\b(?:rate|rates|price|prices|cost|value|today|live|now|current|latest|trend|chart|analysis|analyze|analyse|market|gram|grams|gm|tola|sovereign|pavan|carat|karat|24k|22k|18k|14k|oz|ounce|kg|kilo|per\s+g|how\s+much|xau|xag|ratio|vs|versus|india|chennai|mumbai|delhi|hyderabad|bangalore|bengaluru|kolkata|kerala|tamil\s*nadu|dubai|uae|usa|uk|usd|inr|aed|eur|gbp|sgd|sar|myr)\b/i.test(
        low
      );

    if ((mentionsGold || mentionsSilver) && hasMetalMarketIntent) {
      const currency = detectTargetCurrency(low, 'INR');
      const locationNote = detectLocationNote(low);
      const purityMatch = low.match(/\b(24|22|18|14)\s*(?:k|kt|karat|carat)\b/i);
      const purity = purityMatch ? Number(purityMatch[1]) : 24;

      if (mentionsGold && mentionsSilver) {
        const w = parseWeightSpec(low, 10, '10g');
        return { kind: 'metals', currency, purity, weightGrams: w.weightGrams, weightLabel: w.weightLabel, locationNote, raw: trimmed };
      }
      if (mentionsGold) {
        const defGrams = currency === 'USD' && !/\b(?:gram|gm|g|10g|8g|sovereign|pavan|22k|18k)\b/i.test(low) ? TROY_OZ_TO_GRAMS : 10;
        const defLabel = defGrams === TROY_OZ_TO_GRAMS ? '1 Troy Oz' : '10g';
        const w = parseWeightSpec(low, defGrams, defLabel);
        return { kind: 'gold', currency, purity, weightGrams: w.weightGrams, weightLabel: w.weightLabel, locationNote, raw: trimmed };
      }
      const wSilver = parseWeightSpec(low, 1000, '1 kg');
      return { kind: 'silver', currency, weightGrams: wSilver.weightGrams, weightLabel: wSilver.weightLabel, locationNote, raw: trimmed };
    }

    // 3. Live Crypto
    const cryptoMatch = low.match(/\b(bitcoin|btc|ethereum|eth|solana|sol|binance\s*coin|bnb|ripple|xrp|dogecoin|doge|cardano|ada|crypto(?:currency)?)\b/i);
    if (
      cryptoMatch &&
      /\b(?:price|rate|value|today|live|now|current|latest|trend|chart|analysis|analyze|analyse|usd|inr|eur|gbp|how\s+much)\b/i.test(low)
    ) {
      const token = cryptoMatch[1].toLowerCase().replace(/\s+/g, '');
      const coinMap = { bitcoin: 'BTC', btc: 'BTC', ethereum: 'ETH', eth: 'ETH', solana: 'SOL', sol: 'SOL', binancecoin: 'BNB', bnb: 'BNB', ripple: 'XRP', xrp: 'XRP', dogecoin: 'DOGE', doge: 'DOGE', cardano: 'ADA', ada: 'ADA', crypto: 'BTC', cryptocurrency: 'BTC' };
      const coin = coinMap[token] || 'BTC';
      const currency = detectTargetCurrency(low, 'INR');
      return { kind: 'crypto', coin, currency, raw: trimmed };
    }

    // 4. Live Weather & Forecast
    const hasWeatherWord = /\b(?:weather|forecast|temperature|temp|raining|rain\s+today|humidity|heatwave)\b/i.test(low);
    const hasWeatherLiveHint =
      /\b(?:today|now|live|current|tomorrow|week|forecast|analysis|trend|in\s+[a-z]+|at\s+[a-z]+)\b/i.test(low) ||
      /^(?:[a-z][a-z\s.'-]{1,28}\s+)?(?:weather|forecast|temperature)[?!.\s]*$/i.test(low);
    if (hasWeatherWord && hasWeatherLiveHint) {
      let city = '';
      const inMatch =
        trimmed.match(/\b(?:weather|forecast|temperature|temp|climate|rain)\s+(?:today\s+|now\s+|live\s+|analysis\s+)?(?:in|at|for|of)\s+([a-zA-Z][a-zA-Z\s.'-]{1,35})/i) ||
        trimmed.match(/^([a-zA-Z][a-zA-Z\s.'-]{1,30})\s+(?:weather|forecast|temperature)\b/i);
      if (inMatch && inMatch[1]) {
        city = inMatch[1].replace(/\b(?:today|now|live|forecast|analysis|trend|please)\b/gi, '').replace(/[?!.,]+$/, '').trim();
      }
      const explicitCity = Boolean(city);
      if (!city) {
        const tz = (typeof Intl !== 'undefined' && Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
        if (/Kolkata|Calcutta/i.test(tz)) city = 'Chennai';
        else if (/London/i.test(tz)) city = 'London';
        else if (/New_York/i.test(tz)) city = 'New York';
        else if (/Tokyo/i.test(tz)) city = 'Tokyo';
        else if (/Dubai/i.test(tz)) city = 'Dubai';
        else city = 'Chennai';
      }
      return { kind: 'weather', city, explicitCity, raw: trimmed };
    }

    // 5. Live Currency Exchange Rate
    const aliasPattern = Object.keys(LIVE_CURRENCY_ALIASES)
      .sort((a, b) => b.length - a.length)
      .map((k) => k.replace(/\s+/g, '\\s+'))
      .join('|');
    const fxPairRe = new RegExp(
      `(?:^|\\b)(\\d+(?:\\.\\d+)?)?\\s*(${aliasPattern})\\s+(?:to|in|into|vs\\.?|\\/)\\s+(${aliasPattern})(?:\\b|$)`,
      'i'
    );
    const fxPairMatch = low.match(fxPairRe);
    if (fxPairMatch) {
      const amount = fxPairMatch[1] ? Number(fxPairMatch[1]) : 1;
      const from = LIVE_CURRENCY_ALIASES[fxPairMatch[2].toLowerCase().replace(/\s+/g, ' ')] || 'USD';
      const to = LIVE_CURRENCY_ALIASES[fxPairMatch[3].toLowerCase().replace(/\s+/g, ' ')] || 'INR';
      if (from !== to) {
        return { kind: 'fx', from, to, amount: Number.isFinite(amount) && amount > 0 ? amount : 1, raw: trimmed };
      }
    }
    if (
      /\b(?:exchange\s+rate|forex\s+rate|fx\s+rate|currency\s+rate|dollar\s+rate|euro\s+rate|pound\s+rate|dirham\s+rate)\b/i.test(low)
    ) {
      let from = 'USD';
      if (/\beuro\b/i.test(low)) from = 'EUR';
      else if (/\bpound\b/i.test(low)) from = 'GBP';
      else if (/\bdirham\b/i.test(low)) from = 'AED';
      const to = detectTargetCurrency(low.replace(new RegExp(from, 'i'), ''), from === 'INR' ? 'USD' : 'INR');
      return { kind: 'fx', from, to, amount: 1, raw: trimmed };
    }

    // 6. General Live Data Analysis / Market Overview
    if (
      /\b(?:live\s+data(?:\s+analysis)?|live\s+market(?:\s+analysis)?|market\s+analysis\s+today|all\s+live\s+(?:data|rates)|live\s+dashboard|live\s+rates\s+today)\b/i.test(
        low
      )
    ) {
      return { kind: 'overview', currency: detectTargetCurrency(low, 'INR'), raw: trimmed };
    }

    return null;
  }

  function isLiveDataQuery(rawPrompt) {
    return Boolean(parseLiveDataQuery(rawPrompt));
  }

  async function fetchLiveFxRates(baseCurrency = 'USD') {
    const base = String(baseCurrency || 'USD').toUpperCase();
    const baseLow = base.toLowerCase();

    try {
      const data = await fetchJsonWithTimeout(`https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`, 2500);
      if (data && data.rates && Object.keys(data.rates).length > 0) {
        return {
          base,
          rates: data.rates,
          updatedLabel: data.time_last_update_utc ? formatLiveTimestamp(data.time_last_update_utc) : formatLiveTimestamp(),
          source: 'ExchangeRate-API (Live)',
        };
      }
    } catch {
      // Fallback below
    }

    try {
      const data = await fetchJsonWithTimeout(`https://api.frankfurter.dev/v1/latest?base=${encodeURIComponent(base)}`, 2500);
      if (data && data.rates) {
        return {
          base,
          rates: { [base]: 1, ...data.rates },
          updatedLabel: data.date || formatLiveTimestamp(),
          source: 'Frankfurter (ECB Reference)',
        };
      }
    } catch {
      // Fallback below
    }

    const data = await fetchFirstJson(
      [
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${baseLow}.min.json`,
        `https://latest.currency-api.pages.dev/v1/currencies/${baseLow}.min.json`,
      ],
      2500
    );
    const rawMap = data?.[baseLow] || {};
    const rates = {};
    for (const [k, v] of Object.entries(rawMap)) {
      if (Number.isFinite(Number(v))) rates[k.toUpperCase()] = Number(v);
    }
    if (Object.keys(rates).length === 0) throw new Error('No FX rates returned');
    return {
      base,
      rates,
      updatedLabel: data?.date || formatLiveTimestamp(),
      source: 'Currency-API (CDN Live)',
    };
  }

  async function fetchCurrencyApiTag(symbolLower, tag = 'latest') {
    return fetchFirstJson(
      [
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${tag}/v1/currencies/${symbolLower}.min.json`,
        `https://${tag}.currency-api.pages.dev/v1/currencies/${symbolLower}.min.json`,
      ],
      2200
    );
  }

  async function fetchLiveMetalSeries(symbol = 'XAU', currency = 'INR') {
    const sym = String(symbol || 'XAU').toUpperCase();
    const symLow = sym.toLowerCase();
    const cur = String(currency || 'INR').toUpperCase();
    const curLow = cur.toLowerCase();

    const histDates = [-6, -5, -4, -3, -2, -1].map((d) => shiftUtcDateStr(d));

    const [spotRes, fxRes, latestAssetRes, ...histRes] = await Promise.allSettled([
      fetchJsonWithTimeout(`https://api.gold-api.com/price/${encodeURIComponent(sym)}`, 2800),
      fetchLiveFxRates('USD'),
      fetchCurrencyApiTag(symLow, 'latest'),
      ...histDates.map((dateStr) => fetchCurrencyApiTag(symLow, dateStr)),
    ]);

    let spotUsdPerOz = null;
    let updatedAt = null;
    let spotSource = '';

    if (spotRes.status === 'fulfilled' && Number.isFinite(Number(spotRes.value?.price))) {
      spotUsdPerOz = Number(spotRes.value.price);
      updatedAt = spotRes.value.updatedAt || null;
      spotSource = 'Gold-API (Real-Time Spot)';
    }

    let usdToCur = cur === 'USD' ? 1 : null;
    let fxSource = '';
    if (fxRes.status === 'fulfilled' && Number.isFinite(Number(fxRes.value?.rates?.[cur]))) {
      usdToCur = Number(fxRes.value.rates[cur]);
      fxSource = fxRes.value.source;
    }

    const latestMap = latestAssetRes.status === 'fulfilled' ? latestAssetRes.value?.[symLow] : null;
    if (spotUsdPerOz === null && latestMap && Number.isFinite(Number(latestMap.usd))) {
      spotUsdPerOz = Number(latestMap.usd);
      spotSource = 'Currency-API (Spot Reference)';
    }
    if (usdToCur === null && latestMap && Number.isFinite(Number(latestMap[curLow])) && Number.isFinite(Number(latestMap.usd)) && Number(latestMap.usd) > 0) {
      usdToCur = Number(latestMap[curLow]) / Number(latestMap.usd);
      fxSource = 'Currency-API Cross Rate';
    }

    let spotCurPerOz = null;
    if (spotUsdPerOz !== null && usdToCur !== null) {
      spotCurPerOz = spotUsdPerOz * usdToCur;
    } else if (latestMap && Number.isFinite(Number(latestMap[curLow]))) {
      spotCurPerOz = Number(latestMap[curLow]);
      if (spotUsdPerOz === null && Number.isFinite(Number(latestMap.usd))) {
        spotUsdPerOz = Number(latestMap.usd);
      }
      spotSource = spotSource || 'Currency-API';
    }

    if (spotCurPerOz === null || !Number.isFinite(spotCurPerOz)) {
      throw new Error(`Could not fetch live ${sym} rate`);
    }

    let usdToInr = cur === 'INR' ? usdToCur : null;
    if (usdToInr === null && fxRes.status === 'fulfilled' && Number.isFinite(Number(fxRes.value?.rates?.INR))) {
      usdToInr = Number(fxRes.value.rates.INR);
    }

    const unitDivisor = sym === 'XAU' ? TROY_OZ_TO_GRAMS / 10 : TROY_OZ_TO_GRAMS / 1000;
    const seriesPoints = [];
    for (let i = 0; i < histDates.length; i += 1) {
      const r = histRes[i];
      if (r && r.status === 'fulfilled') {
        const map = r.value?.[symLow];
        const ozVal = Number(map?.[curLow]);
        if (Number.isFinite(ozVal) && ozVal > 0) {
          seriesPoints.push({
            date: histDates[i],
            label: formatShortDateLabel(histDates[i]),
            value: ozVal / unitDivisor,
          });
        }
      }
    }
    const todayLiveUnitVal = spotCurPerOz / unitDivisor;
    seriesPoints.push({
      date: shiftUtcDateStr(0),
      label: 'Live Now',
      value: todayLiveUnitVal,
    });

    const stats = computeLiveSeriesStats(seriesPoints);

    return {
      symbol: sym,
      currency: cur,
      spotUsdPerOz,
      spotCurPerOz,
      usdToCur,
      usdToInr,
      updatedLabel: formatLiveTimestamp(updatedAt),
      source: fxSource && cur !== 'USD' ? `${spotSource} + ${fxSource}` : spotSource,
      series: seriesPoints,
      unitLabel: sym === 'XAU' ? '24K / 10g' : '1 kg',
      stats,
    };
  }

  /**
   * Render a crisp high-DPI live trend chart into a PNG dataUrl for chat bubbles & zoom lightbox.
   */
  function renderLiveTrendChartDataUrl(chartSpec) {
    try {
      const canvas = document.createElement('canvas');
      if (!canvas || typeof canvas.getContext !== 'function') return '';
      const width = 960;
      const height = 430;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return '';

      const points = Array.isArray(chartSpec?.points) ? chartSpec.points.filter((p) => Number.isFinite(Number(p?.value))) : [];
      const points2 = Array.isArray(chartSpec?.points2) ? chartSpec.points2.filter((p) => Number.isFinite(Number(p?.value))) : [];
      if (points.length === 0) return '';

      const accent = chartSpec.accentColor || '#d97706';
      const accentSoft = chartSpec.accentSoft || 'rgba(217, 119, 6, 0.16)';
      const accent2 = chartSpec.accentColor2 || '#2563eb';
      const formatVal = (v) => {
        if (chartSpec.unitSuffix) return `${formatLiveNumber(v, chartSpec.decimals ?? 1)}${chartSpec.unitSuffix}`;
        return formatLiveMoney(v, chartSpec.currency || 'INR', chartSpec.decimals ?? null);
      };

      // Background
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(1, '#f8fafc');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Border
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      safeRoundRect(ctx, 2, 2, width - 4, height - 4, 16);
      ctx.stroke();

      // Header band
      ctx.fillStyle = '#0b2c4d';
      safeRoundRect(ctx, 14, 14, width - 28, 64, 12);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 21px Inter, Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(chartSpec.title || 'Live Trend Analysis', 30, 44);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 13px Inter, Segoe UI, sans-serif';
      ctx.fillText(chartSpec.subtitle || '', 30, 65);

      // Trend delta pill on header right
      if (chartSpec.badgeText) {
        ctx.font = '700 14px JetBrains Mono, monospace';
        const bw = ctx.measureText(chartSpec.badgeText).width + 26;
        const bx = width - 28 - bw;
        ctx.fillStyle = chartSpec.trendClass === 'down' ? '#fee2e2' : chartSpec.trendClass === 'up' ? '#dcfce7' : '#fef3c7';
        safeRoundRect(ctx, bx, 28, bw, 34, 17);
        ctx.fill();
        ctx.fillStyle = chartSpec.trendClass === 'down' ? '#b91c1c' : chartSpec.trendClass === 'up' ? '#047857' : '#92400e';
        ctx.textAlign = 'center';
        ctx.fillText(chartSpec.badgeText, bx + bw / 2, 50);
      }

      // Plot area
      const padL = 112;
      const padR = 44;
      const padT = 104;
      const padB = 82;
      const plotW = width - padL - padR;
      const plotH = height - padT - padB;

      const allVals = [...points.map((p) => Number(p.value)), ...points2.map((p) => Number(p.value))];
      const rawMin = Math.min(...allVals);
      const rawMax = Math.max(...allVals);
      const span = rawMax - rawMin || Math.max(Math.abs(rawMax) * 0.04, 1);
      const yMin = rawMin - span * 0.18;
      const yMax = rawMax + span * 0.18;
      const yRange = yMax - yMin || 1;

      const xAt = (idx, total) => (total <= 1 ? padL + plotW / 2 : padL + (idx / (total - 1)) * plotW);
      const yAt = (val) => padT + plotH - ((val - yMin) / yRange) * plotH;

      // Grid lines & Y labels
      ctx.font = '600 12px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      for (let g = 0; g <= 4; g += 1) {
        const frac = g / 4;
        const y = padT + frac * plotH;
        const v = yMax - frac * yRange;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.fillText(formatVal(v), padL - 10, y + 4);
      }

      // Mean dashed line
      if (Number.isFinite(chartSpec.mean)) {
        const my = yAt(chartSpec.mean);
        ctx.save();
        ctx.setLineDash([7, 5]);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(padL, my);
        ctx.lineTo(padL + plotW, my);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#475569';
        ctx.font = '700 11px Inter, Segoe UI, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`Mean: ${formatVal(chartSpec.mean)}`, padL + 8, Math.max(padT + 14, my - 6));
      }

      const drawSeriesLine = (pts, strokeCol, fillCol, drawDots) => {
        if (pts.length === 0) return;
        const coords = pts.map((p, idx) => ({
          x: xAt(idx, pts.length),
          y: yAt(Number(p.value)),
          val: Number(p.value),
          label: p.label || '',
        }));

        if (coords.length >= 2 && fillCol) {
          const areaGrad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
          areaGrad.addColorStop(0, fillCol);
          areaGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = areaGrad;
          ctx.beginPath();
          ctx.moveTo(coords[0].x, padT + plotH);
          coords.forEach((c) => ctx.lineTo(c.x, c.y));
          ctx.lineTo(coords[coords.length - 1].x, padT + plotH);
          ctx.closePath();
          ctx.fill();
        }

        if (coords.length >= 2) {
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = 3.5;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          ctx.beginPath();
          coords.forEach((c, idx) => {
            if (idx === 0) ctx.moveTo(c.x, c.y);
            else ctx.lineTo(c.x, c.y);
          });
          ctx.stroke();
        }

        if (drawDots) {
          coords.forEach((c, idx) => {
            const isLast = idx === coords.length - 1;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(c.x, c.y, isLast ? 6.5 : 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = strokeCol;
            ctx.lineWidth = isLast ? 3.5 : 2.5;
            ctx.stroke();

            if (isLast) {
              drawLabelBadge(ctx, formatVal(c.val), Math.min(padL + plotW - 60, c.x - 10), Math.max(padT + 18, c.y - 24), '#0b2c4d', '#ffffff', strokeCol, 12);
            }
          });
        }
      };

      if (points2.length > 0) {
        drawSeriesLine(points2, accent2, 'rgba(37, 99, 235, 0.08)', true);
      }
      drawSeriesLine(points, accent, accentSoft, true);

      // X-axis labels
      ctx.fillStyle = '#334155';
      ctx.font = '600 12px Inter, Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      const step = points.length > 8 ? Math.ceil(points.length / 7) : 1;
      points.forEach((p, idx) => {
        if (idx === 0 || idx === points.length - 1 || idx % step === 0) {
          ctx.fillText(p.label || '', xAt(idx, points.length), padT + plotH + 22);
        }
      });

      // Footer bar
      ctx.fillStyle = '#f1f5f9';
      safeRoundRect(ctx, 14, height - 46, width - 28, 32, 8);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.font = '600 12px Inter, Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(chartSpec.footerText || 'Verified Live Market Data • Sri Study AI', 26, height - 26);

      return canvas.toDataURL('image/png');
    } catch {
      return '';
    }
  }

  function buildMetalAnalysisPayload(queryInfo, primary, secondary = null) {
    const isGold = queryInfo.kind === 'gold' || queryInfo.kind === 'metals';
    const cur = queryInfo.currency || 'INR';
    const perGram24 = primary.spotCurPerOz / TROY_OZ_TO_GRAMS;
    const perGram22 = perGram24 * (22 / 24);
    const perGram18 = perGram24 * (18 / 24);
    const weightG = queryInfo.weightGrams || (isGold ? 10 : 1000);
    const selectedPurity = isGold ? queryInfo.purity || 24 : 24;
    const selectedPerGram = isGold ? perGram24 * (selectedPurity / 24) : perGram24;
    const selectedCost = selectedPerGram * weightG;

    const stats = primary.stats;
    const hasTrend = stats && stats.count >= 2;
    const sign = hasTrend && stats.changeAbs >= 0 ? '+' : '';
    const trendEmoji = !hasTrend ? '📡' : stats.trendClass === 'up' ? '📈' : stats.trendClass === 'down' ? '📉' : '➡️';
    const goldSilverRatio =
      secondary && Number(secondary.spotUsdPerOz) > 0 ? primary.spotUsdPerOz / secondary.spotUsdPerOz : null;

    const lines = [];
    if (queryInfo.kind === 'metals') {
      lines.push(`### 🥇🥈 Live Gold & Silver Rate Analysis (${cur})`);
    } else if (isGold) {
      lines.push(
        `### 🥇 Today's Live Gold Rate & Analysis${queryInfo.locationNote ? ` (${queryInfo.locationNote})` : ''}`
      );
    } else {
      lines.push(
        `### 🥈 Today's Live Silver Rate & Analysis${queryInfo.locationNote ? ` (${queryInfo.locationNote})` : ''}`
      );
    }

    if (isGold) {
      const headlineVal =
        queryInfo.weightGrams && queryInfo.weightGrams !== 10
          ? `${selectedPurity}K (${queryInfo.weightLabel}) = ${formatLiveMoney(selectedCost, cur)}`
          : `24K (10g) = ${formatLiveMoney(perGram24 * 10, cur)} | 22K (10g) = ${formatLiveMoney(perGram22 * 10, cur)}`;
      lines.push(
        `\n> **Live Gold Rate (${cur}):** **${headlineVal}** (Global Spot: **${formatLiveMoney(primary.spotUsdPerOz, 'USD')}/oz**)`
      );
      lines.push(`\n**Purity & Weight Breakdown (${cur}):**`);
      lines.push(
        `- **24K Pure Gold (99.9%):** \`${formatLiveMoney(perGram24, cur)}/g\` • \`${formatLiveMoney(perGram24 * 8, cur)}/8g (1 Sovereign)\` • **\`${formatLiveMoney(perGram24 * 10, cur)}/10g\`**`
      );
      lines.push(
        `- **22K Standard Gold (91.6%):** \`${formatLiveMoney(perGram22, cur)}/g\` • \`${formatLiveMoney(perGram22 * 8, cur)}/8g (1 Sovereign)\` • **\`${formatLiveMoney(perGram22 * 10, cur)}/10g\`**`
      );
      lines.push(
        `- **18K Jewellery Gold (75.0%):** \`${formatLiveMoney(perGram18, cur)}/g\` • \`${formatLiveMoney(perGram18 * 10, cur)}/10g\` • **1 Troy Oz (31.10g):** \`${formatLiveMoney(primary.spotCurPerOz, cur)}\``
      );
      if (queryInfo.weightGrams && (queryInfo.weightGrams !== 10 || selectedPurity !== 24)) {
        lines.push(
          `- **Custom Calculation (${queryInfo.weightLabel}, ${selectedPurity}K):** **\`${formatLiveMoney(selectedCost, cur)}\`**`
        );
      }
      if (cur === 'INR' && Number.isFinite(primary.usdToInr)) {
        lines.push(`- **Live FX Rate Used:** \`1 USD = ${formatLiveMoney(primary.usdToInr, 'INR')}\``);
      }
    } else {
      lines.push(
        `\n> **Live Silver Rate (${cur}):** **\`${formatLiveMoney(perGram24 * 1000, cur)}/kg\`** (\`${formatLiveMoney(perGram24 * 10, cur)}/10g\` • Global Spot: **${formatLiveMoney(primary.spotUsdPerOz, 'USD')}/oz**)`
      );
      lines.push(`\n**Silver Weight Breakdown (${cur}):**`);
      lines.push(
        `- **1 Gram:** \`${formatLiveMoney(perGram24, cur)}\` • **10 Grams:** \`${formatLiveMoney(perGram24 * 10, cur)}\` • **100 Grams:** \`${formatLiveMoney(perGram24 * 100, cur)}\` • **1 Kilogram:** **\`${formatLiveMoney(perGram24 * 1000, cur)}\`**`
      );
    }

    if (secondary) {
      const secPerGram = secondary.spotCurPerOz / TROY_OZ_TO_GRAMS;
      lines.push(`\n**Silver & Cross-Metal Comparison:**`);
      lines.push(
        `- **Live Silver (${cur}):** \`${formatLiveMoney(secPerGram, cur)}/g\` • \`${formatLiveMoney(secPerGram * 1000, cur)}/kg\` (\`${formatLiveMoney(secondary.spotUsdPerOz, 'USD')}/oz\`)`
      );
      if (goldSilverRatio !== null) {
        lines.push(
          `- **Gold-to-Silver Ratio (\`XAU / XAG\`):** **\`${goldSilverRatio.toFixed(2)} : 1\`** *(1 oz of gold equals ${goldSilverRatio.toFixed(1)} oz of silver)*`
        );
      }
    }

    if (hasTrend) {
      lines.push(`\n**${trendEmoji} ${stats.count}-Point Live Data Analysis (${primary.unitLabel} in ${cur}):**`);
      lines.push(
        `- **${stats.count}-Day Trend:** **${stats.trendDirection}** (${sign}${formatLiveMoney(stats.changeAbs, cur)} / **${sign}${stats.changePct.toFixed(2)}%**)`
      );
      lines.push(
        `- **Mean (Average):** \`${formatLiveMoney(stats.mean, cur)}\` • **Period High:** \`${formatLiveMoney(stats.max, cur)}\` (${stats.maxLabel}) • **Period Low:** \`${formatLiveMoney(stats.min, cur)}\` (${stats.minLabel})`
      );
      lines.push(
        `- **Volatility (σ / Mean):** \`${stats.volatilityPct.toFixed(2)}%\` • **High-Low Spread:** \`${stats.spreadPct.toFixed(2)}%\``
      );
    }

    if (cur === 'INR') {
      lines.push(
        `\n- *Benchmark Note:* Converted directly from live international bullion spot (\`XAU/USD × USD/INR\`). Local Indian retail jewellery quotes typically add customs duty, local bullion premium, and **3% GST** (+ making charges).`
      );
    }
    lines.push(`- **Source & Timestamp:** ${primary.source} • Updated \`${primary.updatedLabel}\``);

    const kpis = isGold
      ? [
          { label: `24K (${cur}/10g)`, value: formatLiveMoney(perGram24 * 10, cur), sub: `${formatLiveMoney(perGram24, cur)}/g`, tone: 'primary' },
          { label: `22K (${cur}/10g)`, value: formatLiveMoney(perGram22 * 10, cur), sub: `${formatLiveMoney(perGram22, cur)}/g`, tone: 'primary' },
          { label: 'Global Spot (USD)', value: `${formatLiveMoney(primary.spotUsdPerOz, 'USD')}/oz`, sub: `18K: ${formatLiveMoney(perGram18, cur)}/g`, tone: 'neutral' },
          ...(hasTrend
            ? [
                { label: `${stats.count}-Day Change`, value: `${sign}${stats.changePct.toFixed(2)}%`, sub: stats.trendDirection, tone: stats.trendClass },
                { label: 'Period Mean', value: formatLiveMoney(stats.mean, cur), sub: `σ ${stats.volatilityPct.toFixed(2)}%`, tone: 'neutral' },
                { label: 'High / Low', value: formatLiveMoney(stats.max, cur), sub: `Low: ${formatLiveMoney(stats.min, cur)}`, tone: 'neutral' },
              ]
            : []),
        ]
      : [
          { label: `Silver (${cur}/1 kg)`, value: formatLiveMoney(perGram24 * 1000, cur), sub: `${formatLiveMoney(perGram24, cur)}/g`, tone: 'primary' },
          { label: 'Global Spot (USD)', value: `${formatLiveMoney(primary.spotUsdPerOz, 'USD')}/oz`, sub: `10g: ${formatLiveMoney(perGram24 * 10, cur)}`, tone: 'neutral' },
          ...(goldSilverRatio !== null
            ? [{ label: 'Gold / Silver Ratio', value: `${goldSilverRatio.toFixed(2)}x`, sub: 'XAU ÷ XAG spot', tone: 'neutral' }]
            : []),
          ...(hasTrend
            ? [
                { label: `${stats.count}-Day Change`, value: `${sign}${stats.changePct.toFixed(2)}%`, sub: stats.trendDirection, tone: stats.trendClass },
                { label: 'Period Mean', value: formatLiveMoney(stats.mean, cur), sub: `σ ${stats.volatilityPct.toFixed(2)}%`, tone: 'neutral' },
              ]
            : []),
        ];

    const chartSpec = hasTrend
      ? {
          title: isGold ? `Live Gold Price Trend (${primary.unitLabel} in ${cur})` : `Live Silver Price Trend (${primary.unitLabel} in ${cur})`,
          subtitle: `${primary.source} • Updated ${primary.updatedLabel}`,
          badgeText: `${sign}${stats.changePct.toFixed(2)}% (${stats.count}d)`,
          trendClass: stats.trendClass,
          currency: cur,
          accentColor: isGold ? '#d97706' : '#0284c7',
          accentSoft: isGold ? 'rgba(217, 119, 6, 0.16)' : 'rgba(2, 132, 199, 0.15)',
          mean: stats.mean,
          points: primary.series,
          footerText: `Mean: ${formatLiveMoney(stats.mean, cur)}  |  High: ${formatLiveMoney(stats.max, cur)}  |  Low: ${formatLiveMoney(stats.min, cur)}  |  Volatility: ${stats.volatilityPct.toFixed(2)}%`,
        }
      : null;

    return {
      text: lines.join('\n'),
      liveData: {
        kind: queryInfo.kind,
        query: queryInfo.raw,
        title: isGold ? `Live Gold Market (${cur})` : `Live Silver Market (${cur})`,
        source: primary.source,
        updatedLabel: primary.updatedLabel,
        kpis,
        chart: chartSpec,
      },
    };
  }

  async function resolveLiveFxAnalysis(queryInfo) {
    const from = queryInfo.from || 'USD';
    const to = queryInfo.to || 'INR';
    const amount = Number.isFinite(queryInfo.amount) && queryInfo.amount > 0 ? queryInfo.amount : 1;

    const startStr = shiftUtcDateStr(-14);
    const endStr = shiftUtcDateStr(0);

    const [fxData, histRes] = await Promise.all([
      fetchLiveFxRates(from),
      fetchJsonWithTimeout(
        `https://api.frankfurter.dev/v1/${startStr}..${endStr}?base=${encodeURIComponent(from)}&symbols=${encodeURIComponent(to)}`,
        2400
      ).catch(() => null),
    ]);

    const rate = Number(fxData.rates?.[to]);
    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error(`Exchange rate unavailable for ${from} → ${to}`);
    }

    const converted = amount * rate;
    const inverse = 1 / rate;

    const seriesPoints = [];
    if (histRes && histRes.rates) {
      const dates = Object.keys(histRes.rates).sort();
      for (const dt of dates) {
        const val = Number(histRes.rates[dt]?.[to]);
        if (Number.isFinite(val)) {
          seriesPoints.push({ date: dt, label: formatShortDateLabel(dt), value: val });
        }
      }
    }

    // Fallback historical points via Currency-API if Frankfurter doesn't cover pair (e.g. AED)
    if (seriesPoints.length < 2) {
      const dates = [-6, -4, -2, -1].map((d) => shiftUtcDateStr(d));
      const snaps = await Promise.allSettled(dates.map((d) => fetchCurrencyApiTag(from.toLowerCase(), d)));
      snaps.forEach((res, idx) => {
        if (res.status === 'fulfilled') {
          const val = Number(res.value?.[from.toLowerCase()]?.[to.toLowerCase()]);
          if (Number.isFinite(val)) {
            seriesPoints.push({ date: dates[idx], label: formatShortDateLabel(dates[idx]), value: val });
          }
        }
      });
    }

    if (seriesPoints.length === 0 || seriesPoints[seriesPoints.length - 1].date !== endStr) {
      seriesPoints.push({ date: endStr, label: 'Live Now', value: rate });
    } else {
      seriesPoints[seriesPoints.length - 1].value = rate;
      seriesPoints[seriesPoints.length - 1].label = 'Live Now';
    }

    const stats = computeLiveSeriesStats(seriesPoints);
    const hasTrend = stats && stats.count >= 2;
    const sign = hasTrend && stats.changePct >= 0 ? '+' : '';
    const dec = rate < 1 ? 4 : 3;

    const lines = [
      `### 💱 Live Currency Exchange & Trend Analysis (${from} → ${to})`,
      `\n> **Live Conversion:** **\`${formatLiveMoney(amount, from)}\` = \`${formatLiveMoney(converted, to)}\`** *(1 ${from} = ${formatLiveNumber(rate, dec)} ${to})*`,
      `\n- **Inverse Rate:** \`1 ${to} = ${formatLiveNumber(inverse, inverse < 1 ? 4 : 3)} ${from}\``,
    ];
    if (hasTrend) {
      lines.push(`- **${stats.count}-Point Trend:** **${stats.trendDirection}** (${sign}${stats.changePct.toFixed(2)}%)`);
      lines.push(
        `- **Mean:** \`${formatLiveNumber(stats.mean, dec)} ${to}\` • **High:** \`${formatLiveNumber(stats.max, dec)} ${to}\` (${stats.maxLabel}) • **Low:** \`${formatLiveNumber(stats.min, dec)} ${to}\` (${stats.minLabel})`
      );
      lines.push(`- **Volatility (σ / Mean):** \`${stats.volatilityPct.toFixed(2)}%\``);
    }
    lines.push(`- **Source & Timestamp:** ${fxData.source} • Updated \`${fxData.updatedLabel}\``);

    return {
      text: lines.join('\n'),
      liveData: {
        kind: 'fx',
        query: queryInfo.raw,
        title: `Live FX: ${from} → ${to}`,
        source: fxData.source,
        updatedLabel: fxData.updatedLabel,
        kpis: [
          { label: `${amount} ${from}`, value: formatLiveMoney(converted, to), sub: `1 ${from} = ${formatLiveNumber(rate, dec)} ${to}`, tone: 'primary' },
          { label: `Inverse (${to}→${from})`, value: formatLiveNumber(inverse, inverse < 1 ? 4 : 3), sub: `1 ${to}`, tone: 'neutral' },
          ...(hasTrend
            ? [
                { label: `${stats.count}-Pt Trend`, value: `${sign}${stats.changePct.toFixed(2)}%`, sub: stats.trendDirection, tone: stats.trendClass },
                { label: 'Period Mean', value: `${formatLiveNumber(stats.mean, dec)} ${to}`, sub: `σ ${stats.volatilityPct.toFixed(2)}%`, tone: 'neutral' },
                { label: 'Range High / Low', value: formatLiveNumber(stats.max, dec), sub: `Low: ${formatLiveNumber(stats.min, dec)}`, tone: 'neutral' },
              ]
            : []),
        ],
        chart: hasTrend
          ? {
              title: `${from} to ${to} Exchange Rate Trend`,
              subtitle: `${fxData.source} • ${stats.count} observations`,
              badgeText: `${sign}${stats.changePct.toFixed(2)}%`,
              trendClass: stats.trendClass,
              currency: to,
              decimals: dec,
              accentColor: '#2563eb',
              accentSoft: 'rgba(37, 99, 235, 0.14)',
              mean: stats.mean,
              points: seriesPoints,
              footerText: `Mean: ${formatLiveNumber(stats.mean, dec)} ${to}  |  High: ${formatLiveNumber(stats.max, dec)}  |  Low: ${formatLiveNumber(stats.min, dec)}`,
            }
          : null,
      },
    };
  }

  async function resolveLiveWeatherAnalysis(queryInfo) {
    const cityQuery = queryInfo.city || 'Chennai';
    const geo = await fetchJsonWithTimeout(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`,
      2600
    );
    const loc = geo?.results?.[0];
    if (!loc) {
      throw new Error(`Could not find location "${cityQuery}"`);
    }

    const placeTitle = [loc.name, loc.admin1, loc.country].filter(Boolean).slice(0, 3).join(', ');
    const forecast = await fetchJsonWithTimeout(
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(loc.latitude)}&longitude=${encodeURIComponent(loc.longitude)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&past_days=3&forecast_days=7&timezone=auto`,
      2800
    );

    const cur = forecast?.current || {};
    const daily = forecast?.daily || {};
    const condition = WMO_WEATHER_LABELS[cur.weather_code] || '🌤️ Live Conditions';

    const times = Array.isArray(daily.time) ? daily.time : [];
    const maxArr = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
    const minArr = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : [];
    const rainArr = Array.isArray(daily.precipitation_probability_max) ? daily.precipitation_probability_max : [];

    const maxPoints = [];
    const minPoints = [];
    for (let i = 0; i < times.length; i += 1) {
      const lbl = formatShortDateLabel(times[i]);
      if (Number.isFinite(Number(maxArr[i]))) maxPoints.push({ date: times[i], label: lbl, value: Number(maxArr[i]) });
      if (Number.isFinite(Number(minArr[i]))) minPoints.push({ date: times[i], label: lbl, value: Number(minArr[i]) });
    }

    const maxStats = computeLiveSeriesStats(maxPoints);
    const minStats = computeLiveSeriesStats(minPoints);
    const peakRain = rainArr.length ? Math.max(...rainArr.map((v) => Number(v) || 0)) : null;

    const lines = [
      `### 🌤️ Live Weather & ${times.length}-Day Forecast Analysis: ${placeTitle}`,
      `\n> **Current Weather:** **${cur.temperature_2m}°C** (${condition}) • Feels like **${cur.apparent_temperature}°C** • Humidity **${cur.relative_humidity_2m}%** • Wind **${cur.wind_speed_10m} km/h**`,
    ];
    if (!queryInfo.explicitCity) {
      lines.push(`\n- *Location Auto-Selected:* **${placeTitle}** — ask \`weather in <city>\` for any city worldwide.`);
    }
    if (maxStats && minStats) {
      lines.push(`\n**📊 ${times.length}-Day Temperature & Rain Analysis (Past 3d + 7d Forecast):**`);
      lines.push(
        `- **Mean Daily High / Low:** \`${maxStats.mean.toFixed(1)}°C\` / \`${minStats.mean.toFixed(1)}°C\` *(Diurnal Avg Swing: ${(maxStats.mean - minStats.mean).toFixed(1)}°C)*`
      );
      lines.push(
        `- **Warmest Peak:** \`${maxStats.max.toFixed(1)}°C\` (${maxStats.maxLabel}) • **Coolest Night:** \`${minStats.min.toFixed(1)}°C\` (${minStats.minLabel})`
      );
      if (peakRain !== null) {
        lines.push(`- **Peak Precipitation Chance:** \`${peakRain}%\``);
      }
    }
    lines.push(`- **Source & Observation Time:** Open-Meteo Live Weather • \`${formatLiveTimestamp(cur.time)}\``);

    return {
      text: lines.join('\n'),
      liveData: {
        kind: 'weather',
        query: queryInfo.raw,
        title: `Live Weather: ${loc.name}`,
        source: 'Open-Meteo Live',
        updatedLabel: formatLiveTimestamp(cur.time),
        kpis: [
          { label: 'Temperature', value: `${cur.temperature_2m}°C`, sub: condition, tone: 'primary' },
          { label: 'Feels Like', value: `${cur.apparent_temperature}°C`, sub: `Humidity ${cur.relative_humidity_2m}%`, tone: 'neutral' },
          { label: 'Wind Speed', value: `${cur.wind_speed_10m} km/h`, sub: peakRain !== null ? `Max Rain ${peakRain}%` : 'Live wind', tone: 'neutral' },
          ...(maxStats && minStats
            ? [
                { label: 'Avg High / Low', value: `${maxStats.mean.toFixed(1)}° / ${minStats.mean.toFixed(1)}°`, sub: `${times.length}-day mean`, tone: 'neutral' },
                { label: 'Peak High', value: `${maxStats.max.toFixed(1)}°C`, sub: maxStats.maxLabel, tone: 'up' },
                { label: 'Coolest Low', value: `${minStats.min.toFixed(1)}°C`, sub: minStats.minLabel, tone: 'down' },
              ]
            : []),
        ],
        chart:
          maxStats && maxPoints.length >= 2
            ? {
                title: `${loc.name} — Daily High vs Low Temperature (°C)`,
                subtitle: `Past 3 days + 7-day forecast (${loc.timezone || 'Local'})`,
                badgeText: `Avg ${maxStats.mean.toFixed(1)}°C`,
                trendClass: 'flat',
                unitSuffix: '°C',
                decimals: 1,
                accentColor: '#ea580c',
                accentSoft: 'rgba(234, 88, 12, 0.12)',
                accentColor2: '#2563eb',
                mean: maxStats.mean,
                points: maxPoints,
                points2: minPoints,
                footerText: `High Peak: ${maxStats.max.toFixed(1)}°C (${maxStats.maxLabel})  |  Coolest: ${minStats.min.toFixed(1)}°C (${minStats.minLabel})  |  Open-Meteo`,
              }
            : null,
      },
    };
  }

  async function resolveLiveCryptoAnalysis(queryInfo) {
    const coin = queryInfo.coin || 'BTC';
    const coinLow = coin.toLowerCase();
    const cur = queryInfo.currency || 'INR';
    const curLow = cur.toLowerCase();
    const coinName = LIVE_CRYPTO_NAMES[coin] || coin;

    const histDates = [-6, -5, -4, -3, -2, -1].map((d) => shiftUtcDateStr(d));
    const [cbRes, fxRes, latestRes, ...histRes] = await Promise.allSettled([
      fetchJsonWithTimeout(`https://api.coinbase.com/v2/prices/${encodeURIComponent(coin)}-USD/spot`, 2500),
      fetchLiveFxRates('USD'),
      fetchCurrencyApiTag(coinLow, 'latest'),
      ...histDates.map((d) => fetchCurrencyApiTag(coinLow, d)),
    ]);

    let spotUsd = cbRes.status === 'fulfilled' ? Number(cbRes.value?.data?.amount) : null;
    if (!Number.isFinite(spotUsd)) {
      spotUsd = latestRes.status === 'fulfilled' ? Number(latestRes.value?.[coinLow]?.usd) : null;
    }
    const usdToCur = cur === 'USD' ? 1 : fxRes.status === 'fulfilled' ? Number(fxRes.value?.rates?.[cur]) : null;
    const latestMap = latestRes.status === 'fulfilled' ? latestRes.value?.[coinLow] : null;

    let spotCur = spotUsd !== null && Number.isFinite(usdToCur) ? spotUsd * usdToCur : Number(latestMap?.[curLow]);
    if (!Number.isFinite(spotCur) && Number.isFinite(spotUsd)) {
      spotCur = spotUsd;
    }
    if (!Number.isFinite(spotCur)) {
      throw new Error(`Could not fetch live ${coin} price`);
    }

    const seriesPoints = [];
    histRes.forEach((r, idx) => {
      if (r.status === 'fulfilled') {
        const val = Number(r.value?.[coinLow]?.[curLow]);
        if (Number.isFinite(val)) {
          seriesPoints.push({ date: histDates[idx], label: formatShortDateLabel(histDates[idx]), value: val });
        }
      }
    });
    seriesPoints.push({ date: shiftUtcDateStr(0), label: 'Live Now', value: spotCur });

    const stats = computeLiveSeriesStats(seriesPoints);
    const hasTrend = stats && stats.count >= 2;
    const sign = hasTrend && stats.changePct >= 0 ? '+' : '';
    const updatedLabel = formatLiveTimestamp();
    const sourceLabel = cbRes.status === 'fulfilled' ? 'Coinbase Live Spot + FX' : 'Currency-API Live';

    const lines = [
      `### ₿ Live ${coinName} (${coin}) Price & Trend Analysis`,
      `\n> **Live ${coin} Price:** **${formatLiveMoney(spotCur, cur)}**${cur !== 'USD' && Number.isFinite(spotUsd) ? ` (**${formatLiveMoney(spotUsd, 'USD')}**)` : ''}`,
    ];
    if (hasTrend) {
      lines.push(`- **${stats.count}-Day Trend:** **${stats.trendDirection}** (${sign}${stats.changePct.toFixed(2)}%)`);
      lines.push(
        `- **Mean:** \`${formatLiveMoney(stats.mean, cur)}\` • **High:** \`${formatLiveMoney(stats.max, cur)}\` (${stats.maxLabel}) • **Low:** \`${formatLiveMoney(stats.min, cur)}\` (${stats.minLabel})`
      );
      lines.push(`- **Volatility (σ / Mean):** \`${stats.volatilityPct.toFixed(2)}%\``);
    }
    lines.push(`- **Source & Timestamp:** ${sourceLabel} • Updated \`${updatedLabel}\``);

    return {
      text: lines.join('\n'),
      liveData: {
        kind: 'crypto',
        query: queryInfo.raw,
        title: `Live ${coinName} (${coin})`,
        source: sourceLabel,
        updatedLabel,
        kpis: [
          { label: `${coin} (${cur})`, value: formatLiveMoney(spotCur, cur), sub: Number.isFinite(spotUsd) ? formatLiveMoney(spotUsd, 'USD') : '', tone: 'primary' },
          ...(hasTrend
            ? [
                { label: `${stats.count}-Day Change`, value: `${sign}${stats.changePct.toFixed(2)}%`, sub: stats.trendDirection, tone: stats.trendClass },
                { label: 'Period Mean', value: formatLiveMoney(stats.mean, cur), sub: `σ ${stats.volatilityPct.toFixed(2)}%`, tone: 'neutral' },
                { label: 'High / Low', value: formatLiveMoney(stats.max, cur), sub: `Low: ${formatLiveMoney(stats.min, cur)}`, tone: 'neutral' },
              ]
            : []),
        ],
        chart: hasTrend
          ? {
              title: `${coinName} (${coin}) ${stats.count}-Day Price Trend (${cur})`,
              subtitle: `${sourceLabel} • Updated ${updatedLabel}`,
              badgeText: `${sign}${stats.changePct.toFixed(2)}%`,
              trendClass: stats.trendClass,
              currency: cur,
              accentColor: '#7c3aed',
              accentSoft: 'rgba(124, 58, 237, 0.14)',
              mean: stats.mean,
              points: seriesPoints,
              footerText: `Mean: ${formatLiveMoney(stats.mean, cur)}  |  High: ${formatLiveMoney(stats.max, cur)}  |  Low: ${formatLiveMoney(stats.min, cur)}`,
            }
          : null,
      },
    };
  }

  function resolveLiveDateTime(queryInfo) {
    const now = new Date();
    const zones = [
      { label: 'India (IST)', tz: 'Asia/Kolkata' },
      { label: 'UTC / GMT', tz: 'UTC' },
      { label: 'New York (EST/EDT)', tz: 'America/New_York' },
      { label: 'London (UK)', tz: 'Europe/London' },
      { label: 'Dubai (GST)', tz: 'Asia/Dubai' },
      { label: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
    ];
    const fmt = (tz) =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(now);

    const localStr = now.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'medium' });
    const rows = zones.map((z) => `- **${z.label}:** \`${fmt(z.tz)}\``).join('\n');

    return {
      text: `### 🕒 Live Date & World Time\n\n> **Current Local Date & Time:** **${localStr}**\n\n**World Clocks:**\n${rows}`,
      liveData: null,
    };
  }

  async function resolveLiveOverviewAnalysis(queryInfo) {
    const cur = queryInfo.currency || 'INR';
    const [goldRes, silverRes, fxRes, btcRes] = await Promise.allSettled([
      fetchLiveMetalSeries('XAU', cur),
      fetchLiveMetalSeries('XAG', cur),
      fetchLiveFxRates('USD'),
      fetchJsonWithTimeout('https://api.coinbase.com/v2/prices/BTC-USD/spot', 2500),
    ]);

    if (goldRes.status !== 'fulfilled') {
      throw new Error('Live market feeds unreachable');
    }

    const gold = goldRes.value;
    const silver = silverRes.status === 'fulfilled' ? silverRes.value : null;
    const fx = fxRes.status === 'fulfilled' ? fxRes.value : null;
    const btcUsd = btcRes.status === 'fulfilled' ? Number(btcRes.value?.data?.amount) : null;

    const g24_10g = (gold.spotCurPerOz / TROY_OZ_TO_GRAMS) * 10;
    const g22_10g = g24_10g * (22 / 24);
    const s_1kg = silver ? (silver.spotCurPerOz / TROY_OZ_TO_GRAMS) * 1000 : null;
    const usdInr = fx ? Number(fx.rates?.INR) : gold.usdToInr;
    const eurInr = fx && Number(fx.rates?.EUR) > 0 && Number.isFinite(usdInr) ? usdInr / Number(fx.rates.EUR) : null;
    const ratio = silver && silver.spotUsdPerOz > 0 ? gold.spotUsdPerOz / silver.spotUsdPerOz : null;

    const gStats = gold.stats;
    const hasTrend = gStats && gStats.count >= 2;
    const sign = hasTrend && gStats.changePct >= 0 ? '+' : '';

    const lines = [
      `### 📊 Live Market & Multi-Asset Data Analysis (${cur})`,
      `\n> **Live Gold 24K (10g):** **${formatLiveMoney(g24_10g, cur)}** • **22K (10g):** **${formatLiveMoney(g22_10g, cur)}**${s_1kg ? ` • **Silver (1 kg):** **${formatLiveMoney(s_1kg, cur)}**` : ''}`,
      `\n**Live Market Indicators:**`,
      `- **Gold Spot (XAU):** \`${formatLiveMoney(gold.spotUsdPerOz, 'USD')}/oz\` (${formatLiveMoney(g24_10g / 10, cur)}/g 24K • ${formatLiveMoney(g22_10g / 10, cur)}/g 22K)`,
    ];
    if (silver) {
      lines.push(`- **Silver Spot (XAG):** \`${formatLiveMoney(silver.spotUsdPerOz, 'USD')}/oz\` (${formatLiveMoney(s_1kg, cur)}/kg) • **Gold/Silver Ratio:** \`${ratio.toFixed(2)} : 1\``);
    }
    if (Number.isFinite(usdInr)) {
      lines.push(`- **Forex Rates:** \`1 USD = ${formatLiveMoney(usdInr, 'INR')}\`${Number.isFinite(eurInr) ? ` • \`1 EUR = ${formatLiveMoney(eurInr, 'INR')}\`` : ''}`);
    }
    if (Number.isFinite(btcUsd)) {
      lines.push(`- **Bitcoin (BTC):** \`${formatLiveMoney(btcUsd, 'USD')}\`${Number.isFinite(usdInr) ? ` (\`${formatLiveMoney(btcUsd * usdInr, 'INR')}\`)` : ''}`);
    }
    if (hasTrend) {
      lines.push(`\n**📈 Gold ${gStats.count}-Day Statistical Summary (${cur} / 10g):**`);
      lines.push(
        `- **Trend:** **${gStats.trendDirection}** (${sign}${gStats.changePct.toFixed(2)}%) • **Mean:** \`${formatLiveMoney(gStats.mean, cur)}\` • **Volatility (σ/Mean):** \`${gStats.volatilityPct.toFixed(2)}%\``
      );
    }
    lines.push(`- **Source & Timestamp:** ${gold.source} • Updated \`${gold.updatedLabel}\``);

    return {
      text: lines.join('\n'),
      liveData: {
        kind: 'overview',
        query: queryInfo.raw,
        title: `Live Market Dashboard (${cur})`,
        source: gold.source,
        updatedLabel: gold.updatedLabel,
        kpis: [
          { label: `Gold 24K (${cur}/10g)`, value: formatLiveMoney(g24_10g, cur), sub: `${formatLiveMoney(g24_10g / 10, cur)}/g`, tone: 'primary' },
          { label: `Gold 22K (${cur}/10g)`, value: formatLiveMoney(g22_10g, cur), sub: `${formatLiveMoney(g22_10g / 10, cur)}/g`, tone: 'primary' },
          ...(s_1kg ? [{ label: `Silver (${cur}/kg)`, value: formatLiveMoney(s_1kg, cur), sub: `Ratio ${ratio.toFixed(1)}x`, tone: 'neutral' }] : []),
          ...(Number.isFinite(usdInr) ? [{ label: 'USD → INR', value: formatLiveMoney(usdInr, 'INR'), sub: Number.isFinite(eurInr) ? `EUR: ${formatLiveMoney(eurInr, 'INR')}` : 'Live FX', tone: 'neutral' }] : []),
          ...(Number.isFinite(btcUsd) ? [{ label: 'Bitcoin (USD)', value: formatLiveMoney(btcUsd, 'USD'), sub: 'Coinbase spot', tone: 'neutral' }] : []),
          ...(hasTrend ? [{ label: `Gold ${gStats.count}d Trend`, value: `${sign}${gStats.changePct.toFixed(2)}%`, sub: gStats.trendDirection, tone: gStats.trendClass }] : []),
        ],
        chart: hasTrend
          ? {
              title: `Gold 24K Trend (${gold.unitLabel} in ${cur})`,
              subtitle: `Multi-source live overview • Updated ${gold.updatedLabel}`,
              badgeText: `${sign}${gStats.changePct.toFixed(2)}%`,
              trendClass: gStats.trendClass,
              currency: cur,
              accentColor: '#d97706',
              accentSoft: 'rgba(217, 119, 6, 0.16)',
              mean: gStats.mean,
              points: gold.series,
              footerText: `Mean: ${formatLiveMoney(gStats.mean, cur)}  |  High: ${formatLiveMoney(gStats.max, cur)}  |  Low: ${formatLiveMoney(gStats.min, cur)}`,
            }
          : null,
      },
    };
  }

  /**
   * Resolve any live data or live analysis request with honest offline fallback (no guessed prices).
   */
  async function resolveLiveDataRequest(rawPrompt) {
    const queryInfo = parseLiveDataQuery(rawPrompt);
    if (!queryInfo) return null;

    if (queryInfo.kind === 'datetime') {
      return resolveLiveDateTime(queryInfo);
    }

    try {
      if (queryInfo.kind === 'gold') {
        const [gold, silver] = await Promise.all([
          fetchLiveMetalSeries('XAU', queryInfo.currency),
          fetchLiveMetalSeries('XAG', queryInfo.currency).catch(() => null),
        ]);
        return buildMetalAnalysisPayload(queryInfo, gold, silver);
      }
      if (queryInfo.kind === 'silver') {
        const [silver, gold] = await Promise.all([
          fetchLiveMetalSeries('XAG', queryInfo.currency),
          fetchLiveMetalSeries('XAU', queryInfo.currency).catch(() => null),
        ]);
        return buildMetalAnalysisPayload(queryInfo, silver, gold);
      }
      if (queryInfo.kind === 'metals') {
        const [gold, silver] = await Promise.all([
          fetchLiveMetalSeries('XAU', queryInfo.currency),
          fetchLiveMetalSeries('XAG', queryInfo.currency).catch(() => null),
        ]);
        return buildMetalAnalysisPayload(queryInfo, gold, silver);
      }
      if (queryInfo.kind === 'fx') {
        return await resolveLiveFxAnalysis(queryInfo);
      }
      if (queryInfo.kind === 'weather') {
        return await resolveLiveWeatherAnalysis(queryInfo);
      }
      if (queryInfo.kind === 'crypto') {
        return await resolveLiveCryptoAnalysis(queryInfo);
      }
      if (queryInfo.kind === 'overview') {
        return await resolveLiveOverviewAnalysis(queryInfo);
      }
    } catch (err) {
      const labelMap = {
        gold: "today's live gold rate",
        silver: "today's live silver rate",
        metals: 'live gold & silver rates',
        fx: `live ${queryInfo.from || 'USD'} → ${queryInfo.to || 'INR'} exchange rate`,
        weather: `live weather for ${queryInfo.city || 'your city'}`,
        crypto: `live ${queryInfo.coin || 'BTC'} price`,
        overview: 'live market data',
      };
      const targetLabel = labelMap[queryInfo.kind] || 'live data';
      return {
        text:
          `### 📡 Live Data Unavailable (Offline / Network Blocked)\n\n` +
          `> I could not fetch **${targetLabel}** right now (${err?.message || 'network unreachable'}) — I will **not guess or fabricate live market rates**.\n\n` +
          `- **Check Internet Connection:** Ensure your browser is online and can reach public live data feeds.\n` +
          `- **Offline Gold Purity Formulas Still Work:** \`24K = 99.9%\`, \`22K = 24K × (22 / 24) ≈ 91.67%\`, \`18K = 24K × 0.75\`, and \`1 Troy Oz = 31.1035 g\`.`,
        liveData: null,
      };
    }

    return null;
  }

  function renderLiveAnalysisCard(bubble, liveData, chatRef = null, msgRef = null) {
    if (!bubble || !liveData || !Array.isArray(liveData.kpis)) return;

    const card = document.createElement('div');
    card.className = 'live-analysis-card';

    const top = document.createElement('div');
    top.className = 'live-card-top';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'live-card-title-wrap';

    const badge = document.createElement('span');
    badge.className = 'live-card-badge';
    const dot = document.createElement('span');
    dot.className = 'live-pulse-dot';
    dot.setAttribute('aria-hidden', 'true');
    badge.appendChild(dot);
    badge.appendChild(document.createTextNode(` LIVE • ${liveData.title || 'Live Data Analysis'}`));

    const meta = document.createElement('span');
    meta.className = 'live-card-meta';
    meta.textContent = `${liveData.source || 'Live Feed'} • ${liveData.updatedLabel || ''}`;

    titleWrap.appendChild(badge);
    top.appendChild(titleWrap);
    top.appendChild(meta);
    card.appendChild(top);

    const kpiGrid = document.createElement('div');
    kpiGrid.className = 'live-kpi-grid';
    for (const item of liveData.kpis.slice(0, 6)) {
      const tile = document.createElement('div');
      tile.className = 'live-kpi-tile';
      if (item.tone === 'primary') tile.classList.add('is-primary');
      else if (item.tone === 'up') tile.classList.add('is-up');
      else if (item.tone === 'down') tile.classList.add('is-down');

      const lbl = document.createElement('span');
      lbl.className = 'live-kpi-label';
      lbl.textContent = item.label || '';
      const val = document.createElement('strong');
      val.className = 'live-kpi-value';
      val.textContent = item.value || '—';
      tile.appendChild(lbl);
      tile.appendChild(val);
      if (item.sub) {
        const sub = document.createElement('span');
        sub.className = 'live-kpi-sub';
        sub.textContent = item.sub;
        tile.appendChild(sub);
      }
      kpiGrid.appendChild(tile);
    }
    card.appendChild(kpiGrid);

    const chartUrl = liveData.chart ? renderLiveTrendChartDataUrl(liveData.chart) : '';
    if (chartUrl) {
      const stage = document.createElement('div');
      stage.className = 'live-chart-stage';
      stage.title = 'Click to view full-resolution trend chart';
      const img = document.createElement('img');
      img.className = 'live-chart-img';
      img.src = chartUrl;
      img.alt = liveData.chart.title || 'Live data trend chart';
      stage.appendChild(img);
      stage.addEventListener('click', () =>
        openImageLightbox({
          dataUrl: chartUrl,
          title: liveData.chart.title || liveData.title || 'Live Data Chart',
          subject: liveData.kind || 'live-data',
        })
      );
      card.appendChild(stage);
    }

    const actions = document.createElement('div');
    actions.className = 'live-card-actions';

    if (liveData.query) {
      const refreshBtn = document.createElement('button');
      refreshBtn.type = 'button';
      refreshBtn.className = 'gen-img-btn primary';
      refreshBtn.textContent = '🔄 Refresh Live';
      refreshBtn.addEventListener('click', async () => {
        refreshBtn.disabled = true;
        refreshBtn.textContent = '⏳ Updating...';
        try {
          const fresh = await resolveLiveDataRequest(liveData.query);
          if (fresh) {
            const latestChats = getUserChats();
            const targetChatId = chatRef?.id || state.activeChatId;
            const targetChat = latestChats.find((c) => c.id === targetChatId);
            let savedMsgRef = msgRef;
            if (targetChat && Array.isArray(targetChat.messages)) {
              const prevText = msgRef?.text;
              const matchIdx = targetChat.messages.findIndex(
                (m) => m.role === 'ai' && (m === msgRef || (prevText && m.text === prevText))
              );
              if (matchIdx >= 0) {
                targetChat.messages[matchIdx].text = fresh.text;
                targetChat.messages[matchIdx].liveData = fresh.liveData || null;
                targetChat.updatedAt = Date.now();
                savedMsgRef = targetChat.messages[matchIdx];
                saveUserChats(latestChats);
              }
            }
            renderFinalAiBubble(bubble, fresh.text, fresh.liveData || null, targetChat || chatRef, savedMsgRef);
          }
        } finally {
          refreshBtn.disabled = false;
          refreshBtn.textContent = '🔄 Refresh Live';
        }
      });
      actions.appendChild(refreshBtn);
    }

    if (chartUrl) {
      const zoomBtn = document.createElement('button');
      zoomBtn.type = 'button';
      zoomBtn.className = 'gen-img-btn';
      zoomBtn.textContent = '🔍 Zoom Chart';
      zoomBtn.addEventListener('click', () =>
        openImageLightbox({
          dataUrl: chartUrl,
          title: liveData.chart.title || liveData.title || 'Live Data Chart',
          subject: liveData.kind || 'live-data',
        })
      );

      const dlBtn = document.createElement('a');
      dlBtn.className = 'gen-img-btn';
      dlBtn.href = chartUrl;
      dlBtn.download = `sri-live-${liveData.kind || 'analysis'}.png`;
      dlBtn.textContent = '⬇ Download Chart PNG';

      actions.appendChild(zoomBtn);
      actions.appendChild(dlBtn);
    }

    const studioBtn = document.createElement('button');
    studioBtn.type = 'button';
    studioBtn.className = 'gen-img-btn';
    studioBtn.textContent = '📊 Live Studio';
    studioBtn.addEventListener('click', () => openLiveDataModal(liveData.kind || 'gold'));
    actions.appendChild(studioBtn);

    card.appendChild(actions);
    bubble.appendChild(card);
  }

  const STUDY_ACRONYMS = new Set([
    'html', 'http', 'https', 'css', 'scss', 'sass', 'php', 'sql', 'dbms', 'rdbms',
    'jdbc', 'odbc', 'smtp', 'snmp', 'dhcp', 'icmp', 'csrf', 'xss', 'jwt', 'json',
    'yaml', 'toml', 'npm', 'npx', 'nvm', 'jdk', 'jre', 'jvm', 'gcc', 'gdb', 'ssh',
    'ssl', 'tls', 'ftp', 'sftp', 'rgb', 'hsl', 'cmyk', 'svg', 'png', 'jpg', 'jpeg',
    'gif', 'webp', 'pdf', 'csv', 'tsv', 'xlsx', 'docx', 'pptx', 'sqrt', 'cbrt',
    'log', 'ln', 'gcd', 'lcm', 'hcf', 'nth', 'mcq', 'cbse', 'icse', 'ncert', 'gk',
    'iq', 'si', 'ph', 'jee', 'neet', 'upsc', 'gate', 'oops', 'ctrl', 'cmd', 'url',
    'uri', 'api', 'gui', 'cli', 'cpu', 'gpu', 'ram', 'rom', 'ssd', 'hdd', 'alu',
    'os', 'ml', 'ai', 'nlp', 'llm', 'dna', 'rna', 'atp', 'tcp', 'udp', 'dns',
    'vpn', 'bios', 'uefi', 'mvc', 'mvvm', 'crud', 'rest', 'soap', 'regex', 'wasd',
    'stdin', 'stdout',
  ]);

  const STOP_STUDY_WORDS = new Set([
    'i', 'a', 'an', 'is', 'am', 'are', 'was', 'were', 'be', 'it', 'in', 'on', 'at',
    'to', 'of', 'for', 'the', 'and', 'or', 'my', 'me', 'you', 'your', 'we', 'this',
    'that', 'which', 'what', 'who', 'whom', 'when', 'where', 'why', 'how', 'tell',
    'about', 'as', 'by', 'from', 'with', 'into', 'does', 'do', 'did', 'has', 'have',
    'had', 'many', 'much', 'known', 'called', 'named', 'nicknamed', 'also', 'often',
    'commonly', 'usually', 'famously', 'explain', 'define', 'give', 'show', 'write',
    'make', 'please', 'pls', 'can', 'could', 'notes', 'summary', 'summarize',
    'simple', 'meaning', 'short',
  ]);

  const TYPE_ERROR_PREFIX = '### ⚠️ Type Error';

  function isTypeErrorReply(text) {
    return typeof text === 'string' && text.startsWith(TYPE_ERROR_PREFIX);
  }

  function formatTypeErrorReply(rawPrompt, detail) {
    const safeSnippet = rawPrompt.trim().replace(/[`\n\r]+/g, ' ').slice(0, 80);
    return (
      `${TYPE_ERROR_PREFIX}\n\n` +
      `${detail || `Type Error: **"${safeSnippet}"** looks like a typing mistake or unrecognized text.`}\n\n` +
      `- Please check your spelling and enter a clear study question, topic, or math problem.\n` +
      `- Examples: \`Explain photosynthesis\`, \`explain Newton's laws\`, or \`solve 2x + 5 = 15\`.`
    );
  }

  function scoreGibberishWord(rawWord) {
    if (!rawWord || rawWord.length < 3) return 0;
    if (rawWord === rawWord.toUpperCase() && rawWord.length <= 6) return 0;

    const w = rawWord.toLowerCase();
    if (STUDY_ACRONYMS.has(w)) return 0;

    let score = 0;

    if (/(.)\1{2,}/.test(w)) score += 3;

    if (
      /(?:asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm|lkjh|kjhg|jhgf|hgfd|gfds|fdsa|mnbv|nbvc|bvcx|vcxz|poiu|oiuy|iuyt|uytr|ytre|rewq|qazw|wsxe|edcr)/.test(
        w
      )
    ) {
      score += 4;
    }

    const vowels = (w.match(/[aeiouy]/g) || []).length;
    if (w.length >= 4 && vowels === 0) {
      score += 3;
    } else if (w.length >= 10 && (vowels / w.length < 0.18 || (vowels === 1 && w.length >= 10))) {
      score += 3;
    }

    const rareBigrams =
      w.match(
        /(?:jq|qj|qz|zq|qx|xq|jx|xj|zx|xz|vx|xv|jv|vj|jz|zj|jw|wj|fj|jf|jc|cj|jn|qf|fq|qk|kq|qg|gq|qv|vq|qp|pq|fz|zf|vf|fv|cfn|jnc|fjnc)/g
      ) || [];
    if (rareBigrams.length > 0) {
      score += Math.min(6, rareBigrams.length * 2);
    }

    const consonantRuns = w.match(/[^aeiouy]{4,}/g) || [];
    for (const run of consonantRuns) {
      if (
        !/(?:str|scr|spr|spl|thr|shr|nch|tch|ght|nth|rth|lth|rst|nst|mph|psych|xpl|nstr|cstr|rstr|pts|cts|sts|nds|ngs|mps|lps|rld|sch|chr|phr|ghts|ngths)/.test(
          w
        )
      ) {
        score += 3;
        break;
      }
      if (run.length >= 6) {
        score += 2;
        break;
      }
    }

    return score;
  }

  const CODE_REFUSAL_TEXT = 'Sorry, I cannot help. I can only help for studying.';
  const CODE_REFUSAL_REPLY = `> **${CODE_REFUSAL_TEXT}**`;
  const CODE_FILE_EXTS =
    /\.(?:py|js|mjs|cjs|ts|tsx|jsx|html|htm|css|scss|java|c|cpp|h|hpp|cs|go|rs|php|sql|sh|ps1)$/i;
  const SAFE_STUDY_CODE_PHRASE_RE =
    /\b(?:genetic\s+code|morse\s+code|zip\s+code|pin\s+code|postal\s+code|area\s+code|country\s+code|dialing\s+code|dialling\s+code|dress\s+code|bar\s*code|qr\s+code|ascii\s+code|unicode|gray\s+code|bcd\s+code|binary\s+code|error[- ]correcting\s+code|hamming\s+code|huffman\s+code|caesar\s+code|cipher\s+code|code\s+of\s+(?:conduct|ethics|laws?|hammurabi|napoleon|civil\s+procedure)|civil\s+code|penal\s+code|tax\s+code|building\s+code|secret\s+code)\b/gi;

  function isCodeRefusalReply(text) {
    return typeof text === 'string' && text.includes(CODE_REFUSAL_TEXT);
  }

  /**
   * Detect coding or programming requests and refuse cleanly so Sri Study AI stays focused on studying.
   */
  function getCodeRefusalReply(userPrompt, attachments = []) {
    if (Array.isArray(attachments) && attachments.some((f) => CODE_FILE_EXTS.test(f?.name || ''))) {
      return CODE_REFUSAL_REPLY;
    }

    if (state.activeMode === 'code') state.activeMode = 'general';

    const raw = (userPrompt || '').trim();
    if (!raw) return null;

    const withoutUrls = raw.replace(/(?:https?|file):\/\/\S+/gi, (uri) =>
      CODE_FILE_EXTS.test(uri) ? ' code ' : ' '
    );
    const scrubbed = withoutUrls.replace(SAFE_STUDY_CODE_PHRASE_RE, ' ');

    if (
      /```/.test(raw) ||
      /<\/?(?:html|head|body|div|span|script|style|button|input|form|table|h1|h2|p|a)\b[^>]*>/i.test(raw) ||
      /\b(?:console\.log|document\.getElementById|document\.querySelector|System\.out\.println|printf\s*\(|scanf\s*\(|using\s+namespace\s+std|def\s+[A-Za-z_]\w*\s*\(|function\s+[A-Za-z_]\w*\s*\(|(?:const|let|var)\s+[A-Za-z_]\w*\s*=|public\s+(?:static\s+void\s+main|class)\b|SELECT\s+.+\s+FROM\b|CREATE\s+TABLE\b)/i.test(
        raw
      ) ||
      /#include\s*</i.test(raw)
    ) {
      return CODE_REFUSAL_REPLY;
    }

    const hasCodingRequest =
      /\b(?:code|coding|coder|codebase|pseudocode|programming|programmer|debug|debugging|compiler|syntax\s+error|runtime\s+error|vs\s*code|vscode|github)\b/i.test(
        scrubbed
      ) ||
      /\b(?:write|create|make|give|build|generate|fix|debug|explain|run|execute)\s+(?:a\s+|an\s+|the\s+|me\s+)?(?:source\s+)?(?:code|program|coding|script|html|css|js|python|java)\b/i.test(
        scrubbed
      ) ||
      /\b(?:computer|c|c\+\+|java|python|html|javascript|js|shell|bash|powershell)\s+program\b/i.test(scrubbed) ||
      /\b(?:python|javascript|js|typescript|ecmascript|html|html5|css|css3|tailwind|bootstrap|react|reactjs|next\.js|nextjs|angular|vue|vuejs|node\.js|nodejs|express|django|flask|fastapi|java|spring\s+boot|kotlin|swift|flutter|dart|cpp|csharp|golang|rust|php|laravel|ruby|rails|perl|sql|mysql|postgresql|mongodb|sqlite|bash|powershell|jquery|regex)\b/i.test(
        scrubbed
      ) ||
      /(?:\bc\+\+|\bc#)(?=\s|$|[?!.,:;])/i.test(scrubbed) ||
      /\bc\s+(?:language|coding|program|programming|loops?|pointers?|arrays?|structures?)\b/i.test(scrubbed) ||
      /\b(?:in|using)\s+c\b(?:\s+(?:language|program))?[?!.\s]*$/i.test(scrubbed) ||
      /\b(?:for|while|do-?while)\s+loops?\b|\bif[- ]else\b|\btry[- ]catch\b/i.test(scrubbed);

    return hasCodingRequest ? CODE_REFUSAL_REPLY : null;
  }

  function getIdentityReply(userPrompt) {
    const trimmed = (userPrompt || '').trim();
    if (!trimmed || trimmed.length > 60) return null;
    if (
      /^(?:(?:hi|hey|hello)\s*,?\s*)?(?:who\s+are(?:\s+you)?|who\s+r\s+(?:you|u)|hu\s+r\s+u|what(?:'s|\s+is)\s+your\s+name|tell\s+me\s+(?:your\s+name|who\s+(?:you\s+are|are\s+you)))(?:\s+(?:ai|assistant|bot))?[?!.,\s]*$/i.test(
        trimmed
      )
    ) {
      return IDENTITY_REPLY_TEXT;
    }
    return null;
  }

  function getGreetingReply(userPrompt, displayName) {
    const identityHit = getIdentityReply(userPrompt);
    if (identityHit) return identityHit;

    const trimmed = (userPrompt || '').trim();
    if (!trimmed || trimmed.length >= 55) return null;
    const lower = trimmed.toLowerCase();
    const isGreeting =
      /^(?:h+i+|hai+|he+y+|h+e+l+o+|good\s+(?:morning|afternoon|evening)|how\s+are\s+you)(?:\s+(?:there|ai|friend|bro|mate|guys|sri))?[!.,\s]*$/i.test(
        lower
      );
    const isThanks = /^(?:thanks|thank\s+you|thx|tq)(?:\s+(?:so\s+much|a\s+lot|bro|ai))?[!.,\s]*$/i.test(lower);
    const student = displayName || 'Sri';

    if (isThanks) {
      return `You're welcome, **${student}**! How else can I help you today? 😊`;
    }
    if (!isGreeting) return null;

    return (
      `Hi **${student}**! **How can I help you today?** 😊\n\n` +
      `Ask me anything for your studies:\n` +
      `- **Math & Formulas:** \`solve x^2 - 5x + 6 = 0\`, \`100 c to f\`, \`area of circle radius 7\`\n` +
      `- **Concepts & Definitions:** \`explain photosynthesis\`, \`define ephemeral\`, \`compare mitosis and meiosis\`\n` +
      `- **Files (up to 500 MB):** Upload notes, CSV, images, or PDFs using the upload icon to ask questions about them!`
    );
  }

  /**
   * Detect typing mistakes or keyboard-mash gibberish (e.g., "hejncinecfnejc efjnc").
   */
  function detectTypingError(rawPrompt) {
    const trimmed = rawPrompt.trim();
    if (!trimmed) return null;

    if (getGreetingReply(trimmed, state.currentUser || 'Sri')) return null;

    if (trySolveMathOrAlgebra(trimmed)) return null;

    if (isLiveDataQuery(trimmed)) return null;

    if (!/[A-Za-z0-9]/.test(trimmed)) {
      return formatTypeErrorReply(trimmed, 'Type Error: please enter words or numbers instead of symbols only.');
    }

    if (/https?:\/\/|[={}();<>+*\/^\\|`~]/.test(trimmed)) return null;
    if (/[^\u0000-\u024F\s.,?!'"-:;()0-9]/.test(trimmed)) return null;

    const words = trimmed.match(/[A-Za-z]+/g) || [];
    if (words.length === 0) return null;

    const meaningful = words.filter((w) => w.length >= 3 && !STOP_STUDY_WORDS.has(w.toLowerCase()));
    if (meaningful.length === 0) {
      const repeatedShort = words.some((w) => w.length >= 3 && /(.)\1{2,}/i.test(w));
      return repeatedShort ? formatTypeErrorReply(trimmed) : null;
    }

    let maxScore = 0;
    let flaggedCount = 0;
    for (const w of meaningful) {
      const s = scoreGibberishWord(w);
      if (s > maxScore) maxScore = s;
      if (s >= 3) flaggedCount += 1;
    }

    const flaggedRatio = meaningful.length > 0 ? flaggedCount / meaningful.length : 0;
    if ((flaggedCount === meaningful.length && flaggedCount > 0) || (flaggedRatio >= 0.5 && maxScore >= 4)) {
      return formatTypeErrorReply(trimmed);
    }

    return null;
  }

  function stemWord(raw) {
    const w = raw.toLowerCase();
    if (w.length <= 3) return w;
    return w
      .replace(/ies$/, 'y')
      .replace(/ied$/, 'y')
      .replace(/(?:ation|ments?|ness)$/, (m) => (w.length - m.length >= 3 ? '' : m))
      .replace(/(?:ing|ed|es)$/, (m) => (w.length - m.length >= 3 ? '' : m))
      .replace(/s$/, (m) => (w.length > 4 && !w.endsWith('ss') ? '' : m));
  }

  function extractQueryKeywords(userPrompt) {
    const rawTokens = userPrompt.toLowerCase().match(/[a-z0-9_]+/g) || [];
    const ignored = new Set([
      'file', 'files', 'attached', 'attachment', 'document', 'documents', 'notes',
      'text', 'code', 'pdf', 'csv', 'json', 'analyze', 'analyse', 'summarize',
      'summary', 'read', 'check', 'explain', 'tell', 'please', 'content', 'contents',
    ]);
    const keywords = [...new Set(rawTokens.filter((w) => w.length >= 2 && !STOP_STUDY_WORDS.has(w) && !ignored.has(w)))];
    const stems = [...new Set(keywords.map(stemWord))];
    return { keywords, stems };
  }

  function splitCsvLine(line, delim) {
    if (delim === '\t') return line.split('\t').map((c) => c.trim());
    const cells = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delim && !inQuotes) {
        cells.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    cells.push(cur.trim());
    return cells;
  }

  function analyzeStructuredDataFile(file, userPrompt, keywords, stems, isSummaryAsk) {
    const lowName = file.name.toLowerCase();

    if (lowName.endsWith('.json')) {
      let parsed;
      try {
        parsed = JSON.parse(file.textContent);
      } catch (err) {
        return (
          `#### 📄 ${file.name} *(JSON Analysis)*\n\n` +
          `- **JSON Syntax Issue:** \`${err.message}\`\n` +
          `- Tip: Check for missing commas, quotes, or brackets near the reported position.`
        );
      }

      const entries = [];
      const walk = (node, path) => {
        if (entries.length >= 300) return;
        if (Array.isArray(node)) {
          node.slice(0, 40).forEach((item, idx) => walk(item, `${path}[${idx}]`));
        } else if (node && typeof node === 'object') {
          for (const [k, v] of Object.entries(node)) {
            walk(v, path ? `${path}.${k}` : k);
          }
        } else {
          entries.push({ path: path || 'value', val: String(node) });
        }
      };
      walk(parsed, '');

      const isArr = Array.isArray(parsed);
      const topKeys = isArr
        ? parsed[0] && typeof parsed[0] === 'object'
          ? Object.keys(parsed[0]).slice(0, 8)
          : []
        : parsed && typeof parsed === 'object'
        ? Object.keys(parsed).slice(0, 10)
        : [];
      const schemaLine = isArr
        ? `Array with **${parsed.length}** item(s)${topKeys.length ? ` • Fields: \`${topKeys.join('`, `')}\`` : ''}`
        : `Object with **${topKeys.length}** top key(s)${topKeys.length ? `: \`${topKeys.join('`, `')}\`` : ''}`;

      if (!isSummaryAsk) {
        const matches = entries
          .map((e) => {
            const hay = `${e.path} ${e.val}`.toLowerCase();
            let score = 0;
            for (const kw of keywords) if (hay.includes(kw)) score += 2;
            for (const st of stems) if (hay.includes(st)) score += 1;
            return { ...e, score };
          })
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 6);

        if (matches.length > 0) {
          const list = matches.map((m) => `- **\`${m.path}\`:** ${m.val.slice(0, 140)}`).join('\n');
          return `#### 📊 ${file.name} *(JSON Lookup)*\n\n- **Structure:** ${schemaLine}\n\n**Exact Matching Entries:**\n${list}`;
        }
      }

      const preview = entries.slice(0, 6).map((e) => `- **\`${e.path}\`:** ${e.val.slice(0, 120)}`).join('\n');
      return `#### 📊 ${file.name} *(Valid JSON)*\n\n- **Structure:** ${schemaLine}\n\n**Key Entries:**\n${preview || '*(Empty JSON value)*'}`;
    }

    // CSV / TSV analysis
    const delim = lowName.endsWith('.tsv') ? '\t' : ',';
    const rawRows = file.textContent.split(/\r?\n/).filter((r) => r.trim().length > 0);
    if (rawRows.length === 0) return `#### 📊 ${file.name}\n*(This table file is empty.)*`;

    const headers = splitCsvLine(rawRows[0], delim);
    const dataRows = rawRows.slice(1).map((line, idx) => ({ rowNum: idx + 2, cells: splitCsvLine(line, delim) }));

    const numericStats = [];
    headers.forEach((colName, colIdx) => {
      const nums = dataRows
        .map((r) => (r.cells[colIdx] ?? '').trim())
        .filter((cell) => cell !== '' && Number.isFinite(Number(cell)))
        .map(Number);
      if (nums.length >= 2 && nums.length >= dataRows.length * 0.5) {
        const sum = nums.reduce((a, b) => a + b, 0);
        const min = Math.min(...nums);
        const max = Math.max(...nums);
        const avg = sum / nums.length;
        numericStats.push(
          `- **${colName || `Column ${colIdx + 1}`}:** avg \`${avg.toFixed(2)}\`, min \`${min}\`, max \`${max}\`, sum \`${Number(sum.toFixed(2))}\``
        );
      }
    });

    const headerSummary =
      `#### 📊 ${file.name} *(${dataRows.length} data row(s) • ${headers.length} columns)*\n\n` +
      `- **Columns:** \`${headers.slice(0, 10).join('`, `')}\``;

    if (!isSummaryAsk) {
      const ranked = dataRows
        .map((r) => {
          const rowText = r.cells.join(' ').toLowerCase();
          let score = 0;
          for (const kw of keywords) if (rowText.includes(kw)) score += 2;
          for (const st of stems) if (rowText.includes(st)) score += 1;
          return { ...r, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      if (ranked.length > 0) {
        const formatted = ranked
          .map((r) => `- **Row ${r.rowNum}:** ${headers.map((h, i) => `${h || `C${i + 1}`}=${r.cells[i] ?? ''}`).join(' | ')}`)
          .join('\n');
        const statsBlock = numericStats.length ? `\n\n**Column Statistics:**\n${numericStats.join('\n')}` : '';
        return `${headerSummary}\n\n**Matching Rows:**\n${formatted}${statsBlock}`;
      }
    }

    const sampleRows = dataRows
      .slice(0, 4)
      .map((r) => `- **Row ${r.rowNum}:** ${headers.map((h, i) => `${h || `C${i + 1}`}=${r.cells[i] ?? ''}`).join(' | ')}`)
      .join('\n');
    const statsBlock = numericStats.length ? `\n\n**Numeric Column Summary:**\n${numericStats.join('\n')}` : '';
    return `${headerSummary}${statsBlock}\n\n**Sample Rows:**\n${sampleRows || '*(No data rows.)*'}`;
  }

  function analyzeCodeFile(file, userPrompt, keywords, stems, isSummaryAsk) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const lines = file.textContent.split(/\r?\n/);
    const nonEmptyCount = lines.filter((l) => l.trim().length > 0).length;

    const defs = [];
    const imports = [];
    const todos = [];
    const stack = [];
    const pairs = { '(': ')', '{': '}', '[': ']' };
    const closers = { ')': '(', '}': '{', ']': '[' };
    let bracketIssue = '';

    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx];
      const trimmed = line.trim();
      const lineNo = idx + 1;

      if (/^(?:import\s|from\s+\S+\s+import|#include\s|using\s)/.test(trimmed) || /\brequire\s*\(/.test(trimmed)) {
        imports.push(trimmed.slice(0, 90));
      }
      if (/\b(?:TODO|FIXME|BUG)\b/i.test(trimmed)) {
        todos.push(`Line ${lineNo}: ${trimmed.slice(0, 80)}`);
      }
      if (
        /^(?:export\s+)?(?:async\s+)?(?:function\s+\w+|class\s+\w+|def\s+\w+|const\s+\w+\s*=\s*(?:async\s*)?\(|CREATE\s+TABLE\s+\w+)/i.test(
          trimmed
        )
      ) {
        defs.push(`Line ${lineNo}: \`${trimmed.slice(0, 75)}\``);
      }

      if (!['html', 'htm', 'md', 'xml'].includes(ext) && !trimmed.startsWith('//') && !trimmed.startsWith('#')) {
        let inQuote = '';
        for (let ci = 0; ci < line.length; ci += 1) {
          const ch = line[ci];
          if (inQuote) {
            if (ch === '\\') {
              ci += 1;
            } else if (ch === inQuote) {
              inQuote = '';
            }
            continue;
          }
          if (ch === '"' || ch === "'" || ch === '`') {
            inQuote = ch;
            continue;
          }
          if (ch === '/' && line[ci + 1] === '/') break;
          if (pairs[ch]) stack.push({ ch, lineNo });
          else if (closers[ch]) {
            const top = stack[stack.length - 1];
            if (!top || top.ch !== closers[ch]) {
              if (!bracketIssue) bracketIssue = `Unexpected \`${ch}\` near line ${lineNo}`;
            } else {
              stack.pop();
            }
          }
        }
      }
    }
    if (!bracketIssue && stack.length > 0) {
      const unclosed = stack[stack.length - 1];
      bracketIssue = `Unclosed \`${unclosed.ch}\` opened at line ${unclosed.lineNo}`;
    }

    const header = `#### 💻 ${file.name} *(${ext.toUpperCase()} Code • ${nonEmptyCount} code/comment lines)*`;
    const diagnostics = [
      `- **Structure:** ${defs.length} function/class definition(s), ${imports.length} import(s)`,
      !['html', 'htm', 'xml'].includes(ext)
        ? `- **Bracket Check:** ${bracketIssue ? `⚠️ ${bracketIssue}` : '✓ Brackets balanced'}`
        : null,
      todos.length > 0 ? `- **Notes/TODOs:** ${todos.slice(0, 3).join(' • ')}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (!isSummaryAsk) {
      const ranked = lines
        .map((line, i) => {
          const low = line.toLowerCase();
          if (!low.trim()) return { idx: i, score: 0 };
          let score = 0;
          for (const kw of keywords) if (low.includes(kw)) score += kw.length >= 5 ? 3 : 2;
          for (const st of stems) if (low.includes(st)) score += 1;
          if (/function|def |class |return |SELECT |CREATE /i.test(line)) score += 0.5;
          return { idx: i, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      if (ranked.length > 0) {
        const snippets = ranked
          .map((r) => {
            const start = Math.max(0, r.idx - 1);
            const end = Math.min(lines.length - 1, r.idx + 1);
            const sliceText = lines
              .slice(start, end + 1)
              .map((l, k) => `${start + k + 1}: ${l}`)
              .join('\n');
            return `\`\`\`${ext}\n${sliceText}\n\`\`\``;
          })
          .join('\n');
        return `${header}\n${diagnostics}\n\n**Relevant Code Section(s):**\n${snippets}`;
      }
    }

    const defBlock = defs.length > 0 ? `\n\n**Main Definitions:**\n${defs.slice(0, 8).map((d) => `- ${d}`).join('\n')}` : '';
    const impBlock = imports.length > 0 ? `\n\n**Imports / Dependencies:** \`${imports.slice(0, 6).join('`, `')}\`` : '';
    return `${header}\n${diagnostics}${defBlock}${impBlock}`;
  }

  function splitCleanSentences(text) {
    const matches = String(text || '').match(/(?:[^.!?]|\.(?=\d))+(?:[.!?]+|$)/g);
    if (!matches) return text ? [String(text).trim()] : [];
    return matches.map((s) => s.trim()).filter(Boolean);
  }

  function extractStudyUnits(text) {
    const rawLines = text.split(/\r?\n/);
    const units = [];
    const headings = [];
    let currentHeading = '';
    let paraLines = [];
    let paraStartLine = 1;

    const flushParagraph = () => {
      if (paraLines.length === 0) return;
      const joined = paraLines.join(' ').replace(/\s+/g, ' ').trim();
      if (joined) {
        const sentences = splitCleanSentences(joined);
        for (const clean of sentences) {
          if (clean.length >= 4) {
            units.push({ line: paraStartLine, text: clean, heading: currentHeading, isHeading: false });
          }
        }
      }
      paraLines = [];
    };

    for (let i = 0; i < rawLines.length; i += 1) {
      const lineNo = i + 1;
      const trimmed = rawLines[i]
        .replace(/---\s*Page\s*\d+\s*---/gi, ' ')
        .trim();
      if (!trimmed) {
        flushParagraph();
        continue;
      }
      const mdHeading = trimmed.match(/^#{1,4}\s+(.+)/);
      if (mdHeading) {
        flushParagraph();
        currentHeading = mdHeading[1].trim();
        headings.push({ line: lineNo, text: currentHeading });
        units.push({ line: lineNo, text: currentHeading, heading: currentHeading, isHeading: true });
        continue;
      }
      if (/^(?:[-*•]|\d+[.)])\s+/.test(trimmed)) {
        flushParagraph();
        const bulletText = trimmed.replace(/^(?:[-*•]|\d+[.)])\s+/, '').trim();
        if (bulletText.length >= 3) {
          units.push({ line: lineNo, text: bulletText, heading: currentHeading, isHeading: false });
        }
        continue;
      }
      if (paraLines.length === 0) paraStartLine = lineNo;
      paraLines.push(trimmed);
    }
    flushParagraph();

    return { units, headings };
  }

  function scoreSentenceCoherence(text) {
    const tokens = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return -3;
    const validWords = tokens.filter((t) => /^[A-Za-z]{2,}[.,;:?!()'"-]*$/.test(t)).length;
    const ratio = validWords / tokens.length;
    let bonus = 0;
    if (ratio >= 0.65) bonus += 2.2;
    else if (ratio < 0.42) bonus -= 3;
    if (/[|\\~`]{2,}|\[[^\]]{0,3}$/.test(text)) bonus -= 2.5;
    if (tokens.length >= 6 && /\b(?:is an?|is the|are|called|defined as|means|refers to|consists|produces|equals|denoted by|formula)\b/i.test(text)) {
      bonus += 2.4;
    }
    if (tokens.length <= 4 && !/[.!?=]$/.test(text)) bonus -= 1.2;
    return bonus;
  }

  const COMMON_ENGLISH_STUDY_WORDS = new Set([
    'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'a', 'an', 'of', 'in', 'to', 'and', 'or',
    'for', 'with', 'by', 'from', 'on', 'at', 'as', 'that', 'this', 'these', 'those', 'which', 'who',
    'what', 'when', 'where', 'how', 'why', 'has', 'have', 'had', 'can', 'will', 'not', 'it', 'its',
    'into', 'called', 'equals', 'formula', 'equation', 'function', 'law', 'theorem', 'system',
    'states', 'converts', 'between', 'order', 'matrix', 'matrices', 'row', 'rows', 'column', 'columns',
    'value', 'energy', 'mass', 'cell', 'cells', 'water', 'number', 'numbers', 'every', 'square',
  ]);

  function isHandwrittenOrGarbledOcr(text) {
    const rawTokens = String(text || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (rawTokens.length < 18) return false;

    let glitchCount = 0;
    let commonHits = 0;
    const allowedSingleLetters = new Set(['a', 'i', 'm', 'n', 'x', 'y', 'z', 'k', 'r', 'v', 's', 't', 'c']);
    const allowedMixedTokens = new Set(['H2O', 'CO2', 'O2', 'N2', '2D', '3D', '1NF', '2NF', '3NF', 'McGraw', 'LaTeX']);

    for (const rawTok of rawTokens) {
      const clean = rawTok.replace(/^[("'[{]+|[.,;:?!)"'\]}]+$/g, '');
      if (!clean) continue;
      const low = clean.toLowerCase();
      if (COMMON_ENGLISH_STUDY_WORDS.has(low)) {
        commonHits += 1;
        continue;
      }
      if (allowedMixedTokens.has(clean)) continue;
      if (/[a-z][A-Z]/.test(clean)) {
        glitchCount += 1;
        continue;
      }
      if (/^(?:0[A-Za-z]|[A-Za-z]\d+[A-Za-z]|\d+[A-Za-z]{1,2})$/.test(clean) && !/^(?:\d+(?:st|nd|rd|th|kg|km|cm|mm|mg|ms|hz|v|w)|x\d+|a\d+)$/i.test(clean)) {
        glitchCount += 1;
        continue;
      }
      if (/^(?:qn|och|pn|ev|ia|oi|coed|oo|od|fxo|madina|moadrin|matis|calulus|indvoducdion|angalos|ooange|aterg|sguars|towa)$/i.test(clean)) {
        glitchCount += 1.5;
        continue;
      }
      if (clean.length === 1 && /[A-Za-z]/.test(clean) && !allowedSingleLetters.has(low) && !/^[A-Z]$/.test(clean)) {
        glitchCount += 0.8;
      }
    }

    const glitchRatio = glitchCount / rawTokens.length;
    const commonRatio = commonHits / rawTokens.length;
    return glitchRatio >= 0.045 || commonRatio < 0.14;
  }

  function analyzeProseStudyFile(file, userPrompt, keywords, stems, isSummaryAsk) {
    const cleanedSource = file.ocrExtracted ? cleanOcrExtractedText(file.textContent) : file.textContent;
    if (file.ocrExtracted && isHandwrittenOrGarbledOcr(cleanedSource)) {
      file.garbledHandwriting = true;
      return '';
    }

    const { units, headings } = extractStudyUnits(cleanedSource);
    if (units.length === 0) {
      return `> No readable sentences found in \`${file.name}\`.`;
    }

    const qLow = userPrompt.toLowerCase();

    if (!isSummaryAsk) {
      const wantsWhy = /\b(?:why|reason|cause|because)\b/.test(qLow);
      const wantsHow = /\b(?:how|process|steps|method|works)\b/.test(qLow);
      const wantsWhen = /\b(?:when|year|date|century|time)\b/.test(qLow);
      const wantsDef = /\b(?:what\s+is|define|definition|meaning|refers)\b/.test(qLow);
      const wantsEx = /\b(?:example|examples|instance|types)\b/.test(qLow);

      const ranked = units
        .map((u, idx) => {
          const low = u.text.toLowerCase();
          let score = 0;
          let matchedKeywords = 0;
          for (let k = 0; k < keywords.length; k += 1) {
            const kw = keywords[k];
            const st = stems[k];
            if (low.includes(kw)) {
              score += kw.length >= 6 ? 4 : 3;
              matchedKeywords += 1;
            } else if (st && low.includes(st)) {
              score += 2;
              matchedKeywords += 1;
            }
          }
          if (keywords.length >= 2 && low.includes(keywords.join(' '))) score += 4;
          if (u.heading && keywords.some((kw) => u.heading.toLowerCase().includes(kw))) score += 1.5;
          if (matchedKeywords > 0) {
            score += scoreSentenceCoherence(u.text);
            if (wantsWhy && /\b(?:because|due to|since|cause|leads to|result)\b/.test(low)) score += 2.5;
            if (wantsHow && /\b(?:by |using|through|process|step|stage|first|then|convert)\b/.test(low)) score += 2.5;
            if (wantsWhen && /\b(?:\d{3,4}|century|year|during|after|before)\b/.test(low)) score += 2.5;
            if (wantsDef && /\b(?:is an?|is the|refers to|means|defined as|called|process)\b/.test(low)) score += 2.5;
            if (wantsEx && /\b(?:example|such as|including|for instance|e\.g\.)\b/.test(low)) score += 2.5;
            if (u.isHeading) score -= 0.5;
          }
          return { ...u, idx, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score);

      if (ranked.length > 0) {
        const best = ranked[0];
        let answerText = best.text;
        let mergedNextIdx = -1;
        const nextUnit = units[best.idx + 1];
        if (
          nextUnit &&
          !nextUnit.isHeading &&
          !/[.!?]$/.test(answerText) &&
          answerText.length < 115
        ) {
          answerText = `${answerText} ${nextUnit.text}`;
          mergedNextIdx = best.idx + 1;
        }

        const supporting = ranked
          .slice(1, 4)
          .filter((r) => r.idx !== mergedNextIdx && r.text !== best.text && scoreSentenceCoherence(r.text) > -1)
          .slice(0, 2);

        if (state.activeMode === 'flashcards' || state.activeMode === 'quiz') {
          const items = [{ text: answerText }, ...supporting]
            .slice(0, 3)
            .map((r, i) => `- **Point ${i + 1}:** ${r.text}`)
            .join('\n');
          return items;
        }

        const extraBlock =
          supporting.length > 0 && answerText.length < 120
            ? `\n\n${supporting.map((s) => `- ${s.text}`).join('\n')}`
            : '';
        return `> ${answerText}${extraBlock}`;
      }
    }

    // Whole-document extractive summary (concise, answer-only)
    const freqMap = Object.create(null);
    for (const u of units) {
      for (const tok of u.text.toLowerCase().match(/[a-z0-9]{3,}/g) || []) {
        if (!STOP_STUDY_WORDS.has(tok)) freqMap[tok] = (freqMap[tok] || 0) + 1;
      }
    }

    const scoredUnits = units
      .filter((u) => (!u.isHeading || units.length <= 5) && scoreSentenceCoherence(u.text) > -2)
      .map((u, idx) => {
        const toks = [...new Set((u.text.toLowerCase().match(/[a-z0-9]{3,}/g) || []).filter((t) => !STOP_STUDY_WORDS.has(t)))];
        let importance =
          toks.reduce((sum, t) => sum + (freqMap[t] || 0), 0) / Math.max(3, Math.sqrt(toks.length + 1)) +
          scoreSentenceCoherence(u.text);
        if (idx === 0) importance += 1;
        if (/\b(?:important|key|main|conclusion|summary|result|formula|defined as|called)\b/i.test(u.text)) importance += 1.5;
        return { ...u, idx, importance };
      })
      .sort((a, b) => b.importance - a.importance)
      .slice(0, 5)
      .sort((a, b) => a.idx - b.idx);

    const safeUnits = scoredUnits.length > 0 ? scoredUnits : units.slice(0, 4);

    if (state.activeMode === 'quiz') {
      return safeUnits
        .slice(0, 4)
        .map((u, i) => `${i + 1}. Explain or recall: *"${u.text.slice(0, 120)}"*`)
        .join('\n');
    }

    const mainSummary = safeUnits[0]?.text || '';
    const extraBullets = safeUnits.slice(1).map((u) => `- ${u.text}`).join('\n');
    return `> ${mainSummary}${extraBullets ? `\n\n${extraBullets}` : ''}`;
  }

  function answerQuestionFromFiles(userPrompt, attachments) {
    const readableFiles = attachments.filter((a) => a.textContent && a.textContent.trim().length > 0);
    const nonTextFiles = attachments.filter((a) => !a.textContent || a.textContent.trim().length === 0);

    if (readableFiles.length === 0) {
      const names = nonTextFiles.map((f) => `\`${f.name}\` (${f.kind.toUpperCase()})`).join(', ');
      const hasOversizedBinary = nonTextFiles.some((f) => f.tooLargeForInline);
      const blockedByFileUrl = nonTextFiles.some((f) => f.ocrBlockedOnFileProtocol);
      return (
        `### 📎 Attached File: ${names}\n\n` +
        (hasOversizedBinary
          ? `This binary image/PDF is over Gemini's **20 MB inline limit**, and contains no embedded extractable text (scanned PDF or image).\n\n`
          : blockedByFileUrl
          ? `This file contains **scanned/image pages** with no embedded text layer, and Chrome blocks built-in free OCR workers when opened directly via \`file:///\`.\n\n`
          : `No embedded text was found in this file (images or scanned PDFs need OCR or a vision AI model to read pixel contents).\n\n`) +
        (blockedByFileUrl
          ? `- **Free Built-In OCR (No API Key, No VS Code Extensions):** Double-click **Start-Sri-Study-AI.bat** in \`student-study-ai\` (opens \`http://127.0.0.1:5522\`) or use **VS Code Live Server**, then upload this PDF again — built-in OCR scans image pages automatically!\n`
          : '') +
        `- **To analyze images or scanned PDFs up to 20 MB:** Open **⚙ API Key** and select **Google Gemini**, **Groq (Llama 4 Scout Vision)**, or **OpenRouter**.\n` +
        `- **For instant analysis offline (up to 500 MB):** Upload text-based PDFs (like \`sample-study-notes.pdf\`), \`.txt\`, \`.md\`, \`.csv\`, or \`.json\` study notes.`
      );
    }

    if (readableFiles.some((file) => CODE_FILE_EXTS.test(file?.name || ''))) {
      return CODE_REFUSAL_REPLY;
    }

    const { keywords, stems } = extractQueryKeywords(userPrompt);
    const isSummaryAsk =
      keywords.length === 0 ||
      /\b(?:summarize|summary|overview|explain|analyze|analyse|main points|key points|highlights|all|topics|check|review)\b/i.test(userPrompt);

    const sections = readableFiles
      .map((file) => {
        const lowName = file.name.toLowerCase();
        if (/\.(?:csv|tsv|json)$/.test(lowName)) {
          return analyzeStructuredDataFile(file, userPrompt, keywords, stems, isSummaryAsk);
        }
        return analyzeProseStudyFile(file, userPrompt, keywords, stems, isSummaryAsk);
      })
      .filter(Boolean);

    if (sections.length === 0) {
      return '';
    }

    if (nonTextFiles.length > 0) {
      sections.push(
        `> ℹ️ Also attached: ${nonTextFiles.map((f) => `\`${f.name}\``).join(', ')} *(no readable text extracted locally; switch to a Vision AI model in **⚙ API Key** to read pixels)*.`
      );
    }

    return sections.join('\n\n');
  }

  function extractBigQuestionPlan(rawPrompt) {
    const trimmed = rawPrompt.trim();
    const isCompare = /\b(?:compare|comparison|difference\s+between|differentiate|distinguish\s+between|vs\.?|versus)\b/i.test(trimmed);
    const isDirectFactQuestion = /^(?:which|what|who|where|when|how\s+many|name)\b/i.test(trimmed);
    const allowMedia = /\b(?:film|movie|song|album|music|novel|book|video\s+game|tv\s+series|show|band|actor|actress|singer|comics|character)\b/i.test(
      trimmed
    );
    const fillerRe =
      /\b(?:write\s+(?:a|an|me)?\s*(?:big|long|detailed|short|full)?\s*(?:essay|answer|notes|paragraph|report|explanation)?\s*(?:on|about)?|explain\s+(?:in\s+detail|clearly|briefly|simply|about)?|give\s+me\s+(?:a|an)?\s*(?:detailed|long|big|complete|full)?\s*(?:explanation|answer|notes|summary)?\s*(?:of|on|about)?|what\s+(?:is|are|was|were)\s+(?:the\s+)?|which\s+(?:one\s+)?(?:is|are|was|were)\s+(?:the\s+)?|how\s+(?:does|do|did)\s+|why\s+(?:does|do|did|is|are)\s+|(?:commonly|often|famously|usually|also)?\s*(?:known\s+as|called|named|nicknamed)\s+|with\s+examples?|in\s+detail|for\s+(?:students|my\s+exam|exams|\d+\s+marks)|step\s+by\s+step|as\s+a\s+student|please|could\s+you|can\s+you|tell\s+me\s+about)\b/gi;

    const cleaned = trimmed.replace(fillerRe, ' ').replace(/[?!.,;:'"()]+/g, ' ').replace(/\s+/g, ' ').trim();
    const { keywords } = extractQueryKeywords(trimmed);
    const ignoreTopicWords = new Set([
      'detailed', 'detail', 'essay', 'long', 'big', 'answer', 'question', 'questions',
      'difference', 'between', 'compare', 'comparison', 'differentiate', 'distinguish',
      'versus', 'vs', 'example', 'examples', 'cause', 'causes', 'effect', 'effects',
      'advantages', 'disadvantages', 'types', 'steps', 'marks', 'student', 'students',
      'exam', 'exams', 'homework', 'write', 'paragraph', 'points', 'topics',
      'known', 'called', 'named', 'nicknamed', 'which', 'what', 'one', 'thing',
    ]);
    const topicWords = keywords.filter((w) => !ignoreTopicWords.has(w));
    const catMatch = trimmed.match(/^(?:which|what)\s+([a-z]{3,20})\s+(?:is|are|was|were|has|have|can|does)\b/i);
    const genericCategoryWords = new Set(['one', 'kind', 'type', 'sort', 'part', 'thing', 'things', 'form', 'way']);
    const categoryHint =
      catMatch && !genericCategoryWords.has(catMatch[1].toLowerCase()) ? catMatch[1].toLowerCase() : '';

    const focusQuery = cleanStudyQuery(trimmed);
    const focusKeywords = extractQueryKeywords(focusQuery).keywords.filter((w) => !ignoreTopicWords.has(w));
    const coreTerms = focusKeywords.length > 0 ? focusKeywords : topicWords;
    const verifyTerms = [...new Set([...coreTerms, ...(categoryHint ? [categoryHint] : [])])];
    const nonCategoryTerms = categoryHint ? coreTerms.filter((w) => w !== categoryHint) : coreTerms;

    const searchCandidates = [];
    const addCandidate = (cand) => {
      const c = (cand || '').replace(/\s+/g, ' ').trim();
      if (c && c.length <= 80 && !searchCandidates.includes(c)) searchCandidates.push(c);
    };

    if (isCompare) {
      const cmpMatch = trimmed.match(
        /(?:difference\s+between|differentiate\s+between|distinguish\s+between|compare)\s+(.+?)\s+(?:and|with|vs\.?|versus)\s+([^?!.]+)/i
      ) || trimmed.match(/(.+?)\s+(?:vs\.?|versus)\s+([^?!.]+)/i);
      if (cmpMatch) {
        const t1 = cmpMatch[1].replace(fillerRe, ' ').replace(/[?!.,]+/g, ' ').trim();
        const t2 = cmpMatch[2].replace(fillerRe, ' ').replace(/[?!.,]+/g, ' ').trim();
        if (t1) addCandidate(t1.slice(0, 60));
        if (t2) addCandidate(t2.slice(0, 60));
      }
    }

    if (focusQuery && focusQuery.length <= 75) {
      if (categoryHint && !focusQuery.toLowerCase().includes(categoryHint)) {
        addCandidate(`${focusQuery} ${categoryHint}`);
      }
      addCandidate(focusQuery);
      if (isDirectFactQuestion && focusKeywords.length >= 2 && focusKeywords.length <= 4) {
        addCandidate(`"${focusQuery}"${categoryHint ? ` ${categoryHint}` : ''}`);
      }
    }
    if (cleaned) addCandidate(cleaned);
    if (topicWords.length > 0) {
      addCandidate(topicWords.slice(0, 5).join(' '));
      if (topicWords.length >= 2) addCandidate(topicWords.slice(0, 2).join(' '));
    }

    const isBig = trimmed.length >= 85 || topicWords.length >= 4 || isCompare || (trimmed.match(/\?/g) || []).length >= 2;
    return {
      isBig,
      isCompare,
      isDirectFactQuestion,
      allowMedia,
      categoryHint,
      focusQuery,
      verifyTerms,
      nonCategoryTerms,
      topicWords,
      searchCandidates: searchCandidates.slice(0, 5),
    };
  }

  function scoreWikipediaArticle(article, rawQueryText, options = {}) {
    const title = article.title || '';
    const extract = article.extract || '';
    const lowTitle = title.toLowerCase();
    const lowExtract = extract.toLowerCase();
    const combined = `${lowTitle} ${lowExtract}`;

    const isDisambig = /may refer to:\s*$|disambiguation\b/i.test(extract.slice(0, 140)) || /\(disambiguation\)/i.test(title);
    const isMedia =
      !options.allowMedia &&
      (/\((?:film|movie|song|album|novel|book|video\s+game|tv\s+series|band|comics|ep|single|magazine|\d{4})\)/i.test(title) ||
        /\b(?:is a (?:\d{4} )?(?:\w+\s+){0,2}(?:film|movie|album|song|novel|video game|television series|studio album|debut album))\b/i.test(
          extract.slice(0, 240)
        ));

    const verifyTerms =
      Array.isArray(options.verifyTerms) && options.verifyTerms.length > 0
        ? options.verifyTerms
        : extractQueryKeywords(options.focusPhrase || rawQueryText || '').keywords;
    const nonCategoryTerms = Array.isArray(options.nonCategoryTerms) ? options.nonCategoryTerms : verifyTerms;
    const focusPhrase = (options.focusPhrase || '').replace(/[?!.,'"]+/g, '').trim().toLowerCase();
    const categoryHint = (options.categoryHint || '').toLowerCase();

    const hasWordStart = (hay, term) => {
      if (!term) return false;
      const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${safe}`, 'i').test(hay);
    };

    let score = Math.max(0, 8 - (article.index || 0)) * 0.5;
    if (focusPhrase && focusPhrase.length >= 4 && !STOP_STUDY_WORDS.has(focusPhrase)) {
      if (lowTitle.includes(focusPhrase)) score += 50;
      else if (lowExtract.includes(focusPhrase)) score += 38;
    }

    let matchedTerms = 0;
    let nonCategoryMatched = 0;
    for (const term of verifyTerms) {
      const inTitle = hasWordStart(lowTitle, term);
      const inExtract = hasWordStart(lowExtract, term);
      if (inTitle || inExtract) {
        matchedTerms += 1;
        if (inTitle) score += 12;
        if (inExtract) score += 5;
        if (nonCategoryTerms.includes(term)) nonCategoryMatched += 1;
      }
    }

    if (verifyTerms.length > 0) {
      score += (matchedTerms / verifyTerms.length) * 30;
    }
    if (nonCategoryTerms.length > 0) {
      if (nonCategoryMatched === nonCategoryTerms.length) {
        score += 25;
      } else if (nonCategoryMatched === 0) {
        score -= 45;
      } else if (nonCategoryMatched < nonCategoryTerms.length) {
        score -= 10;
      }
    }
    if (categoryHint && hasWordStart(lowExtract.slice(0, 240), categoryHint)) {
      score += 15;
    }
    if (isDisambig) score -= 70;
    if (isMedia) score -= 65;

    return {
      title,
      extract,
      index: article.index || 999,
      score,
      matchedTerms,
      nonCategoryMatched,
      totalTerms: verifyTerms.length,
      nonCategoryTotal: nonCategoryTerms.length,
      isDisambig,
      isMedia,
    };
  }

  async function searchAndExtractWikipedia(queryText, options = {}) {
    const { limit = 4, exSentences = 6, host = 'en.wikipedia.org' } = options;
    const fetchLimit = Math.min(10, Math.max(limit + 4, 8));
    const url =
      `https://${host}/w/api.php?action=query&format=json&generator=search` +
      `&gsrsearch=${encodeURIComponent(queryText)}&gsrlimit=${fetchLimit}` +
      `&prop=extracts&exintro=1&exsentences=${exSentences}&explaintext=1&exlimit=max&redirects=1&origin=*`;
    const data = await fetchJsonWithTimeout(url, 1700);
    const scored = Object.values(data?.query?.pages || {})
      .filter((p) => p && !p.missing && p.extract)
      .map((p) =>
        scoreWikipediaArticle(
          { title: p.title, extract: p.extract.replace(/\s*\n+\s*/g, ' ').trim(), index: p.index || 999 },
          queryText,
          options
        )
      )
      .sort((a, b) => b.score - a.score || a.index - b.index);

    const qualifiedBase = scored.filter(
      (art) =>
        !art.isDisambig &&
        (art.totalTerms === 0 || (art.matchedTerms > 0 && art.score > 14 && (art.nonCategoryTotal === 0 || art.nonCategoryMatched > 0 || art.score >= 30)))
    );
    const nonMedia = qualifiedBase.filter((art) => !art.isMedia);
    const qualified = nonMedia.length > 0 ? nonMedia : qualifiedBase;

    const picked = qualified.slice(0, limit);
    return { host, articles: picked, bestScore: picked[0]?.score ?? -999 };
  }

  async function tryLookupDictionary(userPrompt) {
    const match = userPrompt
      .trim()
      .match(
        /^(?:define|meaning\s+of|definition\s+of|what\s+does|synonyms?\s+(?:of|for)|antonyms?\s+(?:of|for))\s+([a-zA-Z-]{2,30})(?:\s+mean)?\s*[?!.]*$/i
      );
    if (!match) return null;
    const word = match[1].toLowerCase();
    try {
      const data = await fetchJsonWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, 1400);
      const entry = Array.isArray(data) ? data[0] : null;
      if (!entry || !Array.isArray(entry.meanings) || entry.meanings.length === 0) return null;

      const phonetic = entry.phonetic ? ` *(${entry.phonetic})*` : '';
      const meaningLines = [];
      const synSet = new Set();
      const antSet = new Set();

      for (const m of entry.meanings.slice(0, 3)) {
        const defs = (m.definitions || []).slice(0, 2);
        for (const d of defs) {
          const ex = d.example ? ` — *"${d.example}"*` : '';
          meaningLines.push(`- **(${m.partOfSpeech})** ${d.definition}${ex}`);
        }
        (m.synonyms || []).forEach((s) => synSet.add(s));
        (m.antonyms || []).forEach((a) => antSet.add(a));
      }
      if (meaningLines.length === 0) return null;

      const synLine = synSet.size > 0 ? `\n\n**Synonyms:** ${[...synSet].slice(0, 6).join(', ')}` : '';
      const antLine = antSet.size > 0 ? `\n**Antonyms:** ${[...antSet].slice(0, 6).join(', ')}` : '';
      return `### 📖 Dictionary: ${entry.word}${phonetic}\n\n${meaningLines.join('\n')}${synLine}${antLine}`;
    } catch {
      return null;
    }
  }

  async function answerWithAttachedFiles(userPrompt, attachments, student) {
    const baseAnswer = answerQuestionFromFiles(userPrompt, attachments);
    const hasGarbledHandwriting = attachments.some((a) => a.garbledHandwriting);
    const trimmed = userPrompt.trim();
    const isGenericFileSummary =
      !trimmed || /^(?:analyze attached file|summarize|summary|overview|explain this file)/i.test(trimmed);

    if (hasGarbledHandwriting || baseAnswer === '') {
      const handwrittenNames = attachments
        .filter((a) => a.garbledHandwriting)
        .map((a) => `\`${a.name}\``)
        .join(', ');

      if (!isGenericFileSummary) {
        const mathAns = trySolveMathOrAlgebra(userPrompt);
        if (mathAns) return mathAns;
        const unitAns = trySolveUnitOrFormula(userPrompt);
        if (unitAns) return unitAns;
        const kbHit = matchBuiltInCurriculumReply(userPrompt, student);
        if (kbHit) {
          return `${kbHit}\n\n*Note: Handwriting in ${handwrittenNames || 'this PDF'} could not be read cleanly offline — for reading your actual handwritten pages, use **Groq (Llama 4 Scout Vision)** or **OpenRouter** in **⚙ API Key**.*`;
        }
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          try {
            const plan = extractBigQuestionPlan(userPrompt);
            const cleanQuery = plan.searchCandidates[0] || trimmed;
            if (cleanQuery && !/^(?:analyze|unit|chapter|pdf)/i.test(cleanQuery)) {
              const res = await searchAndExtractWikipedia(cleanQuery, { limit: 1, exSentences: 4, host: 'en.wikipedia.org' });
              const art = res.articles[0];
              if (art && art.extract) {
                return `> ${art.extract}\n\n*Note: Handwriting in ${handwrittenNames || 'this PDF'} could not be read cleanly offline — for reading your actual handwritten pages, use **Groq (Llama 4 Scout Vision)** or **OpenRouter** in **⚙ API Key**.*`;
              }
            }
          } catch {
            // Fall through to honest guidance
          }
        }
      }

      return (
        `> ${handwrittenNames || 'This PDF'} contains **handwritten/scanned notes** that free offline OCR cannot read reliably without guessing words.\n\n` +
        `- **To get clean answers right now:** Type your exact question directly (for example: *"what is a row matrix?"*, *"explain types of matrices"*, or *"what is Cayley-Hamilton theorem?"*).\n` +
        `- **To read handwritten pages pixel-by-pixel (free, no Google age check):** Open **⚙ API Key**, pick **Groq Cloud** → **Llama 4 Scout 17B Vision** (or **OpenRouter** → **Gemma 3 27B Vision**), paste a free key, and upload this PDF again.`
      );
    }

    return baseAnswer;
  }

  async function callInstantStudyEngine(userPrompt, attachments = [], historyMessages = []) {
    const student = state.currentUser || 'Sri';
    const lower = userPrompt.trim().toLowerCase();

    if (attachments.length > 0) {
      return answerWithAttachedFiles(userPrompt, attachments, student);
    }

    if (
      Array.isArray(historyMessages) &&
      /\b(?:file|files|attached|document|notes|pdf)\b/i.test(lower)
    ) {
      for (let i = historyMessages.length - 1; i >= 0; i -= 1) {
        const msg = historyMessages[i];
        if (msg.role === 'user' && Array.isArray(msg.attachments) && msg.attachments.length > 0) {
          return answerWithAttachedFiles(userPrompt, msg.attachments, student);
        }
      }
    }

    const mathAnswer = trySolveMathOrAlgebra(userPrompt);
    if (mathAnswer) return mathAnswer;

    const unitOrFormulaAnswer = trySolveUnitOrFormula(userPrompt);
    if (unitOrFormulaAnswer) return unitOrFormulaAnswer;

    const greetingHit = getGreetingReply(userPrompt, student);
    if (greetingHit) return greetingHit;

    const liveResult = await resolveLiveDataRequest(userPrompt);
    if (liveResult) return liveResult.text;

    const plan = extractBigQuestionPlan(userPrompt);

    // Sub-millisecond instant match from verified built-in curriculum KB (avoids network latency)
    const builtInHit = matchBuiltInCurriculumReply(userPrompt, student);
    if (builtInHit && (!plan.isCompare || /\b(?:plant\s+cell|animal\s+cell|mitosis|meiosis|dna|rna|process\s+vs\s+thread)\b/i.test(lower))) {
      return builtInHit;
    }

    const dictAnswer = await tryLookupDictionary(userPrompt);
    if (dictAnswer) return dictAnswer;

    const wantsSimpleWiki =
      state.activeMode === 'simple' ||
      /\b(?:in\s+simple\s+words|simply|easy\s+words|for\s+kids|class\s+[1-8])\b/i.test(userPrompt);
    const primaryHost = wantsSimpleWiki ? 'simple.wikipedia.org' : 'en.wikipedia.org';

    let wikipediaReachable = false;
    let matchedArticles = [];
    let relatedTitles = [];

    try {
      const wikiOpts = {
        limit: 6,
        exSentences: plan.isBig ? 8 : 6,
        focusPhrase: plan.focusQuery,
        verifyTerms: plan.verifyTerms,
        nonCategoryTerms: plan.nonCategoryTerms,
        categoryHint: plan.categoryHint,
        allowMedia: plan.allowMedia,
      };
      if (plan.isCompare && plan.searchCandidates.length >= 2) {
        // Single parallel round trip for both compared topics (score each against its own half)
        const [resA, resB] = await Promise.all([
          searchAndExtractWikipedia(plan.searchCandidates[0], {
            limit: 4,
            exSentences: 5,
            host: 'en.wikipedia.org',
            focusPhrase: plan.searchCandidates[0],
            allowMedia: plan.allowMedia,
          }),
          searchAndExtractWikipedia(plan.searchCandidates[1], {
            limit: 4,
            exSentences: 5,
            host: 'en.wikipedia.org',
            focusPhrase: plan.searchCandidates[1],
            allowMedia: plan.allowMedia,
          }),
        ]);
        wikipediaReachable = true;
        if (resA.articles[0]) matchedArticles.push(resA.articles[0]);
        if (resB.articles[0] && resB.articles[0].title !== resA.articles[0]?.title) {
          matchedArticles.push(resB.articles[0]);
        }
        relatedTitles = [...resA.articles.slice(1), ...resB.articles.slice(1)].map((a) => a.title);
      }

      if (matchedArticles.length === 0) {
        // Single HTTPS round trip returning ranked search matches AND relevance-verified extracts
        const primaryRes = await searchAndExtractWikipedia(plan.searchCandidates[0] || userPrompt, {
          ...wikiOpts,
          host: primaryHost,
        });
        wikipediaReachable = true;

        const candidatePool = [...primaryRes.articles];
        const mergeResults = (articles) => {
          const seen = new Set(candidatePool.map((a) => a.title));
          for (const art of articles) {
            if (!seen.has(art.title)) {
              candidatePool.push(art);
              seen.add(art.title);
            }
          }
          candidatePool.sort((a, b) => (b.score || 0) - (a.score || 0) || (a.index || 999) - (b.index || 999));
        };

        if ((primaryRes.bestScore < 42 || candidatePool.length === 0) && (wantsSimpleWiki || plan.searchCandidates[1])) {
          const fallbackHost = wantsSimpleWiki ? 'en.wikipedia.org' : primaryHost;
          const fallbackQuery =
            (wantsSimpleWiki ? plan.searchCandidates[0] : plan.searchCandidates[1]) ||
            plan.searchCandidates[1] ||
            plan.topicWords.slice(0, 4).join(' ');
          if (fallbackQuery) {
            const fbRes = await searchAndExtractWikipedia(fallbackQuery, {
              ...wikiOpts,
              host: fallbackHost,
            });
            mergeResults(fbRes.articles);
          }
        }

        if ((candidatePool.length === 0 || (candidatePool[0].score || 0) < 35) && plan.searchCandidates[2]) {
          const fbRes2 = await searchAndExtractWikipedia(plan.searchCandidates[2], {
            ...wikiOpts,
            host: 'en.wikipedia.org',
          });
          mergeResults(fbRes2.articles);
        }

        if (candidatePool.length > 0) {
          const takeCount = plan.isBig ? 2 : 1;
          matchedArticles = candidatePool.slice(0, takeCount);
          relatedTitles = candidatePool.slice(takeCount).map((a) => a.title);
        }
      }

      if (matchedArticles.length > 0) {
        const relatedLine =
          relatedTitles.length > 0 ? `\n\n**Related topics:** ${[...new Set(relatedTitles)].slice(0, 4).join(' • ')}` : '';
        const tipLine = '';

        if (matchedArticles.length > 1) {
          const sections = matchedArticles
            .map((art) => {
              const sents = splitCleanSentences(art.extract);
              const lead = sents[0] || art.extract;
              const pts = sents.slice(1, 5).map((s) => `- ${s}`).join('\n');
              return `#### ⚡ ${art.title}\n${lead}${pts ? `\n\n**Key Details:**\n${pts}` : ''}`;
            })
            .join('\n\n');
          return `### ⚡ Complete Study Answer\n\n${sections}${relatedLine}${tipLine}`;
        }

        const primary = matchedArticles[0];
        const sentences = splitCleanSentences(primary.extract);

        if (state.activeMode === 'flashcards') {
          const cards = sentences.slice(0, 4).map((s, idx) => `- **Card ${idx + 1} (${primary.title}):** ${s}`).join('\n');
          return `### 🗂️ Instant Study Flashcards: ${primary.title}\n\n${cards}${relatedLine}${tipLine}`;
        }

        if (state.activeMode === 'quiz') {
          const keyPoints = sentences.slice(0, 4).map((s) => `- ${s}`).join('\n');
          return `### ⚡ Instant Quick Check: ${primary.title}\n\n**Review Facts:**\n${keyPoints}\n\n**Self-Test Question:** Explain the main concept and importance of **${primary.title}** in your own words!${relatedLine}${tipLine}`;
        }

        let directLine = '';
        let leadStartIdx = 0;
        if (plan.isDirectFactQuestion && sentences.length > 0) {
          const focusLow = (plan.focusQuery || '').replace(/[?!.,'"]+/g, '').trim().toLowerCase();
          const factIdx = sentences.findIndex(
            (s) =>
              (focusLow.length >= 4 && s.toLowerCase().includes(focusLow)) ||
              (plan.nonCategoryTerms.length > 0 &&
                plan.nonCategoryTerms.every((t) =>
                  new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(s)
                ))
          );
          const pickIdx = factIdx >= 0 ? factIdx : 0;
          directLine = `> **${primary.title}** — ${sentences[pickIdx]}\n\n`;
          if (pickIdx === 0) leadStartIdx = 1;
        }

        const lead = sentences.slice(leadStartIdx, leadStartIdx + 2).join(' ') || (directLine ? '' : primary.extract);
        const bulletStart = leadStartIdx + 2;
        const bullets = sentences.slice(bulletStart, plan.isBig ? bulletStart + 6 : bulletStart + 3).map((s) => `- ${s}`).join('\n');
        return `### ⚡ ${primary.title}\n\n${directLine}${lead}${bullets ? `\n\n**Detailed Breakdown:**\n${bullets}` : ''}${relatedLine}${tipLine}`;
      }
    } catch {
      // Network timeout or offline fallback below
    }

    if (wikipediaReachable && plan.isDirectFactQuestion) {
      return (
        `> I could not find a verified exact answer for **"${userPrompt.trim()}"** in quick search — I will not guess an unverified fact.\n\n` +
        `- Try rephrasing with key names or subject terms, or add a free **Groq / OpenRouter / Gemini API key** in **⚙ API Key** for full AI reasoning.`
      );
    }

    const canBeShortTypo =
      wikipediaReachable &&
      !plan.isBig &&
      plan.topicWords.length <= 2 &&
      !/\b(?:hi|hello|help|study|plan|exam|schedule|code|program|write|essay|gk)\b/i.test(lower);

    if (canBeShortTypo) {
      return formatTypeErrorReply(
        userPrompt,
        `Type Error: no matching study topic was found for **"${userPrompt.trim()}"** — please check your spelling and try again.`
      );
    }

    return getDemoPreviewReply(userPrompt, student);
  }

  function warmUpOllamaModel() {
    if (state.apiSettings.provider !== 'ollama') return;
    const baseUrl = (state.apiSettings.ollamaUrl || 'http://localhost:11434').replace(/\/+$/, '');
    const model = state.apiSettings.model || 'llama3.2';
    fetch(`${baseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, keep_alive: -1 }),
    }).catch(() => {
      // Silent background preload; errors are surfaced cleanly on actual chat send
    });
  }

  async function callOllamaAPI(historyMessages, systemPrompt, onChunk) {
    const baseUrl = (state.apiSettings.ollamaUrl || 'http://localhost:11434').replace(/\/+$/, '');
    const model = state.apiSettings.model || 'qwen2.5:0.5b';
    const recent = historyMessages.slice(-4);
    const latestMsg = recent[recent.length - 1] || {};
    const promptSize = (latestMsg.text || '').length + (latestMsg.attachments?.length ? 2000 : 0);
    const isLarge = promptSize > 260;

    const messages = [
      {
        role: 'system',
        content: isLarge
          ? `${systemPrompt} Give a complete, clear, well-structured answer covering every part of the question.`
          : `${systemPrompt} Keep reply clear and concise.`,
      },
      ...recent.map((m) => {
        const entry = {
          role: m.role === 'user' ? 'user' : 'assistant',
          content: formatMessageWithTextAttachments(m),
        };
        if (m.role === 'user' && Array.isArray(m.attachments)) {
          const imgs = collectVisionDataUrls(m.attachments).map((u) => (u.includes(',') ? u.split(',')[1] : u));
          if (imgs.length > 0) entry.images = imgs;
        }
        return entry;
      }),
    ];

    let res;
    try {
      res = await fetch(`${baseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages,
          stream: true,
          keep_alive: -1,
          options: {
            num_ctx: isLarge ? 4096 : 2048,
            num_predict: isLarge ? 768 : 360,
            temperature: 0.5,
          },
        }),
      });
    } catch {
      throw new Error(
        `Could not connect to Ollama at ${baseUrl}. Make sure Ollama is installed and running (run "ollama pull ${model}" first, and if using VS Code Live Server, set OLLAMA_ORIGINS=* in Windows Environment Variables).`
      );
    }

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData?.error || `Ollama error (${res.status}). Try running: ollama pull ${model}`);
    }

    if (!res.body) {
      const data = await res.json().catch(() => ({}));
      const answer = data?.message?.content?.trim();
      if (!answer) throw new Error('Ollama returned an empty response.');
      return answer;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullText = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const parsed = JSON.parse(line);
          const token = parsed?.message?.content || '';
          if (token) {
            fullText += token;
            if (onChunk) onChunk(fullText);
          }
        } catch {
          // Ignore partial JSON line until next chunk
        }
      }
    }

    if (buffer.trim()) {
      try {
        const parsed = JSON.parse(buffer);
        const token = parsed?.message?.content || '';
        if (token) {
          fullText += token;
          if (onChunk) onChunk(fullText);
        }
      } catch {
        // Ignore trailing partial bytes
      }
    }

    const answer = fullText.trim();
    if (!answer) throw new Error('Ollama returned an empty response.');
    return answer;
  }

  const COUNTRY_CAPITALS = {
    india: 'New Delhi',
    usa: 'Washington, D.C.',
    'united states': 'Washington, D.C.',
    'united states of america': 'Washington, D.C.',
    uk: 'London',
    'united kingdom': 'London',
    england: 'London',
    france: 'Paris',
    japan: 'Tokyo',
    germany: 'Berlin',
    china: 'Beijing',
    russia: 'Moscow',
    australia: 'Canberra',
    canada: 'Ottawa',
    italy: 'Rome',
    brazil: 'Brasília',
    spain: 'Madrid',
    egypt: 'Cairo',
    'south korea': 'Seoul',
    'sri lanka': 'Sri Jayawardenepura Kotte (Colombo)',
    nepal: 'Kathmandu',
    bangladesh: 'Dhaka',
    pakistan: 'Islamabad',
    bhutan: 'Thimphu',
    uae: 'Abu Dhabi',
    'united arab emirates': 'Abu Dhabi',
    'saudi arabia': 'Riyadh',
    singapore: 'Singapore City',
    malaysia: 'Kuala Lumpur',
    thailand: 'Bangkok',
    indonesia: 'Jakarta',
    turkey: 'Ankara',
    'south africa': 'Pretoria (executive) / Cape Town / Bloemfontein',
    argentina: 'Buenos Aires',
    mexico: 'Mexico City',
    switzerland: 'Bern',
    netherlands: 'Amsterdam',
    portugal: 'Lisbon',
    greece: 'Athens',
    'tamil nadu': 'Chennai',
    karnataka: 'Bengaluru',
    kerala: 'Thiruvananthapuram',
    maharashtra: 'Mumbai',
    'andhra pradesh': 'Amaravati',
    telangana: 'Hyderabad',
    gujarat: 'Gandhinagar',
    rajasthan: 'Jaipur',
    'west bengal': 'Kolkata',
    'uttar pradesh': 'Lucknow',
    bihar: 'Patna',
    punjab: 'Chandigarh',
    haryana: 'Chandigarh',
    odisha: 'Bhubaneswar',
    assam: 'Dispur',
    'madhya pradesh': 'Bhopal',
    goa: 'Panaji',
  };

  const COUNTRY_CURRENCIES = {
    india: 'Indian Rupee (₹ / INR)',
    usa: 'United States Dollar ($ / USD)',
    'united states': 'United States Dollar ($ / USD)',
    uk: 'Pound Sterling (£ / GBP)',
    'united kingdom': 'Pound Sterling (£ / GBP)',
    japan: 'Japanese Yen (¥ / JPY)',
    china: 'Chinese Yuan / Renminbi (¥ / CNY)',
    france: 'Euro (€ / EUR)',
    germany: 'Euro (€ / EUR)',
    italy: 'Euro (€ / EUR)',
    spain: 'Euro (€ / EUR)',
    europe: 'Euro (€ / EUR)',
    russia: 'Russian Ruble (₽ / RUB)',
    australia: 'Australian Dollar (AUD)',
    canada: 'Canadian Dollar (CAD)',
    brazil: 'Brazilian Real (BRL)',
    'south korea': 'South Korean Won (₩ / KRW)',
    uae: 'UAE Dirham (AED)',
    'saudi arabia': 'Saudi Riyal (SAR)',
    'sri lanka': 'Sri Lankan Rupee (LKR)',
    bangladesh: 'Bangladeshi Taka (৳ / BDT)',
    nepal: 'Nepalese Rupee (NPR)',
    pakistan: 'Pakistani Rupee (PKR)',
    switzerland: 'Swiss Franc (CHF)',
    singapore: 'Singapore Dollar (SGD)',
    thailand: 'Thai Baht (฿ / THB)',
    malaysia: 'Malaysian Ringgit (MYR)',
  };

  const ELEMENT_DATA = {
    hydrogen: { sym: 'H', num: 1 }, helium: { sym: 'He', num: 2 }, lithium: { sym: 'Li', num: 3 },
    beryllium: { sym: 'Be', num: 4 }, boron: { sym: 'B', num: 5 }, carbon: { sym: 'C', num: 6 },
    nitrogen: { sym: 'N', num: 7 }, oxygen: { sym: 'O', num: 8 }, fluorine: { sym: 'F', num: 9 },
    neon: { sym: 'Ne', num: 10 }, sodium: { sym: 'Na', num: 11 }, magnesium: { sym: 'Mg', num: 12 },
    aluminium: { sym: 'Al', num: 13 }, aluminum: { sym: 'Al', num: 13 }, silicon: { sym: 'Si', num: 14 },
    phosphorus: { sym: 'P', num: 15 }, sulfur: { sym: 'S', num: 16 }, sulphur: { sym: 'S', num: 16 },
    chlorine: { sym: 'Cl', num: 17 }, argon: { sym: 'Ar', num: 18 }, potassium: { sym: 'K', num: 19 },
    calcium: { sym: 'Ca', num: 20 }, titanium: { sym: 'Ti', num: 22 }, chromium: { sym: 'Cr', num: 24 },
    manganese: { sym: 'Mn', num: 25 }, iron: { sym: 'Fe', num: 26 }, cobalt: { sym: 'Co', num: 27 },
    nickel: { sym: 'Ni', num: 28 }, copper: { sym: 'Cu', num: 29 }, zinc: { sym: 'Zn', num: 30 },
    bromine: { sym: 'Br', num: 35 }, silver: { sym: 'Ag', num: 47 }, tin: { sym: 'Sn', num: 50 },
    iodine: { sym: 'I', num: 53 }, barium: { sym: 'Ba', num: 56 }, tungsten: { sym: 'W', num: 74 },
    platinum: { sym: 'Pt', num: 78 }, gold: { sym: 'Au', num: 79 }, mercury: { sym: 'Hg', num: 80 },
    lead: { sym: 'Pb', num: 82 }, radium: { sym: 'Ra', num: 88 }, uranium: { sym: 'U', num: 92 },
  };

  const CHEMICAL_FORMULAS = {
    water: 'H₂O',
    'carbon dioxide': 'CO₂',
    methane: 'CH₄',
    ammonia: 'NH₃',
    'common salt': 'NaCl (Sodium Chloride)',
    salt: 'NaCl (Sodium Chloride)',
    'sodium chloride': 'NaCl',
    'hydrochloric acid': 'HCl',
    'sulfuric acid': 'H₂SO₄',
    'sulphuric acid': 'H₂SO₄',
    'nitric acid': 'HNO₃',
    glucose: 'C₆H₁₂O₆',
    'baking soda': 'NaHCO₃ (Sodium Bicarbonate)',
    'washing soda': 'Na₂CO₃·10H₂O (Sodium Carbonate Decahydrate)',
    'bleaching powder': 'CaOCl₂ (Calcium Oxychloride)',
    'calcium carbonate': 'CaCO₃',
    chalk: 'CaCO₃',
    limestone: 'CaCO₃',
    'plaster of paris': 'CaSO₄·½H₂O',
    quicklime: 'CaO (Calcium Oxide)',
    'slaked lime': 'Ca(OH)₂ (Calcium Hydroxide)',
    vinegar: 'CH₃COOH (Acetic Acid)',
    'acetic acid': 'CH₃COOH',
    ozone: 'O₃',
    'nitrous oxide': 'N₂O',
  };

  const SI_UNITS = {
    force: 'Newton (N)',
    weight: 'Newton (N)',
    work: 'Joule (J)',
    energy: 'Joule (J)',
    heat: 'Joule (J)',
    power: 'Watt (W)',
    pressure: 'Pascal (Pa)',
    current: 'Ampere (A)',
    'electric current': 'Ampere (A)',
    voltage: 'Volt (V)',
    'potential difference': 'Volt (V)',
    resistance: 'Ohm (Ω)',
    charge: 'Coulomb (C)',
    'electric charge': 'Coulomb (C)',
    frequency: 'Hertz (Hz)',
    temperature: 'Kelvin (K)',
    mass: 'kilogram (kg)',
    length: 'meter (m)',
    time: 'second (s)',
    capacitance: 'Farad (F)',
    'magnetic flux': 'Weber (Wb)',
    'luminous intensity': 'Candela (cd)',
    sound: 'decibel (dB) for sound intensity level',
    loudness: 'decibel (dB)',
  };

  const GK_VERIFIED_QA_BANK = [
    ['Which planet is known as the Red Planet?', 'Mars'],
    ['Which is the largest planet in the Solar System?', 'Jupiter'],
    ['Which organelle is called the powerhouse of the cell?', 'Mitochondria'],
    ['What is the chemical symbol of Gold?', 'Au (Atomic number 79)'],
    ['Who was the first President of India?', 'Dr. Rajendra Prasad'],
    ['Who is known as the Father of the Indian Constitution?', 'Dr. B. R. Ambedkar'],
    ['What is the currency of Japan?', 'Japanese Yen (¥)'],
    ['Which is the longest river in the world?', 'Nile River (approx. 6,650 km)'],
    ['What is the SI unit of Force?', 'Newton (N)'],
    ['How many bones are in an adult human body?', '206 bones'],
    ['Which gas makes up ~78% of Earth’s atmosphere?', 'Nitrogen (N₂)'],
    ['Which metal is liquid at room temperature?', 'Mercury (Hg)'],
    ['Which is the highest mountain peak on Earth?', 'Mount Everest (8,848.86 m)'],
    ['Who discovered penicillin?', 'Alexander Fleming (1928)'],
  ];

  function toTitleCase(text) {
    return text.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function formatGkDigestReply() {
    const picked = GK_VERIFIED_QA_BANK.slice(0, 10);
    const rows = picked.map(([q, a], idx) => `${idx + 1}. **${q}** → **${a}**`).join('\n');
    return (
      `> **Verified General Knowledge (GK) Questions & Answers**\n\n` +
      `${rows}\n\n` +
      `*Ask any specific GK question (capitals, currencies, elements, planets, India/World history, SI units, inventions) or type **\`10 gk questions\`** for an interactive GK quiz!*`
    );
  }

  function tryMatchVerifiedStudyFact(rawPrompt) {
    const low = (rawPrompt || '').toLowerCase().trim();
    if (!low || low.length > 140) return null;

    if (
      /^(?:please\s+|can\s+you\s+|give\s+me\s+|ask\s+|show\s+|some\s+|top\s+)?(?:important\s+|basic\s+|simple\s+)?(?:gk|g\.?k\.?|general\s+knowledge)(?:\s+(?:question|questions|q&a|qa|facts?))?[?!.\s]*$/i.test(
        low
      )
    ) {
      return formatGkDigestReply();
    }

    const capMatch = low.match(/\bcapital\s+(?:city\s+)?of\s+(?:the\s+)?([a-z\s]{2,32})[?!.\s]*$/i);
    if (capMatch) {
      const key = capMatch[1].trim().replace(/\s+/g, ' ');
      const cap = COUNTRY_CAPITALS[key];
      if (cap) return `> **${cap}** is the capital of **${toTitleCase(key)}**.`;
    }

    const curMatch = low.match(/\bcurrency\s+(?:of|in)\s+(?:the\s+)?([a-z\s]{2,32})[?!.\s]*$/i);
    if (curMatch) {
      const key = curMatch[1].trim().replace(/\s+/g, ' ');
      const cur = COUNTRY_CURRENCIES[key];
      if (cur) return `> **${cur}** is the currency of **${toTitleCase(key)}**.`;
    }

    const symMatch =
      low.match(/\b(?:chemical\s+)?symbol\s+(?:of|for)\s+([a-z]{3,16})[?!.\s]*$/i) ||
      low.match(/\b([a-z]{3,16})\s+chemical\s+symbol[?!.\s]*$/i);
    if (symMatch) {
      const key = symMatch[1].toLowerCase();
      const info = ELEMENT_DATA[key];
      if (info) {
        return `> **\`${info.sym}\`** is the chemical symbol for **${toTitleCase(key)}** (Atomic number **${info.num}**).`;
      }
    }

    const atomicMatch = low.match(/\batomic\s+number\s+(?:of|for)\s+([a-z]{3,16})[?!.\s]*$/i);
    if (atomicMatch) {
      const key = atomicMatch[1].toLowerCase();
      const info = ELEMENT_DATA[key];
      if (info) {
        return `> **${info.num}** is the atomic number of **${toTitleCase(key)}** (Symbol **\`${info.sym}\`**).`;
      }
    }

    const formMatch = low.match(/\b(?:chemical\s+)?formula\s+(?:of|for)\s+([a-z\s]{3,28})[?!.\s]*$/i);
    if (formMatch) {
      const key = formMatch[1].trim().replace(/\s+/g, ' ');
      const form = CHEMICAL_FORMULAS[key];
      if (form) return `> **\`${form}\`** is the chemical formula of **${toTitleCase(key)}**.`;
    }

    const unitMatch = low.match(/\b(?:si\s+)?units?\s+(?:of|for)\s+(?:the\s+)?([a-z\s]{3,26})[?!.\s]*$/i);
    if (unitMatch) {
      const key = unitMatch[1].trim().replace(/\s+/g, ' ');
      const unit = SI_UNITS[key];
      if (unit) return `> **${unit}** is the SI unit of **${toTitleCase(key)}**.`;
    }

    const factRules = [
      {
        match: /\bred\s+planet\b/i,
        reply:
          `> **Mars** is known as the **Red Planet**.\n\n` +
          `- **Why it looks red:** Its surface dust and soil are rich in **iron oxide** (rust), giving it a distinct reddish-orange color.\n` +
          `- **Position:** Mars is the **4th planet** from the Sun in our Solar System and has two small moons (**Phobos** and **Deimos**).`,
      },
      {
        match: /\bblue\s+planet\b/i,
        reply:
          `> **Earth** is known as the **Blue Planet**.\n\n` +
          `- **Why it looks blue:** About **71%** of Earth's surface is covered with liquid water (oceans and seas), making it look bright blue from space.\n` +
          `- **Position:** Earth is the **3rd planet** from the Sun and the only known planet supporting life.`,
      },
      {
        match: /\b(?:morning\s+star|evening\s+star|earth'?s?\s+twin|hottest\s+planet|brightest\s+planet)\b/i,
        reply:
          `> **Venus** is known as the **Morning Star**, **Evening Star**, **Earth's Twin**, and the **hottest planet** in the Solar System.\n\n` +
          `- **Why it is hottest (~465 °C):** Its thick carbon dioxide (\`CO₂\`) atmosphere creates an extreme greenhouse effect.\n` +
          `- **Position:** **2nd planet** from the Sun, brightest natural object in the night sky after the Moon.`,
      },
      {
        match: /\b(?:largest|biggest)\s+planet\b/i,
        reply:
          `> **Jupiter** is the **largest planet** in the Solar System.\n\n` +
          `- **Key Facts:** It is the **5th planet** from the Sun, a gas giant mostly made of hydrogen and helium, and famous for its giant storm called the **Great Red Spot**.`,
      },
      {
        match: /\b(?:smallest|closest|nearest|innermost)\s+planet\b|\bplanet\s+(?:closest|nearest)\s+to\s+(?:the\s+)?sun\b/i,
        reply:
          `> **Mercury** is both the **smallest planet** and the **closest planet to the Sun**.\n\n` +
          `- **Key Facts:** It completes one orbit around the Sun in just **88 Earth days** and has almost no atmosphere to hold heat.`,
      },
      {
        match: /\b(?:ringed\s+planet|planet\s+(?:famous|known)\s+for\s+rings?|planet\s+with\s+(?:bright\s+)?rings?)\b/i,
        reply:
          `> **Saturn** is famously known as the **Ringed Planet**.\n\n` +
          `- **Key Facts:** It is the **6th planet** from the Sun and has the Solar System's brightest, most prominent ring system made mostly of ice and rock particles.`,
      },
      {
        match: /\b(?:coldest\s+planet|sideways\s+planet|planet\s+tilted)\b/i,
        reply:
          `> **Uranus** has the **coldest minimum planetary temperature** (~−224 °C) and rotates tilted almost on its side (**~98° tilt**).\n\n` +
          `- Note: **Neptune** is the farthest planet from the Sun and also stays extremely cold (around −200 °C to −214 °C) with supersonic winds.`,
      },
      {
        match: /\b(?:farthest|furthest|outermost)\s+planet\b|\bninth\s+planet\b/i,
        reply:
          `> **Neptune** is the **8th and farthest major planet** from the Sun in our Solar System.\n\n` +
          `- **About the "Ninth Planet":** **Pluto** was formerly considered the 9th planet from 1930 until **2006**, when the IAU reclassified it as a **dwarf planet**. (*Planet Nine* is only an unconfirmed hypothetical object.)`,
      },
      {
        match: /\b(?:how\s+many\s+planets|planets\s+in\s+(?:our\s+|the\s+)?solar\s+system)\b/i,
        reply:
          `> There are **8 planets** in the Solar System.\n\n` +
          `1. **Mercury** (closest & smallest)\n` +
          `2. **Venus** (hottest & Morning/Evening Star)\n` +
          `3. **Earth** (Blue Planet)\n` +
          `4. **Mars** (Red Planet)\n` +
          `5. **Jupiter** (largest planet)\n` +
          `6. **Saturn** (prominent rings)\n` +
          `7. **Uranus** (tilted sideways, ice giant)\n` +
          `8. **Neptune** (farthest planet, fastest winds)`,
      },
      {
        match: /\bgenetic\s+code\b/i,
        reply:
          `> The **genetic code** is the biological set of rules by which living cells translate sequences of three nucleotides (**codons** in DNA/mRNA) into **amino acids** to build proteins.\n\n` +
          `- Each 3-letter mRNA codon (e.g., \`AUG\`) specifies a specific amino acid or start/stop signal and is nearly universal across all living organisms.`,
      },
      {
        match: /\bpowerhouse\s+of\s+(?:the\s+)?cell\b/i,
        reply:
          `> **Mitochondria** are known as the **powerhouse of the cell**.\n\n` +
          `- **Reason:** They generate most of the cell's usable chemical energy (**ATP**) through cellular respiration.`,
      },
      {
        match: /\b(?:largest|biggest)\s+organ\b/i,
        reply:
          `> The **skin** is the **largest organ** of the human body (and the **liver** is the largest internal organ).`,
      },
      {
        match: /\b(?:longest|largest|strongest)\s+bone\b/i,
        reply:
          `> The **femur** (thigh bone) is the **longest and strongest bone** in the human body.`,
      },
      {
        match: /\bsmallest\s+bone\b/i,
        reply:
          `> The **stapes** (stirrup bone inside the middle ear) is the **smallest bone** in the human body.`,
      },
      {
        match: /\bhow\s+many\s+bones\b.*\b(?:human|body|adult)\b|\bbones\s+in\s+(?:the\s+|a\s+)?human\s+body\b/i,
        reply:
          `> An adult human body has **206 bones**.\n\n` +
          `- Babies are born with around **270–300** softer bones/cartilage pieces that fuse together during growth.`,
      },
      {
        match: /\bnormal\s+(?:human\s+)?body\s+temp(?:erature)?\b/i,
        reply:
          `> Normal human body temperature is approximately **37 °C** (**98.6 °F** or **310.15 K**).`,
      },
      {
        match: /\buniversal\s+(?:blood\s+)?donor\b/i,
        reply:
          `> **O negative (\`O⁻\`)** is the **universal red blood cell donor** because it lacks A, B, and Rh antigens on red blood cells.`,
      },
      {
        match: /\buniversal\s+(?:blood\s+)?recipient\b/i,
        reply:
          `> **AB positive (\`AB⁺\`)** is the **universal red blood cell recipient** because a person with AB⁺ blood can safely receive red blood cells from any ABO/Rh group.`,
      },
      {
        match: /\b(?:sunlight\s+vitamin|sunshine\s+vitamin|vitamin\s+(?:from|made\s+by|produced\s+in)\s+sunlight|which\s+vitamin.*sunlight)\b/i,
        reply:
          `> **Vitamin D** is produced in human skin when exposed to **sunlight** (UV-B rays) and helps the body absorb calcium for strong bones.`,
      },
      {
        match: /\bscurvy\b/i,
        reply:
          `> **Scurvy** is caused by a deficiency of **Vitamin C** (ascorbic acid), which weakens collagen and causes bleeding gums.`,
      },
      {
        match: /\bgoit(?:er|re)\b/i,
        reply:
          `> **Goitre** (enlargement of the thyroid gland in the neck) is commonly caused by **iodine deficiency**.`,
      },
      {
        match: /\bliquid\s+metal\b/i,
        reply:
          `> **Mercury (\`Hg\`)** is the only metal that is **liquid at standard room temperature** (~25 °C). (Note: **Gallium** melts at ~29.8 °C, just above room temperature.)`,
      },
      {
        match: /\bhardest\s+(?:natural\s+)?(?:substance|material|mineral)\b/i,
        reply:
          `> **Diamond** (an allotrope of carbon) is the **hardest naturally occurring substance**, scoring **10** on the Mohs hardness scale.`,
      },
      {
        match: /\bdry\s+ice\b/i,
        reply:
          `> **Dry ice** is the solid form of **Carbon Dioxide (\`CO₂\`)**, which sublimates directly from solid to gas at −78.5 °C without melting into a liquid.`,
      },
      {
        match: /\blaughing\s+gas\b/i,
        reply:
          `> **Nitrous Oxide (\`N₂O\`)** is commonly known as **laughing gas** and is used in dentistry/medicine as a mild anesthetic.`,
      },
      {
        match: /\bmost\s+abundant\s+gas\b|\bgas\s+makes\s+up\s+most\b/i,
        reply:
          `> **Nitrogen (\`N₂\`)** is the most abundant gas in Earth's atmosphere at about **78%** (followed by Oxygen at ~21% and Argon at ~0.93%).`,
      },
      {
        match: /\blightest\s+(?:element|gas)\b/i,
        reply:
          `> **Hydrogen (\`H\`, atomic number 1)** is the **lightest chemical element** and lightest gas in the periodic table.`,
      },
      {
        match: /\bspeed\s+of\s+light\b/i,
        reply:
          `> The **speed of light in a vacuum** (\`c\`) is exact **` + '299,792,458 m/s' + `** (commonly rounded to **\`3 × 10⁸ m/s\`**).`,
      },
      {
        match: /\b(?:largest|biggest|deepest)\s+ocean\b/i,
        reply:
          `> The **Pacific Ocean** is the **largest and deepest ocean** on Earth, covering nearly one-third of the planet's surface.`,
      },
      {
        match: /\blongest\s+river\b/i,
        reply:
          `> The **Nile River** (~6,650 km in Africa) is traditionally cited as the **longest river** in the world (while the **Amazon River** is the largest by water volume).`,
      },
      {
        match: /\b(?:highest|tallest)\s+mountain\b/i,
        reply:
          `> **Mount Everest** (8,848.86 meters above sea level, in the Himalayas) is the **highest mountain on Earth**.`,
      },
      {
        match: /\b(?:largest|biggest)\s+continent\b/i,
        reply:
          `> **Asia** is the **largest continent** by both land area (~30% of Earth's land) and population.`,
      },
      {
        match: /\bsmallest\s+continent\b/i,
        reply:
          `> **Australia** (Oceania) is the **smallest continent** in the world by land area.`,
      },
      {
        match: /\b(?:largest|biggest)\s+country\b/i,
        reply:
          `> **Russia** is the **largest country** in the world by land area (~17.1 million km²).`,
      },
      {
        match: /\bsmallest\s+country\b/i,
        reply:
          `> **Vatican City** (~0.49 km²) is the **smallest independent country** in the world by both area and population.`,
      },
      {
        match: /\bfather\s+of\s+(?:the\s+)?computers?\b/i,
        reply:
          `> **Charles Babbage** is known as the **Father of Computers** for designing the mechanical **Analytical Engine** in the 1830s.`,
      },
      {
        match: /\bwho\s+discovered\s+penicillin\b/i,
        reply:
          `> **Alexander Fleming** discovered **penicillin** (the world's first true antibiotic) in **1928**.`,
      },
      {
        match: /\bwho\s+discovered\s+gravity\b/i,
        reply:
          `> **Sir Isaac Newton** formulated the law of universal gravitation (1687), explaining why objects fall to Earth and planets orbit the Sun.`,
      },
      {
        match: /\bwho\s+invented\s+(?:the\s+)?telephone\b/i,
        reply:
          `> **Alexander Graham Bell** was awarded the first practical patent for the **telephone** in **1876**.`,
      },
      {
        match: /\bwho\s+invented\s+(?:the\s+)?(?:light\s*bulb|electric\s+bulb)\b/i,
        reply:
          `> **Thomas Edison** invented the first commercially practical long-lasting incandescent **light bulb** (1879), building on earlier work by Humphry Davy and Joseph Swan.`,
      },
      {
        match: /\bwho\s+invented\s+(?:the\s+)?(?:air\s*plane|aeroplane|airplane)\b/i,
        reply: `> **The Wright Brothers** (Orville and Wilbur Wright) invented and flew the first powered airplane in **1903**.`,
      },
      {
        match: /\bwho\s+invented\s+(?:the\s+)?television\b/i,
        reply: `> **John Logie Baird** demonstrated the world's first working mechanical **television** system in **1926**.`,
      },
      {
        match: /\bwho\s+invented\s+(?:the\s+)?printing\s+press\b/i,
        reply: `> **Johannes Gutenberg** invented the movable-type **printing press** in Europe around **1440**.`,
      },
      {
        match: /\bwho\s+(?:discovered|invented)\s+(?:x[\s-]?rays?|xrays?)\b/i,
        reply: `> **Wilhelm Conrad Röntgen** discovered **X-rays** in **1895** and won the very first Nobel Prize in Physics (1901).`,
      },
      {
        match: /\bwho\s+discovered\s+radium\b/i,
        reply: `> **Marie Curie** and **Pierre Curie** discovered **radium** (and polonium) in **1898**.`,
      },
      {
        match: /\bwho\s+(?:invented|discovered)\s+(?:the\s+)?(?:smallpox\s+)?vaccine|vaccination\b/i,
        reply: `> **Edward Jenner** pioneered the **smallpox vaccine** in **1796**, founding immunology.`,
      },
      {
        match: /\bwho\s+(?:invented|created)\s+(?:the\s+)?(?:world\s+wide\s+web|www)\b/i,
        reply: `> **Sir Tim Berners-Lee** invented the **World Wide Web (WWW)** in **1989** at CERN.`,
      },
      {
        match: /\bfirst\s+president\s+of\s+india\b/i,
        reply: `> **Dr. Rajendra Prasad** was the **first President of India** (1950–1962).`,
      },
      {
        match: /\bfirst\s+prime\s+minister\s+of\s+india\b/i,
        reply: `> **Pandit Jawaharlal Nehru** was the **first Prime Minister of India** (1947–1964).`,
      },
      {
        match: /\bfirst\s+woman\s+prime\s+minister\s+of\s+india\b/i,
        reply: `> **Indira Gandhi** was the **first woman Prime Minister of India** (and first woman Prime Minister in the world: **Sirimavo Bandaranaike** of Sri Lanka).`,
      },
      {
        match: /\bfirst\s+woman\s+president\s+of\s+india\b/i,
        reply: `> **Pratibha Patil** was the **first woman President of India** (2007–2012).`,
      },
      {
        match: /\bfather\s+of\s+(?:the\s+)?(?:indian\s+)?constitution\b/i,
        reply: `> **Dr. B. R. Ambedkar** (Bhimrao Ramji Ambedkar) is known as the **Father / Chief Architect of the Indian Constitution**.`,
      },
      {
        match: /\b(?:father\s+of\s+(?:the\s+)?nation\s*\(?(?:india)?\)?|father\s+of\s+india)\b/i,
        reply: `> **Mahatma Gandhi** (Mohandas Karamchand Gandhi) is honored as the **Father of the Nation** in India.`,
      },
      {
        match: /\biron\s+man\s+of\s+india\b/i,
        reply: `> **Sardar Vallabhbhai Patel** is known as the **Iron Man of India** for uniting over 560 princely states into independent India.`,
      },
      {
        match: /\bmissile\s+man\s+of\s+india\b/i,
        reply: `> **Dr. A. P. J. Abdul Kalam** (11th President of India & aerospace scientist) is known as the **Missile Man of India**.`,
      },
      {
        match: /\bnightingale\s+of\s+india\b/i,
        reply: `> **Sarojini Naidu** is known as the **Nightingale of India** (*Bharat Kokila*) for her poetry and freedom struggle leadership.`,
      },
      {
        match: /\bfirst\s+indian\s+(?:man\s+|person\s+)?in\s+space\b/i,
        reply: `> **Wing Commander Rakesh Sharma** became the **first Indian citizen to travel to space** in **1984** (aboard Soyuz T-11).`,
      },
      {
        match: /\bfirst\s+(?:indian[\s-]+(?:origin|born)\s+)?woman\s+in\s+space\b/i,
        reply: `> **Kalpana Chawla** (first Indian-origin woman in space, 1997) and **Valentina Tereshkova** (first woman in space overall, 1963).`,
      },
      {
        match: /\bfirst\s+(?:man|person|human)\s+(?:to\s+(?:walk|land|step)\s+on\s+(?:the\s+)?moon|on\s+(?:the\s+)?moon)\b/i,
        reply: `> **Neil Armstrong** was the **first person to walk on the Moon** on **July 20, 1969** during **Apollo 11**.`,
      },
      {
        match: /\b(?:nearest|closest)\s+star\s+to\s+(?:the\s+)?earth\b/i,
        reply: `> The **Sun** is the closest star to Earth; after the Sun, the nearest star is **Proxima Centauri** (~4.24 light-years away).`,
      },
      {
        match: /\bfirst\s+(?:artificial\s+)?satellite\b/i,
        reply: `> **Sputnik 1** (launched by the USSR in **1957**) was the **first artificial Earth satellite** (India's first satellite was **Aryabhata** in 1975).`,
      },
      {
        match: /\bfirst\s+indian\s+to\s+win\s+(?:a\s+)?nobel\s+prize\b/i,
        reply: `> **Rabindranath Tagore** won the **first Nobel Prize for India** (Literature, **1913**, for *Gitanjali*). **C. V. Raman** won India's first science Nobel (Physics, 1930).`,
      },
      {
        match: /\bnational\s+animal\s+of\s+india\b/i,
        reply: `> The **Royal Bengal Tiger** (*Panthera tigris tigris*) is the **National Animal of India**.`,
      },
      {
        match: /\bnational\s+bird\s+of\s+india\b/i,
        reply: `> The **Indian Peacock** (*Pavo cristatus*) is the **National Bird of India**.`,
      },
      {
        match: /\bnational\s+flower\s+of\s+india\b/i,
        reply: `> The **Lotus** (*Nelumbo nucifera*) is the **National Flower of India**.`,
      },
      {
        match: /\bnational\s+tree\s+of\s+india\b/i,
        reply: `> The **Indian Banyan Tree** (*Ficus benghalensis*) is the **National Tree of India**.`,
      },
      {
        match: /\bnational\s+fruit\s+of\s+india\b/i,
        reply: `> The **Mango** (*Mangifera indica*) is the **National Fruit of India**.`,
      },
      {
        match: /\bnational\s+(?:river|aquatic\s+river)\s+of\s+india\b|\blongest\s+river\s+(?:of|in)\s+india\b/i,
        reply: `> The **Ganga (Ganges) River** (~2,525 km) is both the **National River** and the **longest river in India**.`,
      },
      {
        match: /\bnational\s+anthem\s+of\s+india\b|\bwho\s+wrote\s+(?:india'?s\s+national\s+anthem|jana\s+gana\s+mana)\b/i,
        reply: `> **Jana Gana Mana** is the **National Anthem of India**, written by **Rabindranath Tagore** (national song: **Vande Mataram** by Bankim Chandra Chatterjee).`,
      },
      {
        match: /\bhow\s+many\s+states\s+(?:are\s+)?(?:there\s+)?in\s+india\b/i,
        reply: `> India has **28 States** and **8 Union Territories**.`,
      },
      {
        match: /\b(?:largest|biggest)\s+state\s+(?:of|in)\s+india\b/i,
        reply: `> **Rajasthan** is the **largest state in India by land area** (and **Uttar Pradesh** is the largest by population).`,
      },
      {
        match: /\bsmallest\s+state\s+(?:of|in)\s+india\b/i,
        reply: `> **Goa** is the **smallest state in India by land area** (and **Sikkim** is the smallest by population).`,
      },
      {
        match: /\bpink\s+city\b/i,
        reply: `> **Jaipur** (the capital of Rajasthan) is known as the **Pink City of India**.`,
      },
      {
        match: /\b(?:silicon\s+valley\s+of\s+india|garden\s+city\s+of\s+india)\b/i,
        reply: `> **Bengaluru** (Karnataka) is called the **Silicon Valley of India** and **Garden City of India**.`,
      },
      {
        match: /\bsorrow\s+of\s+bihar\b/i,
        reply: `> The **Kosi River** is called the **Sorrow of Bihar** because of frequent severe floods caused by shifting river courses.`,
      },
      {
        match: /\bsorrow\s+of\s+bengal\b/i,
        reply: `> The **Damodar River** was historically called the **Sorrow of Bengal** due to monsoon flooding before dams were constructed.`,
      },
      {
        match: /\b(?:largest|biggest)\s+desert\b/i,
        reply:
          `> **Antarctica** (~14 million km²) is the **largest cold/polar desert**, while the **Sahara Desert** (~9.2 million km² in Africa) is the **largest hot desert** in the world.`,
      },
      {
        match: /\bdeepest\s+(?:ocean\s+)?(?:trench|point|part)\b/i,
        reply: `> The **Mariana Trench** (Challenger Deep, ~10,935 meters below sea level in the Pacific Ocean) is the **deepest point on Earth**.`,
      },
      {
        match: /\b(?:largest|biggest)\s+island\b/i,
        reply: `> **Greenland** (~2.16 million km²) is the **world's largest island** (Australia is classified as a continent).`,
      },
      {
        match: /\broof\s+of\s+the\s+world\b/i,
        reply: `> The **Tibetan Plateau** (and nearby Pamir Mountains in Central Asia) is known as the **Roof of the World**.`,
      },
      {
        match: /\bland\s+of\s+(?:the\s+)?rising\s+sun\b/i,
        reply: `> **Japan** (*Nihon / Nippon*, literally "origin of the sun") is known as the **Land of the Rising Sun**.`,
      },
      {
        match: /\bland\s+of\s+(?:the\s+)?midnight\s+sun\b/i,
        reply: `> **Norway** (along with Arctic regions above the Arctic Circle) is famously called the **Land of the Midnight Sun**.`,
      },
      {
        match: /\b(?:largest|biggest)\s+(?:animal|mammal)\b/i,
        reply: `> The **Blue Whale** (reaching ~30 meters and >150 tonnes) is the **largest animal** ever known to have lived on Earth.`,
      },
      {
        match: /\bfastest\s+(?:land\s+)?animal\b/i,
        reply: `> The **Cheetah** (up to ~110–120 km/h) is the **fastest land animal** (the **Peregrine Falcon** is fastest in flight at >320 km/h in a dive).`,
      },
      {
        match: /\bheadquarters?\s+of\s+(?:the\s+)?(?:un|united\s+nations)\b/i,
        reply: `> The headquarters of the **United Nations (UN)** is located in **New York City, USA** (WHO is in **Geneva**, UNESCO is in **Paris**).`,
      },
      {
        match: /\bhow\s+many\s+teeth\b.*\b(?:human|adult)\b|\bteeth\s+in\s+(?:an\s+)?adult\b/i,
        reply: `> An adult human normally has **32 permanent teeth** (children have 20 primary/milk teeth).`,
      },
      {
        match: /\bhow\s+many\s+chambers\b.*\bheart\b|\bchambers\s+(?:in|of)\s+(?:a|the)?\s*human\s+heart\b/i,
        reply: `> The human heart has **4 chambers**: two upper **atria** (left & right) and two lower **ventricles** (left & right).`,
      },
      {
        match: /\b(?:organ\s+(?:(?:that|which)\s+)?(?:purifies|filters|cleans)\s+(?:the\s+)?blood|blood\s+(?:filter|purif(?:ier|ies)))\b/i,
        reply: `> The **kidneys** filter waste products and excess water from blood to produce urine (**lungs** oxygenate blood; **heart** pumps it).`,
      },
      {
        match: /\b(?:master\s+gland|pituitary\s+gland)\b/i,
        reply: `> The **pituitary gland** (at the base of the brain) is called the **master gland** because its hormones control other endocrine glands.`,
      },
      {
        match: /\blargest\s+gland\b/i,
        reply: `> The **liver** is the **largest internal gland** in the human body (producing bile and processing nutrients).`,
      },
      {
        match: /\bnational\s+science\s+day\b/i,
        reply: `> **National Science Day** in India is celebrated every year on **February 28** to commemorate Sir C. V. Raman's discovery of the **Raman Effect** (1928).`,
      },
      {
        match: /\bworld\s+environment\s+day\b/i,
        reply: `> **World Environment Day** is observed annually on **June 5** (teachers' day in India: **September 5**; Earth Day: **April 22**; Yoga Day: **June 21**).`,
      },
    ];

    for (const rule of factRules) {
      if (rule.match.test(low)) return rule.reply;
    }
    return null;
  }

  const STUDY_KNOWLEDGE_KB = [
    {
      match: /\b(?:trigonometry|soh\s*cah\s*toa|sin\s+cos\s+tan|sin\s*30|sin\s*45|sin\s*60)\b/i,
      reply:
        `### 📐 Trigonometry Basics & Standard Values\n\n` +
        `- **Right Triangle Ratios (SOH-CAH-TOA):**\n` +
        `  - \`sin(θ) = Opposite / Hypotenuse\`\n` +
        `  - \`cos(θ) = Adjacent / Hypotenuse\`\n` +
        `  - \`tan(θ) = Opposite / Adjacent = sin(θ) / cos(θ)\`\n` +
        `- **Core Values:**\n` +
        `  - **0°:** \`sin=0\`, \`cos=1\`, \`tan=0\`\n` +
        `  - **30°:** \`sin=1/2\`, \`cos=√3/2\`, \`tan=1/√3\`\n` +
        `  - **45°:** \`sin=1/√2\`, \`cos=1/√2\`, \`tan=1\`\n` +
        `  - **60°:** \`sin=√3/2\`, \`cos=1/2\`, \`tan=√3\`\n` +
        `  - **90°:** \`sin=1\`, \`cos=0\`, \`tan=undefined\``,
    },
    {
      match: /\bpythagor(?:as|ean)\b/i,
      reply:
        `### 📐 Pythagoras Theorem\n\n` +
        `- In any right-angled triangle, the square of the hypotenuse (\`c\`) equals the sum of the squares of the other two sides (\`a\` and \`b\`):\n` +
        `  - **Formula:** \`a² + b² = c²\`\n` +
        `- **Example:** If \`a = 3\` and \`b = 4\`, then \`c = √(3² + 4²) = √(9 + 16) = √25 = 5\`.\n` +
        `- *Tip:* Type \`pythagoras a=6 b=8\` to calculate any sides instantly!`,
    },
    {
      match: /\bohm'?s?\s+law\b/i,
      reply:
        `### ⚡ Ohm's Law\n\n` +
        `- At constant temperature, the current (\`I\`) flowing through a conductor is directly proportional to the voltage (\`V\`) across it:\n` +
        `  - **Formula:** \`V = I × R\` (\`V\` in Volts, \`I\` in Amperes, \`R\` in Ohms \`Ω\`)\n` +
        `- **Rearrangements:** \`I = V / R\` and \`R = V / I\`.\n` +
        `- *Tip:* Try \`voltage i=2 r=5\` for instant calculation!`,
    },
    {
      match: /\b(?:acid|acids|base|bases|alkali|ph\s*scale)\b/i,
      reply:
        `### 🧪 Acids, Bases & the pH Scale\n\n` +
        `- **Acids (pH < 7):** Release hydrogen ions (\`H⁺\`) in water, taste sour, and turn **blue litmus paper red** (e.g., \`HCl\`, lemon juice).\n` +
        `- **Neutral (pH = 7):** Pure water (\`H₂O\`).\n` +
        `- **Bases / Alkalis (pH > 7):** Release hydroxide ions (\`OH⁻\`) in water, taste bitter/feel soapy, and turn **red litmus paper blue** (e.g., \`NaOH\`, soap).\n` +
        `- **Neutralization Reaction:** \`Acid + Base → Salt + Water\`.`,
    },
    {
      match: /\b(?:plant\s+cell|animal\s+cell)\b/i,
      reply:
        `### 🧬 Plant Cell vs. Animal Cell\n\n` +
        `- **Cell Wall:** Present in plant cells (cellulose, rigid shape); **absent** in animal cells.\n` +
        `- **Chloroplasts:** Present in plant cells (for photosynthesis); **absent** in animal cells.\n` +
        `- **Vacuole:** One large central vacuole in plant cells; small temporary vacuoles in animal cells.\n` +
        `- **Shared Organelles:** Both contain a **nucleus**, **mitochondria**, **ribosomes**, **cytoplasm**, and **cell membrane**.`,
    },
    {
      match: /\b(?:mitosis|meiosis)\b/i,
      reply:
        `### 🧬 Mitosis vs. Meiosis\n\n` +
        `- **Mitosis (Body / Somatic Cells):** 1 division → produces **2 genetically identical diploid (\`2n\`) daughter cells** for growth and repair.\n` +
        `- **Meiosis (Sex / Germ Cells):** 2 divisions → produces **4 genetically different haploid (\`n\`) gametes** (sperm/egg) with half the chromosome number.`,
    },
    {
      match: /\b(?:dna|rna|deoxyribonucleic)\b/i,
      reply:
        `### 🧬 DNA vs. RNA\n\n` +
        `- **DNA (Deoxyribonucleic Acid):** Double-stranded helix, uses **deoxyribose** sugar and bases **A, T, C, G** (` + '`A-T, C-G`' + `); stores genetic instructions inside the nucleus.\n` +
        `- **RNA (Ribonucleic Acid):** Usually single-stranded, uses **ribose** sugar and **Uracil (U)** instead of Thymine (**A, U, C, G**); carries instructions from DNA to ribosomes (` + '`mRNA, tRNA, rRNA`' + `) to build proteins.`,
    },
    {
      match: /\b(?:atomic\s+structure|proton|neutron|electron)\b/i,
      reply:
        `### ⚛️ Atomic Structure\n\n` +
        `- **Proton (\`p⁺\`):** Positive charge (\`+1\`), inside the nucleus; **Atomic Number (\`Z\`)** = number of protons.\n` +
        `- **Neutron (\`n⁰\`):** Neutral (\`0\`), inside the nucleus; **Mass Number (\`A\`)** = protons + neutrons.\n` +
        `- **Electron (\`e⁻\`):** Negative charge (\`-1\`), orbits the nucleus in shells (` + '`2n²`' + ` rule).`,
    },
    {
      match: /\b(?:mean|median|mode)\b/i,
      reply:
        `### 📊 Mean, Median & Mode\n\n` +
        `- **Mean (Average):** Sum of all numbers divided by how many values there are.\n` +
        `- **Median (Middle Value):** Sort the numbers from smallest to largest and pick the middle value (average of the middle two if even count).\n` +
        `- **Mode (Most Frequent):** The value that appears most often in the dataset.`,
    },
    {
      match: /\b(?:oop|object\s+oriented|encapsulation|inheritance|polymorphism|abstraction)\b/i,
      reply:
        `### 💻 4 Pillars of Object-Oriented Programming (OOP)\n\n` +
        `1. **Encapsulation:** Bundling data (fields) and methods together inside a class while hiding internal state (\`private\` access).\n` +
        `2. **Abstraction:** Exposing only essential features and hiding complex implementation details.\n` +
        `3. **Inheritance:** Allowing a child class (\`subclass\`) to reuse properties and methods of a parent class.\n` +
        `4. **Polymorphism:** One interface/method name taking multiple forms (method overloading & overriding).`,
    },
    {
      match: /\b(?:dbms|primary\s+key|foreign\s+key|normalization)\b/i,
      reply:
        `### 🗄️ DBMS Core Concepts\n\n` +
        `- **Primary Key:** Uniquely identifies each row (tuple) in a relational table and cannot be \`NULL\` or duplicate.\n` +
        `- **Foreign Key:** Links a row in one table to the Primary Key of another table to enforce referential integrity.\n` +
        `- **Normalization (1NF, 2NF, 3NF, BCNF):** Organizing tables systematically to eliminate data redundancy and update anomalies.`,
    },
    {
      match: /\b(?:stack|queue|linked\s+list|data\s+structure)\b/i,
      reply:
        `### 💻 Essential Data Structures\n\n` +
        `- **Array:** Contiguous memory, \`O(1)\` random index access, fixed/resized size.\n` +
        `- **Linked List:** Nodes pointing to next node, \`O(1)\` head insertion, \`O(n)\` search.\n` +
        `- **Stack (LIFO — Last In, First Out):** \`push()\` and \`pop()\` at the top (used in function calls & undo).\n` +
        `- **Queue (FIFO — First In, First Out):** \`enqueue()\` at rear, \`dequeue()\` at front (used in scheduling & BFS).`,
    },
    {
      match: /\b(?:deadlock|process\s+vs\s+thread|operating\s+system)\b/i,
      reply:
        `### 💻 Operating Systems Key Concepts\n\n` +
        `- **Process vs. Thread:** A **process** is an independent program with its own isolated memory space; **threads** share the same process memory and switch faster.\n` +
        `- **Deadlock (4 Coffman Conditions):** Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait — break any one condition to prevent deadlock.`,
    },
    {
      match: /\b(?:cayley[\s-]+hamilton)\b/i,
      reply: `> **Cayley–Hamilton Theorem:** Every square matrix satisfies its own characteristic equation \`|A − λI| = 0\`. It is used to compute matrix inverses (\`A⁻¹\`) and higher powers of \`A\` directly from its characteristic polynomial.`,
    },
    {
      match: /\b(?:eigenvalue|eigenvalues|eigenvector|eigenvectors|characteristic\s+equation)\b/i,
      reply:
        `> **Eigenvalues & Eigenvectors:** For a square matrix \`A\`, a non-zero vector \`X\` is an eigenvector and \`λ\` is its eigenvalue if \`AX = λX\` (so \`(A − λI)X = 0\`).\n\n` +
        `- **Characteristic Equation:** Solve \`|A − λI| = 0\` to find the eigenvalues \`λ\`.\n` +
        `- **Eigenvectors:** Substitute each \`λ\` back into \`(A − λI)X = 0\` and solve for \`X\`.`,
    },
    {
      match: /\brow\s+matrix\b/i,
      reply: `> A **row matrix** (or row vector) is a matrix having **only 1 row** and any number of columns \`n\` (order \`1 × n\`), for example \`[1  3  5]\`.`,
    },
    {
      match: /\bcolumn\s+matrix\b/i,
      reply: `> A **column matrix** (or column vector) is a matrix having **only 1 column** and any number of rows \`m\` (order \`m × 1\`).`,
    },
    {
      match: /\bsquare\s+matrix\b/i,
      reply: `> A **square matrix** is a matrix in which the number of rows equals the number of columns (\`m = n\`, order \`n × n\`).`,
    },
    {
      match: /\b(?:identity|unit)\s+matrix\b/i,
      reply: `> An **identity (unit) matrix \`Iₙ\`** is a square diagonal matrix of order \`n × n\` whose main diagonal elements are all \`1\` and all other elements are \`0\`.`,
    },
    {
      match: /\b(?:matrix|matrices|types\s+of\s+matri(?:x|ces))\b/i,
      reply:
        `> A **matrix** is a rectangular arrangement of numbers or elements in \`m\` horizontal **rows** and \`n\` vertical **columns** (written as an \`m × n\` matrix \`A = [aᵢⱼ]\`).\n\n` +
        `- **Row Matrix:** Has only 1 row (order \`1 × n\`).\n` +
        `- **Column Matrix:** Has only 1 column (order \`m × 1\`).\n` +
        `- **Square Matrix:** Equal rows and columns (\`m = n\`, order \`n\`).\n` +
        `- **Diagonal & Identity Matrix (\`Iₙ\`):** Square matrix with non-zero diagonal elements (\`Iₙ\` has all diagonal entries = \`1\` and others = \`0\`).`,
    },
  ];

  function matchBuiltInCurriculumReply(userPrompt, displayName) {
    const greetingHit = getGreetingReply(userPrompt, displayName);
    if (greetingHit) return greetingHit;

    const factHit = tryMatchVerifiedStudyFact(userPrompt);
    if (factHit) return factHit;

    const lower = userPrompt.toLowerCase();

    for (const item of STUDY_KNOWLEDGE_KB) {
      if (item.match.test(lower)) {
        return item.reply;
      }
    }

    if (lower.includes('photosynthesis')) {
      return (
        `### Photosynthesis Explained Simply\n\n` +
        `1. **Sunlight capture:** Green chlorophyll inside plant leaves absorbs energy from sunlight.\n` +
        `2. **Water & CO₂ intake:** Roots pull in water (H₂O) and tiny leaf pores take in carbon dioxide (CO₂).\n` +
        `3. **Sugar creation:** The plant converts water and CO₂ into **glucose** (food) and releases **oxygen** (O₂) into the air.`
      );
    }

    if (lower.includes('quadratic')) {
      return (
        `### Solving Quadratic Equations\n\n` +
        `For any equation \`ax^2 + bx + c = 0\`, use the quadratic formula:\n` +
        `- **Example:** Solve \`x^2 - 5x + 6 = 0\`\n` +
        `1. Factor pairs of \`6\` that add up to \`-5\`: \`-2\` and \`-3\`.\n` +
        `2. Rewrite as \`(x - 2)(x - 3) = 0\`.\n` +
        `3. So **\`x = 2\`** or **\`x = 3\`**.`
      );
    }

    if (lower.includes('flashcard') || lower.includes('network')) {
      return (
        `### Computer Networks Flashcards\n\n` +
        `- **HTTP:** Protocol used by web browsers and servers to exchange web pages.\n` +
        `- **DNS:** Translates human domain names (like \`example.com\`) into IP addresses.\n` +
        `- **TCP:** Reliable transport protocol that breaks data into packets and ensures they arrive in order.`
      );
    }

    if (lower.includes('newton') && (lower.includes('law') || lower.includes('motion'))) {
      return (
        `### Newton's Three Laws of Motion\n\n` +
        `1. **First Law (Inertia):** An object stays at rest or keeps moving at constant velocity unless acted on by a net external force.\n` +
        `2. **Second Law (\`F = ma\`):** Force equals mass times acceleration — heavier objects need more force to accelerate at the same rate.\n` +
        `3. **Third Law (Action–Reaction):** Every action force has an equal and opposite reaction force acting on the interacting object.`
      );
    }

    if (lower.includes('study plan') || lower.includes('timetable') || lower.includes('schedule') || lower.includes('exam')) {
      const plan = extractBigQuestionPlan(userPrompt);
      const subjects = plan.topicWords.filter((w) => !['study', 'plan', 'timetable', 'schedule', 'days', 'hours', 'prepare', 'revision'].includes(w));
      const focusLine = subjects.length > 0 ? subjects.slice(0, 5).map((s) => `**${s}**`).join(', ') : '**Core Subjects**';
      return (
        `### 📅 Smart Study Plan for ${displayName}\n\n` +
        `**Focus Areas Detected:** ${focusLine}\n\n` +
        `1. **Morning Block (Concept Mastery — 50 min):** Read active notes and summarize the hardest topic from ${focusLine} without looking.\n` +
        `2. **Afternoon Block (Practice & Problems — 50 min):** Solve 10–15 practice questions or previous exam papers; mark every mistake in a weak-spot list.\n` +
        `3. **Evening Block (Active Recall — 30 min):** Use **Practice Quiz** mode here to test key definitions, formulas, and diagrams.\n` +
        `4. **Before Sleep (15 min):** Quick spaced-repetition review of today's weak spots.`
      );
    }

    return null;
  }

  function getDemoPreviewReply(userPrompt, displayName) {
    const builtIn = matchBuiltInCurriculumReply(userPrompt, displayName);
    if (builtIn) return builtIn;

    const plan = extractBigQuestionPlan(userPrompt);
    const subParts = userPrompt
      .split(/[?;\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 6)
      .slice(0, 4);
    const topicTags = plan.topicWords.length > 0 ? plan.topicWords.slice(0, 6).map((t) => `\`${t}\``).join(' ') : '`general study`';

    const partsBlock =
      subParts.length > 1
        ? `\n\n**Question Breakdown (${subParts.length} parts detected):**\n` +
          subParts.map((part, idx) => `${idx + 1}. **Part ${idx + 1}:** ${part}`).join('\n')
        : '';

    return (
      `### 🧠 Study Answer Guide for ${displayName}\n\n` +
      `**Key Concepts in Your Question:** ${topicTags}${partsBlock}\n\n` +
      `**How to Structure a Complete Answer:**\n` +
      `1. **Definition / Intro:** Clearly define the main term (${plan.topicWords[0] || 'topic'}) in 1–2 sentences.\n` +
      `2. **Core Working / Explanation:** Explain *why* and *how* it works step by step using 3–4 clear bullet points.\n` +
      `3. **Real Example / Equation:** Include one concrete example, diagram label, or formula to lock in full exam marks.\n` +
      `4. **Summary Takeaway:** Conclude with why the concept matters or its main application.`
    );
  }

  function triggerTouchBurst(x, y, sparkCount = 10) {
    const palette = ['#0b2c4d', '#d97706', '#047857', '#1d4ed8', '#9a3412', '#f59e0b'];

    const flash = document.createElement('span');
    flash.className = 'touch-flash';
    flash.style.left = `${x}px`;
    flash.style.top = `${y}px`;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 360);

    const ripple = document.createElement('span');
    ripple.className = 'touch-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.borderColor = palette[Math.floor(Math.random() * palette.length)];
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);

    const outer = document.createElement('span');
    outer.className = 'touch-ripple outer';
    outer.style.left = `${x}px`;
    outer.style.top = `${y}px`;
    document.body.appendChild(outer);
    setTimeout(() => outer.remove(), 820);

    for (let i = 0; i < sparkCount; i += 1) {
      const spark = document.createElement('span');
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45;
      const dist = 32 + Math.random() * 44;
      const color = palette[Math.floor(Math.random() * palette.length)];
      spark.className = 'touch-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.background = color;
      spark.style.color = color;
      spark.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 660);
    }
  }

  function spawnComposerSpark() {
    const rect = el.chatForm.getBoundingClientRect();
    if (!rect.width) return;
    const palette = ['#22d3ee', '#a855f7', '#ec4899', '#34d399', '#fde047'];
    for (let i = 0; i < 2; i += 1) {
      const spark = document.createElement('span');
      const color = palette[Math.floor(Math.random() * palette.length)];
      spark.className = 'typing-spark';
      spark.style.left = `${rect.left + 24 + Math.random() * Math.max(40, rect.width - 100)}px`;
      spark.style.top = `${rect.top + 4}px`;
      spark.style.background = color;
      spark.style.color = color;
      spark.style.setProperty('--sx', `${(Math.random() - 0.5) * 38}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 800);
    }
  }

  function triggerEnterLaunchAnim() {
    el.chatForm.classList.remove('launching', 'is-typing');
    el.typingStatusPill.classList.add('hidden');
    void el.chatForm.offsetWidth;
    el.chatForm.classList.add('launching');
    el.sendBtn.classList.remove('ready', 'sending-launch');
    void el.sendBtn.offsetWidth;
    el.sendBtn.classList.add('sending-launch');

    const rect = el.sendBtn.getBoundingClientRect();
    if (rect.width) {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      triggerTouchBurst(cx, cy, 14);

      const beam = document.createElement('span');
      beam.className = 'enter-beam';
      beam.style.left = `${cx}px`;
      beam.style.top = `${cy - 20}px`;
      document.body.appendChild(beam);
      setTimeout(() => beam.remove(), 500);
    }
    setTimeout(() => {
      el.chatForm.classList.remove('launching');
      el.sendBtn.classList.remove('sending-launch');
    }, 540);
  }

  const QUIZ_TOPIC_BANKS = [
    {
      match: /\b(?:matrix|matrices|row\s+matrix|column\s+matrix|square\s+matrix|eigenvalue|eigenvector|cayley|determinant|unit\s*1)\b/i,
      questions: [
        {
          q: 'A matrix having only 1 row and n columns has order:',
          opts: ['1 × n (Row Matrix)', 'n × 1 (Column Matrix)', 'n × n (Square Matrix)', '1 × 1 (Null Matrix)'],
          ans: 0,
          exp: 'A matrix with 1 row and n columns is called a row matrix of order 1 × n.',
        },
        {
          q: 'A matrix in which the number of rows equals the number of columns (m = n) is called a:',
          opts: ['Row Matrix', 'Square Matrix', 'Column Matrix', 'Scalar Matrix only'],
          ans: 1,
          exp: 'When m = n, the matrix has equal rows and columns and is called a square matrix of order n.',
        },
        {
          q: 'In an Identity Matrix Iₙ, what are the diagonal and non-diagonal elements?',
          opts: [
            'Main diagonal elements are 1; all others are 0',
            'Main diagonal elements are 0; all others are 1',
            'All elements are equal to n',
            'All elements are 1',
          ],
          ans: 0,
          exp: 'An identity matrix has 1 along the principal diagonal and 0 everywhere else.',
        },
        {
          q: 'Which equation gives the eigenvalues λ of a square matrix A?',
          opts: ['|A − λI| = 0', 'A + λI = 0', 'Aᵀ = A', '|A + I| = λ'],
          ans: 0,
          exp: 'Solving the characteristic equation |A − λI| = 0 gives the eigenvalues λ.',
        },
        {
          q: 'What does the Cayley–Hamilton Theorem state?',
          opts: [
            'Every square matrix satisfies its own characteristic equation',
            'Every rectangular matrix has an inverse',
            'The trace equals the determinant for all matrices',
            'Eigenvalues of a matrix are always zero',
          ],
          ans: 0,
          exp: 'Cayley–Hamilton proves that substituting A for λ in |A − λI| = 0 yields the zero matrix.',
        },
        {
          q: 'If matrix A has order 3 × 2, what is the order of its transpose Aᵀ?',
          opts: ['2 × 3', '3 × 2', '3 × 3', '2 × 2'],
          ans: 0,
          exp: 'Taking the transpose swaps rows and columns, changing an m × n matrix into n × m.',
        },
        {
          q: 'Which type of matrix contains only 1 column and m rows?',
          opts: ['Column Matrix (order m × 1)', 'Row Matrix (order 1 × m)', 'Identity Matrix', 'Zero Matrix'],
          ans: 0,
          exp: 'A matrix with a single column and m rows is a column matrix of order m × 1.',
        },
        {
          q: 'For eigenvector X and eigenvalue λ of matrix A, which relation holds true?',
          opts: ['AX = λX (with X ≠ 0)', 'AX = 0 always', 'A + X = λI', 'XᵀA = 0'],
          ans: 0,
          exp: 'By definition, multiplying matrix A by eigenvector X simply scales X by eigenvalue λ.',
        },
      ],
    },
    {
      match: /\b(?:physics|motion|kinetic|newton|force|energy|work|ohm|electricity|speed|velocity)\b/i,
      questions: [
        {
          q: 'What is the formula for Kinetic Energy (KE) of an object of mass m moving at velocity v?',
          opts: ['KE = 0.5 × m × v²', 'KE = m × v', 'KE = m × g × h', 'KE = F / d'],
          ans: 0,
          exp: 'Kinetic energy equals one-half the product of mass and velocity squared: ½mv².',
        },
        {
          q: "According to Newton's Second Law of Motion, force equals:",
          opts: ['Mass × Acceleration (F = m × a)', 'Mass / Velocity', 'Work × Time', 'Distance / Time'],
          ans: 0,
          exp: "Newton's Second Law states F = m × a.",
        },
        {
          q: "Newton's First Law of Motion is also known as the law of:",
          opts: ['Inertia', 'Gravitation', 'Conservation of Charge', 'Refraction'],
          ans: 0,
          exp: 'Objects resist changes in motion unless acted on by a net external force (inertia).',
        },
        {
          q: "What does Ohm's Law state?",
          opts: ['V = I × R', 'P = I / R', 'R = V × I', 'I = V × R'],
          ans: 0,
          exp: 'Voltage (V) equals current (I) multiplied by resistance (R).',
        },
        {
          q: 'How is Work Done calculated when force F moves an object displacement d in the force direction?',
          opts: ['W = F × d', 'W = F / d', 'W = d / F', 'W = m × a²'],
          ans: 0,
          exp: 'Work equals force multiplied by displacement in the direction of force.',
        },
        {
          q: 'What is the SI unit of Power?',
          opts: ['Watt (W)', 'Joule (J)', 'Newton (N)', 'Ohm (Ω)'],
          ans: 0,
          exp: 'Power is work per unit time (J/s), measured in Watts (W).',
        },
        {
          q: "Which statement describes Newton's Third Law?",
          opts: [
            'Every action has an equal and opposite reaction',
            'Energy can be created from nothing',
            'Velocity stays constant during acceleration',
            'Light travels fastest in glass',
          ],
          ans: 0,
          exp: 'Interaction forces between two bodies are always equal in magnitude and opposite in direction.',
        },
      ],
    },
    {
      match: /\b(?:biology|cell|cells|mitochondria|photosynthesis|dna|rna|mitosis|meiosis|genetics|plant|organelle)\b/i,
      questions: [
        {
          q: 'Which organelle produces ATP energy through cellular respiration?',
          opts: ['Mitochondria', 'Golgi apparatus', 'Lysosome', 'Centriole'],
          ans: 0,
          exp: 'Mitochondria generate ATP and are known as the powerhouse of the cell.',
        },
        {
          q: 'What are the two main products of photosynthesis?',
          opts: ['Glucose and Oxygen', 'Carbon dioxide and Water', 'Nitrogen and Lactic acid', 'Urea and Methane'],
          ans: 0,
          exp: 'Chloroplasts use sunlight, CO₂, and H₂O to produce glucose and release oxygen.',
        },
        {
          q: 'What is the primary role of ribosomes in a cell?',
          opts: ['Protein synthesis', 'Water storage', 'Cell wall rigidity', 'DNA replication only'],
          ans: 0,
          exp: 'Ribosomes assemble amino acids to build proteins in both prokaryotic and eukaryotic cells.',
        },
        {
          q: 'Which structures are found in plant cells but absent in animal cells?',
          opts: ['Cell wall and Chloroplasts', 'Nucleus and Mitochondria', 'Ribosomes and Cytoplasm', 'Cell membrane and Nucleus'],
          ans: 0,
          exp: 'Plant cells have a cellulose cell wall and chloroplasts for photosynthesis.',
        },
        {
          q: 'Which nitrogen base is present in RNA instead of Thymine (found in DNA)?',
          opts: ['Uracil (U)', 'Adenine (A)', 'Cytosine (C)', 'Guanine (G)'],
          ans: 0,
          exp: 'RNA pairs Adenine with Uracil (A, U, C, G) instead of Thymine.',
        },
        {
          q: 'Mitosis of a diploid body cell produces:',
          opts: [
            '2 genetically identical diploid (2n) cells',
            '4 genetically different haploid (n) gametes',
            '1 giant multinucleated gamete',
            'No DNA copy',
          ],
          ans: 0,
          exp: 'Mitosis produces 2 identical daughter cells for growth and tissue repair.',
        },
        {
          q: 'Meiosis produces how many haploid gametes?',
          opts: ['4 genetically varied haploid (n) cells', '2 identical diploid (2n) cells', '1 diploid zygote', '8 bacterial spores'],
          ans: 0,
          exp: 'Meiosis involves two divisions and halves chromosome number to create 4 haploid gametes.',
        },
      ],
    },
    {
      match: /\b(?:chemistry|acid|acids|base|bases|alkali|ph|water|atom|atomic|proton|neutron|electron|molecule)\b/i,
      questions: [
        {
          q: 'What is the chemical formula and bond nature of pure water?',
          opts: ['H₂O, a polar molecule', 'H₂O₂, a non-polar gas', 'CO₂, an ionic crystal', 'HO₂, a strong acid'],
          ans: 0,
          exp: 'Water (H₂O) consists of 2 hydrogen atoms and 1 oxygen atom forming a polar molecule.',
        },
        {
          q: 'On the pH scale (0 to 14), what range indicates an acidic solution?',
          opts: ['Below 7 (pH < 7)', 'Exactly 7', 'Above 7 (pH > 7)', 'Between 10 and 14'],
          ans: 0,
          exp: 'pH < 7 is acidic, pH = 7 is neutral, and pH > 7 is basic/alkaline.',
        },
        {
          q: 'How does an acid affect litmus paper?',
          opts: ['Turns blue litmus paper red', 'Turns red litmus paper blue', 'Turns both yellow', 'Has no effect on indicators'],
          ans: 0,
          exp: 'Acids release H⁺ ions and turn blue litmus paper red; bases turn red litmus blue.',
        },
        {
          q: 'What are the products of a neutralization reaction between an Acid and a Base?',
          opts: ['Salt and Water', 'Oxygen and Carbon', 'Hydrogen peroxide only', 'Pure metal'],
          ans: 0,
          exp: 'Acid + Base → Salt + Water.',
        },
        {
          q: 'The Atomic Number (Z) of an element equals the number of:',
          opts: ['Protons in its nucleus', 'Neutrons only', 'Protons + Neutrons', 'Valence shells'],
          ans: 0,
          exp: 'Atomic number Z equals the number of protons; Mass number A equals protons + neutrons.',
        },
        {
          q: 'Which subatomic particle carries a negative (-1) electric charge?',
          opts: ['Electron', 'Proton', 'Neutron', 'Alpha nucleus'],
          ans: 0,
          exp: 'Electrons (-1) orbit the nucleus, while protons (+1) and neutrons (0) sit inside it.',
        },
      ],
    },
    {
      match: /\b(?:algorithm|algorithms|binary\s+search|stack|queue|oop|dbms|database|network|operating\s+system|data\s+structure|computer)\b/i,
      questions: [
        {
          q: 'What is the time complexity of Binary Search on a sorted array of n items?',
          opts: ['O(log n)', 'O(n²)', 'O(2ⁿ)', 'O(n!)'],
          ans: 0,
          exp: 'Binary search halves the remaining search space on every comparison, giving O(log n).',
        },
        {
          q: 'Which order does a Stack data structure follow?',
          opts: ['LIFO (Last-In, First-Out)', 'FIFO (First-In, First-Out)', 'Random priority only', 'Sorted alphabetical order'],
          ans: 0,
          exp: 'A stack pushes and pops from the top (LIFO), whereas a queue follows FIFO.',
        },
        {
          q: 'Which order does a Queue data structure follow?',
          opts: ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Bottom-up tree traversal', 'Binary heap order'],
          ans: 0,
          exp: 'Elements enqueue at the rear and dequeue from the front in FIFO order.',
        },
        {
          q: 'Which DBMS constraint uniquely identifies every row and cannot be NULL?',
          opts: ['Primary Key', 'Foreign Key', 'Group By', 'Wildcard Index'],
          ans: 0,
          exp: 'A Primary Key uniquely identifies each record in a table and must be non-NULL and unique.',
        },
        {
          q: 'Which OOP pillar bundles data and methods together while hiding internal state?',
          opts: ['Encapsulation', 'Recursion', 'Normalization', 'Paging'],
          ans: 0,
          exp: 'Encapsulation wraps data and methods inside a class and protects internal fields.',
        },
        {
          q: 'What does DNS do in Computer Networks?',
          opts: [
            'Translates domain names (like example.com) into IP addresses',
            'Encrypts hard drives locally',
            'Compresses audio waveforms',
            'Manages CPU registers',
          ],
          ans: 0,
          exp: 'The Domain Name System resolves human-readable hostnames to numeric IP addresses.',
        },
        {
          q: 'What is the main difference between a Process and a Thread?',
          opts: [
            'Processes have isolated memory; threads share memory within a process',
            'Threads cannot run inside a CPU',
            'Processes share identical stack pointers always',
            'Threads require separate motherboards',
          ],
          ans: 0,
          exp: 'A process runs in an isolated address space, while threads inside one process share memory.',
        },
      ],
    },
    {
      match: /\b(?:math|maths|trigonometry|pythagor|quadratic|algebra|calculus|mean|median|mode|circle|geometry)\b/i,
      questions: [
        {
          q: 'In a right triangle (SOH-CAH-TOA), sin(θ) equals:',
          opts: ['Opposite / Hypotenuse', 'Adjacent / Hypotenuse', 'Opposite / Adjacent', 'Hypotenuse / Adjacent'],
          ans: 0,
          exp: 'Sine equals Opposite divided by Hypotenuse.',
        },
        {
          q: 'What is the exact value of sin(30°)?',
          opts: ['1/2 (0.5)', '1', '√3/2', '0'],
          ans: 0,
          exp: 'sin(30°) = 1/2, while cos(30°) = √3/2.',
        },
        {
          q: 'What is the value of tan(45°)?',
          opts: ['1', '0', '√3', '1/2'],
          ans: 0,
          exp: 'Since sin(45°) = cos(45°), tan(45°) = 1.',
        },
        {
          q: 'If a right triangle has legs a = 3 and b = 4, what is hypotenuse c?',
          opts: ['5', '7', '12', '25'],
          ans: 0,
          exp: 'By Pythagoras theorem: c = √(3² + 4²) = √25 = 5.',
        },
        {
          q: 'For quadratic equation ax² + bx + c = 0, when discriminant D = b² − 4ac > 0, the equation has:',
          opts: ['Two distinct real roots', 'No real roots', 'Exactly one repeated root', 'Zero coefficients'],
          ans: 0,
          exp: 'D > 0 gives two distinct real roots; D = 0 gives one repeated root; D < 0 gives complex roots.',
        },
        {
          q: 'Which statistical measure gives the middle value of a sorted list?',
          opts: ['Median', 'Mean', 'Mode', 'Standard deviation'],
          ans: 0,
          exp: 'Median is the middle number after sorting values from smallest to largest.',
        },
      ],
    },
    {
      match: /\b(?:gk|g\.?k\.?|general\s+knowledge|trivia|history|geography|india|world|capitals?|symbols?|inventions?|solar\s+system|planets?|currencies)\b/i,
      questions: [
        {
          q: 'Which planet is known as the Red Planet?',
          opts: ['Mars', 'Jupiter', 'Venus', 'Mercury'],
          ans: 0,
          exp: 'Iron oxide (rust) on its surface gives Mars its reddish color.',
        },
        {
          q: 'Which is the largest planet in our Solar System?',
          opts: ['Jupiter', 'Saturn', 'Neptune', 'Earth'],
          ans: 0,
          exp: 'Jupiter is the 5th planet and largest gas giant in the Solar System.',
        },
        {
          q: 'Which planet is known as the Morning Star / Evening Star and hottest planet?',
          opts: ['Venus', 'Mercury', 'Mars', 'Uranus'],
          ans: 0,
          exp: 'Venus has a thick CO₂ greenhouse atmosphere making it the hottest planet (~465 °C).',
        },
        {
          q: 'What is the chemical symbol for Gold?',
          opts: ['Au', 'Ag', 'Fe', 'Gd'],
          ans: 0,
          exp: 'Gold has symbol Au (from Latin aurum) and atomic number 79.',
        },
        {
          q: 'Who was the first President of India?',
          opts: ['Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Dr. B. R. Ambedkar', 'Sardar Patel'],
          ans: 0,
          exp: 'Dr. Rajendra Prasad served as India’s first President from 1950 to 1962.',
        },
        {
          q: 'Who is known as the Father of the Indian Constitution?',
          opts: ['Dr. B. R. Ambedkar', 'Mahatma Gandhi', 'Subhas Chandra Bose', 'Sarojini Naidu'],
          ans: 0,
          exp: 'Dr. Bhimrao Ramji Ambedkar chaired the Drafting Committee of the Indian Constitution.',
        },
        {
          q: 'What is the currency of Japan?',
          opts: ['Yen', 'Won', 'Yuan', 'Baht'],
          ans: 0,
          exp: 'Japan uses the Japanese Yen (¥ / JPY).',
        },
        {
          q: 'Which is the longest river in the world?',
          opts: ['Nile River', 'Yangtze River', 'Ganga River', 'Mississippi River'],
          ans: 0,
          exp: 'The Nile River (~6,650 km in Africa) is the longest river; the Amazon has the largest discharge.',
        },
        {
          q: 'Which metal is liquid at room temperature?',
          opts: ['Mercury', 'Sodium', 'Lead', 'Zinc'],
          ans: 0,
          exp: 'Mercury (Hg) is liquid at standard room temperature.',
        },
        {
          q: 'What is the SI unit of Force?',
          opts: ['Newton (N)', 'Joule (J)', 'Watt (W)', 'Pascal (Pa)'],
          ans: 0,
          exp: 'Force is measured in Newtons (1 N = 1 kg·m/s²).',
        },
        {
          q: 'How many bones are present in an adult human body?',
          opts: ['206', '180', '256', '300'],
          ans: 0,
          exp: 'An adult human skeleton has 206 bones.',
        },
        {
          q: 'Which gas is most abundant (~78%) in Earth’s atmosphere?',
          opts: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'],
          ans: 0,
          exp: 'Earth’s air consists of roughly 78% Nitrogen and 21% Oxygen.',
        },
        {
          q: 'Which organ filters and purifies blood in the human body?',
          opts: ['Kidneys', 'Heart', 'Stomach', 'Pancreas'],
          ans: 0,
          exp: 'Kidneys filter waste products and excess fluid from the blood.',
        },
        {
          q: 'Which country is known as the Land of the Rising Sun?',
          opts: ['Japan', 'Norway', 'South Korea', 'Thailand'],
          ans: 0,
          exp: 'Japan (Nihon / Nippon) translates to "origin of the sun".',
        },
        {
          q: 'What is the largest state in India by area?',
          opts: ['Rajasthan', 'Maharashtra', 'Madhya Pradesh', 'Gujarat'],
          ans: 0,
          exp: 'Rajasthan is India’s largest state by land area; Goa is the smallest.',
        },
        {
          q: 'Who discovered penicillin in 1928?',
          opts: ['Alexander Fleming', 'Louis Pasteur', 'Edward Jenner', 'Marie Curie'],
          ans: 0,
          exp: 'Alexander Fleming discovered penicillin, the first true antibiotic.',
        },
        {
          q: 'Which vitamin is produced in the skin through sunlight exposure?',
          opts: ['Vitamin D', 'Vitamin C', 'Vitamin A', 'Vitamin K'],
          ans: 0,
          exp: 'Sunlight stimulates Vitamin D synthesis for healthy bones.',
        },
        {
          q: 'Which is the deepest ocean trench on Earth?',
          opts: ['Mariana Trench', 'Tonga Trench', 'Java Trench', 'Puerto Rico Trench'],
          ans: 0,
          exp: 'Challenger Deep in the Mariana Trench reaches ~10,935 meters below sea level.',
        },
      ],
    },
  ];

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleQuestionChoices(item) {
    const tagged = (item.opts || []).map((text, idx) => ({ text, isCorrect: idx === item.ans }));
    const mixed = shuffleArray(tagged);
    return {
      question: item.q,
      options: mixed.map((x) => x.text),
      answerIndex: Math.max(0, mixed.findIndex((x) => x.isCorrect)),
      explanation: item.exp || '',
    };
  }

  const FUZZY_TOPIC_CANON = {
    matrix: 'Matrices',
    matrices: 'Matrices',
    matix: 'Matrices',
    matrice: 'Matrices',
    calculus: 'Calculus',
    calclus: 'Calculus',
    physics: 'Physics',
    physcs: 'Physics',
    phisics: 'Physics',
    biology: 'Biology',
    biolgy: 'Biology',
    chemistry: 'Chemistry',
    chemsitry: 'Chemistry',
    chemstry: 'Chemistry',
    photosynthesis: 'Photosynthesis',
    fotosynthesis: 'Photosynthesis',
    mitochondria: 'Mitochondria & Cells',
    trigonometry: 'Trigonometry',
    trignometry: 'Trigonometry',
    quadratic: 'Quadratic Equations',
    pythagoras: 'Pythagoras Theorem',
    algorithm: 'Algorithms',
    algorithms: 'Algorithms',
    database: 'Database Systems',
    eigenvalue: 'Matrices & Eigenvalues',
    eigenvalues: 'Matrices & Eigenvalues',
    determinant: 'Matrices & Determinants',
    thermodynamics: 'Thermodynamics',
    electricity: 'Electricity & Ohm Law',
    genetics: 'Genetics & DNA',
    geometry: 'Geometry',
    algebra: 'Algebra',
    gk: 'General Knowledge (GK)',
    generalknowledge: 'General Knowledge (GK)',
    geography: 'History & Geography',
    history: 'History & Geography',
    india: 'India GK',
    planets: 'Solar System & Planets',
    solar: 'Solar System & Planets',
  };

  function damerauLevenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i += 1) dp[i][0] = i;
    for (let j = 0; j <= n; j += 1) dp[0][j] = j;
    for (let i = 1; i <= m; i += 1) {
      for (let j = 1; j <= n; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
        }
      }
    }
    return dp[m][n];
  }

  function resolveFuzzyQuizTopic(rawTopic) {
    const clean = String(rawTopic || '').trim();
    if (!clean) return { displayTopic: '', searchTopic: '' };
    const words = clean.toLowerCase().split(/\s+/).filter(Boolean);
    const canonKeys = Object.keys(FUZZY_TOPIC_CANON);
    const mappedParts = [];
    let correctedAny = false;

    for (const w of words) {
      const strip = w.replace(/[^a-z0-9]/g, '');
      if (strip.length < 4) continue;
      if (FUZZY_TOPIC_CANON[strip]) {
        mappedParts.push(FUZZY_TOPIC_CANON[strip]);
        if (strip !== FUZZY_TOPIC_CANON[strip].toLowerCase()) correctedAny = true;
        continue;
      }
      let bestKey = '';
      let bestDist = 99;
      const maxDist = strip.length >= 7 ? 2 : 1;
      for (const k of canonKeys) {
        if (Math.abs(k.length - strip.length) > maxDist) continue;
        const d = damerauLevenshtein(strip, k);
        if (d <= maxDist && d < bestDist) {
          bestDist = d;
          bestKey = k;
        }
      }
      if (bestKey) {
        mappedParts.push(FUZZY_TOPIC_CANON[bestKey]);
        correctedAny = true;
      }
    }

    if (mappedParts.length > 0) {
      const uniqueTopics = [...new Set(mappedParts)].join(' & ');
      return {
        displayTopic: correctedAny && clean.toLowerCase() !== uniqueTopics.toLowerCase() ? `${uniqueTopics} (${clean})` : clean,
        searchTopic: `${uniqueTopics} ${clean}`,
      };
    }
    return { displayTopic: clean, searchTopic: clean };
  }

  function generateMatrixComputationQuestions(needCount) {
    const out = [];
    // 1. 2x2 Determinants |A| = ad - bc
    const detSeeds = [
      [2, 3, 1, 4], [5, 2, 3, 4], [4, 1, 2, 3], [6, 5, 2, 3], [3, 2, 1, 5],
      [7, 4, 2, 3], [5, 1, 4, 2], [8, 3, 2, 1], [6, 2, 3, 4], [4, 3, 5, 6],
      [9, 2, 4, 1], [3, 5, 1, 4], [7, 2, 5, 3], [2, 6, 1, 5],
    ];
    for (const [a, b, c, d] of detSeeds) {
      if (out.length >= needCount) break;
      const det = a * d - b * c;
      const d1 = a * d + b * c;
      const d2 = a * c - b * d;
      const d3 = det + 2;
      const opts = [...new Set([String(det), String(d1), String(d2), String(d3), String(det - 3)])].slice(0, 4);
      while (opts.length < 4) opts.push(String(det + opts.length + 1));
      out.push(
        shuffleQuestionChoices({
          q: `Find the determinant of the 2×2 matrix [[${a}, ${b}], [${c}, ${d}]]:`,
          opts,
          ans: 0,
          exp: `det = (${a} × ${d}) − (${b} × ${c}) = ${a * d} − ${b * c} = ${det}.`,
        })
      );
    }

    // 2. Trace & Eigenvalue sum/product
    const traceSeeds = [
      [3, 1, 2, 5], [4, 2, 1, 6], [7, 3, 2, 4], [5, 4, 1, 8], [2, 5, 3, 9],
      [6, 1, 4, 7], [8, 2, 5, 3], [9, 4, 2, 6], [1, 3, 2, 7], [4, 5, 2, 9],
    ];
    for (const [a, b, c, d] of traceSeeds) {
      if (out.length >= needCount) break;
      const tr = a + d;
      const opts = [...new Set([String(tr), String(b + c), String(a * d), String(tr + 3), String(tr - 2)])].slice(0, 4);
      out.push(
        shuffleQuestionChoices({
          q: `What is the trace (sum of eigenvalues) of matrix [[${a}, ${b}], [${c}, ${d}]]?`,
          opts,
          ans: 0,
          exp: `Trace = main diagonal sum = ${a} + ${d} = ${tr} (which equals λ₁ + λ₂).`,
        })
      );
    }

    // 3. Matrix multiplication dimensions
    const dimSeeds = [
      [2, 3, 4], [3, 2, 5], [4, 3, 2], [1, 4, 3], [3, 5, 2],
      [2, 4, 6], [5, 3, 4], [4, 2, 1], [6, 2, 3], [3, 4, 5],
    ];
    for (const [r, k, c] of dimSeeds) {
      if (out.length >= needCount) break;
      const ansStr = `${r} × ${c}`;
      const opts = [...new Set([ansStr, `${c} × ${r}`, `${k} × ${k}`, `${r} × ${k}`, `${k} × ${c}`])].slice(0, 4);
      out.push(
        shuffleQuestionChoices({
          q: `If matrix A has order ${r} × ${k} and matrix B has order ${k} × ${c}, what is the order of product AB?`,
          opts,
          ans: 0,
          exp: `When multiplying (${r} × ${k}) by (${k} × ${c}), inner dimensions (${k}) match and output order is ${r} × ${c}.`,
        })
      );
    }

    // 4. Scalar multiplication & Transpose lookup
    const scalarSeeds = [
      [2, 3, 5, 1, 4], [3, 4, 2, 6, 1], [4, 2, 7, 3, 5], [5, 1, 6, 2, 3],
      [2, 6, 3, 4, 8], [3, 5, 1, 2, 7], [4, 3, 2, 5, 6], [2, 7, 4, 3, 1],
    ];
    for (const [k, a, b, c, d] of scalarSeeds) {
      if (out.length >= needCount) break;
      const val = k * b;
      const opts = [...new Set([String(val), String(k + b), String(k * c), String(val + k), String(b)])].slice(0, 4);
      out.push(
        shuffleQuestionChoices({
          q: `If A = [[${a}, ${b}], [${c}, ${d}]], what is the top-right entry of ${k}A?`,
          opts,
          ans: 0,
          exp: `Multiplying matrix A by scalar ${k} multiplies each entry by ${k}: ${k} × ${b} = ${val}.`,
        })
      );
    }

    // 5. Transpose order & singular matrices
    const extraDims = [[2, 5], [4, 3], [5, 1], [1, 6], [4, 2], [6, 3]];
    for (const [r, c] of extraDims) {
      if (out.length >= needCount) break;
      out.push(
        shuffleQuestionChoices({
          q: `If matrix M has order ${r} × ${c}, what is the order of its transpose Mᵀ?`,
          opts: [`${c} × ${r}`, `${r} × ${c}`, `${r} × ${r}`, `${c} × ${c}`],
          ans: 0,
          exp: `Transpose swaps rows and columns, turning ${r} × ${c} into ${c} × ${r}.`,
        })
      );
    }

    return out;
  }

  function generateSubjectComputationQuestions(searchTopic, needCount) {
    const out = [];
    if (/\b(?:matrix|matrices|eigen|determinant|calculus|unit\s*1)\b/i.test(searchTopic)) {
      out.push(...generateMatrixComputationQuestions(needCount));
    }
    if (/\b(?:physics|motion|kinetic|newton|force|energy|ohm|electricity|work|speed)\b/i.test(searchTopic)) {
      const kePairs = [[2, 3], [4, 5], [2, 6], [6, 4], [8, 3], [10, 2], [4, 4], [6, 5], [2, 8], [10, 4]];
      for (const [m, v] of kePairs) {
        if (out.length >= needCount) break;
        const ke = 0.5 * m * v * v;
        const opts = [...new Set([`${ke} J`, `${m * v} J`, `${m * v * v} J`, `${ke + 10} J`])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `Calculate the kinetic energy of a ${m} kg object moving at ${v} m/s (KE = 0.5mv²):`,
          opts,
          ans: 0,
          exp: `KE = 0.5 × ${m} × ${v}² = ${ke} J.`,
        }));
      }
      const fPairs = [[2, 5], [3, 4], [6, 3], [5, 6], [8, 2], [10, 4], [7, 3], [9, 2], [4, 7], [12, 3]];
      for (const [m, a] of fPairs) {
        if (out.length >= needCount) break;
        const f = m * a;
        const opts = [...new Set([`${f} N`, `${m + a} N`, `${Math.round((m / a) * 10) / 10} N`, `${f + m} N`])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `What force is needed to accelerate a ${m} kg mass by ${a} m/s² (F = ma)?`,
          opts,
          ans: 0,
          exp: `F = ${m} × ${a} = ${f} N.`,
        }));
      }
      const ohmPairs = [[2, 5], [3, 4], [4, 6], [5, 10], [2, 12], [6, 3], [3, 8], [5, 4]];
      for (const [i, r] of ohmPairs) {
        if (out.length >= needCount) break;
        const v = i * r;
        const opts = [...new Set([`${v} V`, `${i + r} V`, `${v * 2} V`, `${Math.abs(r - i)} V`])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `Using Ohm's Law (V = I × R), find voltage when current is ${i} A and resistance is ${r} Ω:`,
          opts,
          ans: 0,
          exp: `V = ${i} × ${r} = ${v} V.`,
        }));
      }
      const workPairs = [[10, 4], [15, 6], [20, 5], [12, 8], [25, 4], [30, 3], [18, 5], [40, 2], [22, 6], [50, 3]];
      for (const [f, d] of workPairs) {
        if (out.length >= needCount) break;
        const w = f * d;
        const opts = [...new Set([`${w} J`, `${f + d} J`, `${w + 15} J`, `${Math.round(w / 2)} J`])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `How much Work Done (W = F × d) occurs when a ${f} N force moves an object ${d} m?`,
          opts,
          ans: 0,
          exp: `Work = ${f} × ${d} = ${w} J.`,
        }));
      }
      const speedPairs = [[100, 10], [120, 6], [150, 5], [200, 8], [90, 3], [240, 12], [180, 9], [300, 15]];
      for (const [dist, t] of speedPairs) {
        if (out.length >= needCount) break;
        const spd = dist / t;
        const opts = [...new Set([`${spd} m/s`, `${spd * 2} m/s`, `${dist - t} m/s`, `${spd + 5} m/s`])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `An object travels ${dist} m in ${t} seconds. What is its average speed?`,
          opts,
          ans: 0,
          exp: `Speed = distance / time = ${dist} / ${t} = ${spd} m/s.`,
        }));
      }
    }
    if (/\b(?:math|maths|algebra|trigonometry|quadratic|pythagor|geometry|mean|calculus)\b/i.test(searchTopic)) {
      const quadSeeds = [[1, 5, 6], [1, 4, 4], [1, 2, 5], [2, 6, 3], [1, 6, 9], [1, 3, 7], [3, 6, 2], [1, 7, 10]];
      for (const [a, b, c] of quadSeeds) {
        if (out.length >= needCount) break;
        const disc = b * b - 4 * a * c;
        const nature = disc > 0 ? 'Two distinct real roots' : disc === 0 ? 'One repeated real root' : 'Complex roots';
        out.push(shuffleQuestionChoices({
          q: `What is the discriminant D = b² − 4ac of ${a}x² + ${b}x + ${c} = 0?`,
          opts: [`D = ${disc} (${nature})`, `D = ${b * b + 4 * a * c}`, `D = ${b - 4 * a}`, `D = ${a * c}`],
          ans: 0,
          exp: `D = ${b}² − 4(${a})(${c}) = ${b * b} − ${4 * a * c} = ${disc}.`,
        }));
      }
      const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25], [9, 40, 41], [12, 16, 20]];
      for (const [a, b, c] of triples) {
        if (out.length >= needCount) break;
        out.push(shuffleQuestionChoices({
          q: `In a right triangle with legs a = ${a} and b = ${b}, find hypotenuse c:`,
          opts: [String(c), String(a + b), String(c + 2), String(Math.abs(b - a))],
          ans: 0,
          exp: `c = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${c}.`,
        }));
      }
      const pcts = [[10, 200], [25, 80], [20, 150], [15, 200], [50, 90], [30, 120], [40, 250], [12, 50]];
      for (const [p, n] of pcts) {
        if (out.length >= needCount) break;
        const ansVal = (p / 100) * n;
        const opts = [...new Set([String(ansVal), String(ansVal + 10), String(Math.round(ansVal / 2)), String(ansVal * 2)])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `Calculate ${p}% of ${n}:`,
          opts,
          ans: 0,
          exp: `(${p} / 100) × ${n} = ${ansVal}.`,
        }));
      }
    }
    if (/\b(?:computer|algorithm|stack|queue|binary)\b/i.test(searchTopic)) {
      const bins = [5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 18, 21, 25, 32];
      for (const num of bins) {
        if (out.length >= needCount) break;
        const bStr = num.toString(2);
        const w1 = (num + 1).toString(2);
        const w2 = (num - 1).toString(2);
        const w3 = (num + 3).toString(2);
        const opts = [...new Set([bStr, w1, w2, w3])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `What is the binary representation of decimal number ${num}?`,
          opts,
          ans: 0,
          exp: `Converting ${num} to base 2 gives ${bStr}.`,
        }));
      }
    }
    if (/\b(?:chemistry|acid|base|ph|atom|atomic|water|biology|cell|dna)\b/i.test(searchTopic)) {
      const phVals = [1, 2, 3, 5, 7, 8, 10, 12, 13, 14];
      for (const ph of phVals) {
        if (out.length >= needCount) break;
        const ansLabel = ph < 7 ? 'Acidic' : ph === 7 ? 'Neutral' : 'Basic (Alkaline)';
        out.push(shuffleQuestionChoices({
          q: `A solution measured at pH = ${ph} is classified as:`,
          opts: [ansLabel, ph < 7 ? 'Basic (Alkaline)' : 'Acidic', ph === 7 ? 'Strong Acid' : 'Neutral', 'Radioactive'],
          ans: 0,
          exp: `On the 0–14 pH scale, pH < 7 is acidic, pH = 7 is neutral, and pH > 7 is basic.`,
        }));
      }
      const elements = [
        ['Carbon', 6, 12], ['Nitrogen', 7, 14], ['Oxygen', 8, 16],
        ['Sodium', 11, 23], ['Magnesium', 12, 24], ['Aluminum', 13, 27],
        ['Chlorine', 17, 35], ['Calcium', 20, 40],
      ];
      for (const [name, z, a] of elements) {
        if (out.length >= needCount) break;
        const nCount = a - z;
        const opts = [...new Set([String(nCount), String(z), String(a), String(a + z)])].slice(0, 4);
        out.push(shuffleQuestionChoices({
          q: `${name} has Atomic Number Z = ${z} and Mass Number A = ${a}. How many neutrons are in its nucleus?`,
          opts,
          ans: 0,
          exp: `Number of neutrons = A − Z = ${a} − ${z} = ${nCount}.`,
        }));
      }
    }
    return out;
  }

  function buildQuizFromReadableFiles(attachments, count) {
    const readable = attachments.filter((a) => a.textContent && !a.garbledHandwriting);
    if (readable.length === 0) return [];

    const facts = [];
    const allUnits = [];
    for (const file of readable) {
      const { units } = extractStudyUnits(file.textContent);
      for (const u of units) {
        if (u.isHeading) continue;
        allUnits.push(u);
        const stripped = u.text.replace(/^(?:\d+[.)]\s*|[-*•]\s*)/, '').trim();
        let subject = '';
        let factBody = '';

        const colonMatch = stripped.match(/^([^:]{3,90}):\s+([^.!?]{6,160})/);
        if (colonMatch) {
          const rawSubj = colonMatch[1].trim();
          subject = rawSubj.includes(' - ') ? rawSubj.split(' - ').pop().trim() : rawSubj;
          factBody = colonMatch[2].trim().replace(/[.;,]+$/, '');
        } else {
          const verbMatch = stripped.match(
            /^([A-Za-z][A-Za-z0-9\s()-]{2,55}?)\s+(?:is\s+the|is\s+a|is\s+an|is|are|equals|uses|produces|runs\s+in|follows|build|consists\s+of)\s+([^.!?]{6,150})/i
          );
          if (verbMatch) {
            const rawSubj = verbMatch[1].trim();
            subject = rawSubj.includes(' - ') ? rawSubj.split(' - ').pop().trim() : rawSubj;
            factBody = verbMatch[2].trim().replace(/[.;,]+$/, '');
          }
        }

        if (subject.length >= 3 && factBody.length >= 6 && subject.toLowerCase() !== factBody.toLowerCase()) {
          facts.push({ subject, factBody, full: u.text });
        }
      }
    }

    if (facts.length === 0 && allUnits.length === 0) return [];
    const poolBodies = facts.map((f) => f.factBody);
    const poolSubjects = facts.map((f) => f.subject);
    const out = [];

    for (const f of shuffleArray(facts)) {
      if (out.length >= count) break;
      const distractors = shuffleArray(poolBodies.filter((b) => b !== f.factBody && b.length >= 5)).slice(0, 3);
      while (distractors.length < 3) {
        distractors.push(`Unrelated property #${distractors.length + 1}`);
      }
      out.push(
        shuffleQuestionChoices({
          q: `According to your notes, what is true about "${f.subject}"?`,
          opts: [f.factBody, ...distractors],
          ans: 0,
          exp: f.full,
        })
      );
    }

    // Second pass: term identification MCQs when more questions are requested
    for (const f of shuffleArray(facts)) {
      if (out.length >= count) break;
      const distractors = shuffleArray(poolSubjects.filter((s) => s !== f.subject)).slice(0, 3);
      if (distractors.length < 3) continue;
      out.push(
        shuffleQuestionChoices({
          q: `Which topic in your notes matches: "${f.factBody}"?`,
          opts: [f.subject, ...distractors],
          ans: 0,
          exp: f.full,
        })
      );
    }
    return out;
  }

  async function synthesizeQuizFromWikipedia(topic, count) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return [];
    try {
      const res = await searchAndExtractWikipedia(topic, { limit: 3, exSentences: 9, host: 'en.wikipedia.org' });
      const articles = res.articles || [];
      if (articles.length === 0) return [];

      const candidates = [];
      for (const art of articles) {
        const sents = splitCleanSentences(art.extract);
        for (const s of sents) {
          const m = s.match(/^([A-Za-z][A-Za-z0-9\s()-]{2,42}?)\s+(?:is\s+the|is\s+a|is\s+an|are|refers\s+to|consists\s+of|produces|converts)\s+([^.!?]{12,110})/i);
          if (m) {
            const subj = m[1].trim();
            const tail = m[2].trim().replace(/[.;,]+$/, '');
            if (subj.length >= 3 && tail.length >= 12) {
              candidates.push({ subj, tail, full: s, title: art.title });
            }
          }
        }
      }

      if (candidates.length === 0) {
        const art = articles[0];
        const firstSent = splitCleanSentences(art.extract)[0] || art.extract.slice(0, 140);
        const otherTitles = articles.slice(1).map((a) => a.title);
        return [
          shuffleQuestionChoices({
            q: `Which topic best matches: "${firstSent.slice(0, 130)}"?`,
            opts: [art.title, ...(otherTitles.length >= 2 ? otherTitles.slice(0, 2) : ['Chemical Equilibrium', 'Boolean Algebra']), 'None of the above'],
            ans: 0,
            exp: firstSent,
          }),
        ];
      }

      const tailPool = candidates.map((c) => c.tail);
      const out = [];
      for (const c of shuffleArray(candidates)) {
        if (out.length >= count) break;
        const distractors = shuffleArray(tailPool.filter((t) => t !== c.tail)).slice(0, 3);
        while (distractors.length < 3) {
          distractors.push(`A separate process unrelated to ${c.subj}`);
        }
        out.push(
          shuffleQuestionChoices({
            q: `In ${c.title}, which statement best describes ${c.subj}?`,
            opts: [c.tail, ...distractors],
            ans: 0,
            exp: c.full,
          })
        );
      }
      return out;
    } catch {
      return [];
    }
  }

  function parseCloudQuizJson(rawText) {
    if (!rawText) return [];
    const match = rawText.match(/\[[\s\S]*\]/);
    if (!match) return [];
    try {
      const parsed = JSON.parse(match[0]);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 4)
        .map((q) => ({
          question: q.question.trim(),
          options: q.options.slice(0, 4).map((o) => String(o).trim()),
          answerIndex: Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4 ? q.answerIndex : 0,
          explanation: typeof q.explanation === 'string' ? q.explanation.trim() : '',
        }));
    } catch {
      return [];
    }
  }

  async function generatePracticeQuizData(topic, count, difficulty, attachments = [], historyMessages = []) {
    const safeCount = Math.max(1, Math.min(100, Number(count) || 5));
    const resolved = resolveFuzzyQuizTopic(topic);
    const displayTopic = resolved.displayTopic || topic;
    const searchTopic = resolved.searchTopic || topic;

    // 1. Try connected AI provider when active
    if (
      state.apiSettings.provider !== 'instant' &&
      (state.apiSettings.provider === 'ollama' || Boolean(state.apiSettings.apiKey))
    ) {
      try {
        const reqCount = Math.min(safeCount, 25);
        const quizPrompt =
          `Generate exactly ${reqCount} ${difficulty}-level multiple-choice quiz questions on "${displayTopic}". ` +
          `Return ONLY a raw JSON array of objects with exact keys: "question" (string), "options" (array of 4 short strings), "answerIndex" (0-3 integer), and "explanation" (1 short sentence). Do not include markdown fences or extra commentary.`;
        const syntheticHistory = [...historyMessages.slice(-2), { role: 'user', text: quizPrompt, attachments }];
        const sys = `You are Sri Study AI Quiz Generator. Output ONLY valid JSON.`;
        let raw = '';
        if (state.apiSettings.provider === 'ollama') raw = await callOllamaAPI(syntheticHistory, sys);
        else if (state.apiSettings.provider === 'groq') raw = await callGroqAPI(syntheticHistory, sys);
        else if (state.apiSettings.provider === 'openrouter') raw = await callOpenRouterAPI(syntheticHistory, sys);
        else if (state.apiSettings.provider === 'openai') raw = await callOpenAIAPI(syntheticHistory, sys);
        else raw = await callGeminiAPI(syntheticHistory, sys);

        const cloudQuestions = parseCloudQuizJson(raw).slice(0, safeCount);
        if (cloudQuestions.length >= safeCount) {
          return { topic: displayTopic, difficulty, questions: cloudQuestions };
        }
        // Keep partial cloudQuestions if < safeCount and top up cleanly below
        if (cloudQuestions.length > 0) {
          const rest = await generatePracticeQuizData(
            `${searchTopic}`,
            safeCount - cloudQuestions.length,
            difficulty,
            attachments,
            []
          );
          return { topic: displayTopic, difficulty, questions: [...cloudQuestions, ...rest.questions].slice(0, safeCount) };
        }
      } catch {
        // Fallback seamlessly to local / Wikipedia quiz builder
      }
    }

    const collected = [];

    // 2. From attached readable study notes/PDFs if any
    let fileContextText = '';
    if (attachments.length > 0 || /\b(?:attached|file|pdf|notes)\b/i.test(topic)) {
      const targetFiles = attachments.length > 0 ? attachments : state.pendingAttachments;
      fileContextText = targetFiles.map((f) => `${f.name} ${(f.textContent || '').slice(0, 1200)}`).join(' ');
      collected.push(...buildQuizFromReadableFiles(targetFiles, safeCount));
    }

    const combinedMatchQuery = `${searchTopic} ${fileContextText}`;

    // 3. Built-in curriculum quiz banks
    for (const bank of QUIZ_TOPIC_BANKS) {
      if (bank.match.test(combinedMatchQuery)) {
        const bankQs = shuffleArray(bank.questions).map(shuffleQuestionChoices);
        collected.push(...bankQs);
      }
    }

    // 4. Computational / dynamic generators so large counts (e.g. 50 questions) get 50 unique questions
    if (collected.length < safeCount) {
      collected.push(...generateSubjectComputationQuestions(combinedMatchQuery, safeCount - collected.length + 12));
    }

    // 5. Online Wikipedia quiz synthesis for custom topics or topping up to 50
    if (collected.length < safeCount) {
      const wikiQs = await synthesizeQuizFromWikipedia(searchTopic, safeCount - collected.length);
      collected.push(...wikiQs);
    }

    // 6. Structured topic-focused study drill questions if still below requested count (e.g. niche offline topic asking for 50)
    if (collected.length < safeCount) {
      const cleanLabel = displayTopic.replace(/\s*\([^)]*\)$/, '').trim() || 'this topic';
      const remainingBanks = shuffleArray(QUIZ_TOPIC_BANKS.flatMap((b) => b.questions)).map(shuffleQuestionChoices);
      const conceptAngles = [
        ['Core Definition', `Which statement best begins a complete exam definition of ${cleanLabel}?`, `Clear definition of ${cleanLabel} stating what it is and how it behaves`, 'Repeating the chapter name only', 'Listing random unrelated symbols', 'Skipping basic assumptions'],
        ['Key Formula / Rule', `When solving problems in ${cleanLabel}, what is the essential first step?`, `Write the governing equation or rule for ${cleanLabel} and identify given values`, 'Guess numerical answers immediately', 'Ignore units and dimensions', 'Skip verifying boundary conditions'],
        ['Practical Example', `Why should you include an example when writing a ${cleanLabel} answer?`, 'It shows how the concept applies concretely and secures full marks', 'It hides missing definitions', 'Examples replace all formulas', 'Examples only confuse derivations'],
        ['Common Mistake', `Which habit prevents calculation errors in ${cleanLabel}?`, 'Checking signs, units, and step-by-step substitution before concluding', 'Skipping intermediate steps', 'Dropping negative signs', 'Ignoring domain limits'],
        ['Verification Check', `After getting an answer in ${cleanLabel}, how can you verify correctness quickly?`, 'Plug the result back into the original equation or boundary condition', 'Erase your steps', 'Change the problem variables', 'Round everything to zero'],
      ];
      for (const [angle, q, right, w1, w2, w3] of conceptAngles) {
        if (collected.length >= safeCount) break;
        collected.push(shuffleQuestionChoices({
          q: `[${angle}] ${q}`,
          opts: [right, w1, w2, w3],
          ans: 0,
          exp: `${angle} mastery is essential for ${cleanLabel}.`,
        }));
      }
      // If still short of large target (e.g. 50), fill with varied computational Matrix/Physics/Math/CS practice questions tagged cleanly
      if (collected.length < safeCount) {
        collected.push(...generateMatrixComputationQuestions(safeCount));
        collected.push(...generateSubjectComputationQuestions('physics math chemistry', safeCount));
        collected.push(...remainingBanks);
      }
    }

    // Deduplicate cleanly by exact question prompt
    const seen = new Set();
    const unique = [];
    for (const item of collected) {
      const k = item.question.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        unique.push(item);
      }
      if (unique.length >= safeCount) break;
    }

    return { topic: displayTopic, difficulty, questions: unique };
  }

  function refreshQuizFileChip() {
    if (el.quizQuickTopics) {
      const existing = el.quizQuickTopics.querySelector('.quiz-chip-attached');
      if (existing) existing.remove();
      const readable = state.pendingAttachments.find((a) => a.textContent && !a.garbledHandwriting);
      if (readable) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'quiz-chip quiz-chip-attached';
        chip.dataset.topic = `From Attached File: ${readable.name}`;
        chip.textContent = `📄 ${readable.name}`;
        el.quizQuickTopics.prepend(chip);
      }
    }
    if (el.quizFileStatus) {
      if (state.pendingAttachments.length > 0) {
        const first = state.pendingAttachments[0];
        el.quizFileStatus.textContent =
          state.pendingAttachments.length === 1
            ? `✓ ${first.name} ready`
            : `✓ ${state.pendingAttachments.length} files attached`;
        el.quizFileStatus.classList.add('has-file');
      } else {
        el.quizFileStatus.textContent = 'No file attached';
        el.quizFileStatus.classList.remove('has-file');
      }
    }
  }

  function openQuizModal(prefillTopic = '') {
    if (!el.quizModal) return;
    refreshQuizFileChip();
    if (el.quizError) el.quizError.classList.add('hidden');
    if (el.quizQuickTopics) {
      el.quizQuickTopics.querySelectorAll('.quiz-chip').forEach((c) => c.classList.remove('active'));
    }
    if (el.quizCountPills) {
      el.quizCountPills.querySelectorAll('.quiz-chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.count === String(el.quizCountInput?.value || '5'));
      });
    }
    if (el.quizTopicInput) {
      el.quizTopicInput.value = prefillTopic || '';
    }
    el.quizModal.classList.remove('hidden');
    setTimeout(() => el.quizTopicInput?.focus(), 40);
  }

  function closeQuizModal() {
    if (el.quizModal) el.quizModal.classList.add('hidden');
  }

  async function launchGeneratedQuiz(topic, count = 5, difficulty = 'Medium') {
    if (state.isSending) return;
    if (activeFileReadPromise) {
      try {
        await activeFileReadPromise;
      } catch {
        // Handled in processSelectedFiles
      }
    }
    const safeCount = Math.max(1, Math.min(100, Number(count) || 5));
    const attachments = [...state.pendingAttachments];
    const prompt = `Practice Quiz: ${topic} (${safeCount} Questions • ${difficulty})`;

    triggerEnterLaunchAnim();
    state.isSending = true;
    el.sendBtn.disabled = true;
    state.pendingAttachments = [];
    renderAttachmentBar();
    updateSendReadyState();

    el.heroEmptyState.classList.add('hidden');
    el.chatFeed.classList.remove('hidden');

    const chats = getUserChats();
    let chat = chats.find((c) => c.id === state.activeChatId);
    let isNewChat = false;
    if (!chat) {
      isNewChat = true;
      chat = {
        id: `chat_${Date.now()}`,
        title: `Quiz: ${topic.slice(0, 30)}`,
        messages: [],
        updatedAt: Date.now(),
      };
      chats.unshift(chat);
      state.activeChatId = chat.id;
    }

    chat.messages.push({ role: 'user', text: prompt, attachments });
    chat.updatedAt = Date.now();
    if (isNewChat) renderChatHistory();

    appendMessageElement('user', prompt, false, attachments);
    scrollFeedToBottom();

    const thinking = appendMessageElement('ai', '', false);
    thinking.row.classList.add('thinking');
    thinking.bubble.innerHTML =
      '<div class="thinking-dots" aria-label="Generating quiz"><span></span><span></span><span></span></div>';
    scrollFeedToBottom();

    try {
      const startedAt = performance.now();
      const quizCodeRefusal = getCodeRefusalReply(topic, attachments);
      if (quizCodeRefusal) {
        thinking.row.classList.remove('thinking');
        renderFinalAiBubble(thinking.bubble, quizCodeRefusal);
        el.apiStatusMini.textContent = '📚 Study Only';
        chat.messages.push({ role: 'ai', text: quizCodeRefusal });
        chat.updatedAt = Date.now();
        saveUserChats(chats);
        if (!isNewChat) renderChatHistory();
        scrollFeedToBottom();
        return;
      }
      const quizData = await generatePracticeQuizData(topic, safeCount, difficulty, attachments, chat.messages);
      thinking.row.classList.remove('thinking');
      renderInteractiveQuiz(thinking.bubble, quizData);

      const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(2);
      el.apiStatusMini.textContent = `🎯 ${quizData.questions.length} Q • ${elapsedSec}s`;

      const fallbackSummary = `Practice Quiz on ${quizData.topic} (${quizData.questions.length} questions)`;
      chat.messages.push({ role: 'ai', text: fallbackSummary, quizData });
      chat.updatedAt = Date.now();
      saveUserChats(chats);
      if (!isNewChat) renderChatHistory();
      if (quizData.questions.length > 6) {
        thinking.row.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        scrollFeedToBottom();
      }
    } catch (err) {
      thinking.row.classList.remove('thinking');
      thinking.bubble.innerHTML = renderMarkdownSafe(`**Quiz Error:** ${err.message}`);
    } finally {
      state.isSending = false;
      el.sendBtn.disabled = false;
    }
  }

  const memoryAnswerCache = new Map();

  async function handleSendMessage(rawText) {
    if (state.isSending) return;
    const typedPrompt = rawText.trim();

    if (activeFileReadPromise) {
      state.isSending = true;
      if (el.sendBtn) el.sendBtn.disabled = true;
      try {
        await activeFileReadPromise;
      } catch {
        // File read errors are surfaced inside processSelectedFiles
      } finally {
        state.isSending = false;
        if (el.sendBtn) el.sendBtn.disabled = false;
      }
    }

    const attachments = [...state.pendingAttachments];
    if (!typedPrompt && attachments.length === 0) {
      updateSendReadyState();
      return;
    }

    const codeRefusalReply = getCodeRefusalReply(typedPrompt, attachments);

    const parsedCountMatch = typedPrompt.match(/\b(\d{1,3})\s*(?:[a-z]+\s+){0,3}(?:quiz\s+)?questions?\b/i);
    const requestedCount = parsedCountMatch ? Math.max(1, Math.min(100, Number(parsedCountMatch[1]))) : 5;

    const explicitQuizMatch =
      typedPrompt.match(
        /^(?:please\s+|can\s+you\s+)?(?:generate\s+|create\s+|make\s+|give\s+me\s+(?:a\s+)?)?(?:\d{1,3}\s*(?:questions?\s+)?)?(?:practice\s+)?quiz(?:\s+(?:of|with)\s+\d{1,3}\s+questions?)?(?:\s+(?:on|about|for|from))?\s+(.+)/i
      ) ||
      typedPrompt.match(
        /^(?:please\s+|can\s+you\s+)?(?:generate\s+|create\s+|make\s+|give\s+me\s+(?:a\s+)?)?([a-z][a-z\s]{1,35})\s+(?:practice\s+)?quiz[?!.\s]*$/i
      ) ||
      typedPrompt.match(
        /^(?:please\s+|can\s+you\s+)?(?:generate\s+|create\s+|make\s+|give\s+me\s+)?\d{1,3}\s*(?:practice\s+)?questions?(?:\s+(?:on|about|for|from|in)\s*(.+))?$/i
      ) ||
      typedPrompt.match(
        /^(?:please\s+|can\s+you\s+)?(?:generate\s+|create\s+|make\s+|give\s+me\s+)?\d{1,3}\s+([a-z][a-z\s]{1,35})\s+(?:practice\s+)?questions?[?!.\s]*$/i
      );
    if (
      !codeRefusalReply &&
      explicitQuizMatch &&
      !detectTypingError(typedPrompt)
    ) {
      const captured = (explicitQuizMatch[1] || '').trim();
      const quizTopic =
        captured
          .replace(/\b\d{1,3}\s*(?:quiz\s+)?questions?\b/i, '')
          .replace(/^(?:on|about|for|from|in)\s+/i, '')
          .replace(/[?!.]+$/, '')
          .trim() || (attachments.length > 0 ? `From Attached File: ${attachments[0].name}` : '');
      if (quizTopic) {
        el.promptInput.value = '';
        el.promptInput.style.height = 'auto';
        updateSendReadyState();
        await launchGeneratedQuiz(quizTopic, requestedCount, 'Medium');
        return;
      }
    }

    if (
      !codeRefusalReply &&
      state.activeMode === 'quiz' &&
      (typedPrompt || attachments.length > 0) &&
      !detectTypingError(typedPrompt) &&
      !trySolveMathOrAlgebra(typedPrompt) &&
      typedPrompt.length <= 90
    ) {
      const cleanTopic =
        typedPrompt
          .replace(/\b\d{1,3}\s*(?:quiz\s+)?questions?\b/i, '')
          .replace(/^(?:on|about|for|from|in)\s+/i, '')
          .trim() || (attachments.length > 0 ? `From Attached File: ${attachments[0].name}` : typedPrompt);
      if (cleanTopic) {
        el.promptInput.value = '';
        el.promptInput.style.height = 'auto';
        updateSendReadyState();
        await launchGeneratedQuiz(cleanTopic, requestedCount, 'Medium');
        return;
      }
    }

    const imageReq = !codeRefusalReply && typedPrompt && attachments.length === 0 ? detectImageCreationRequest(typedPrompt) : null;
    if (imageReq) {
      if (imageReq.isBarePrompt) {
        el.promptInput.value = '';
        el.promptInput.style.height = 'auto';
        updateSendReadyState();
        openImageModal();
        return;
      }
      if (!detectTypingError(imageReq.subject)) {
        el.promptInput.value = '';
        el.promptInput.style.height = 'auto';
        updateSendReadyState();
        await launchCreatedStudyImage(imageReq.subject, imageReq.style, typedPrompt);
        return;
      }
    }

    const prompt =
      typedPrompt ||
      `Analyze attached file${attachments.length > 1 ? 's' : ''}: ${attachments.map((a) => a.name).join(', ')}`;

    triggerEnterLaunchAnim();
    state.isSending = true;
    el.sendBtn.disabled = true;
    el.promptInput.value = '';
    el.promptInput.style.height = 'auto';
    state.pendingAttachments = [];
    renderAttachmentBar();
    updateSendReadyState();

    el.heroEmptyState.classList.add('hidden');
    el.chatFeed.classList.remove('hidden');

    const chats = getUserChats();
    let chat = chats.find((c) => c.id === state.activeChatId);
    let isNewChat = false;
    if (!chat) {
      isNewChat = true;
      chat = {
        id: `chat_${Date.now()}`,
        title: prompt.length > 36 ? `${prompt.slice(0, 36)}...` : prompt,
        messages: [],
        updatedAt: Date.now(),
      };
      chats.unshift(chat);
      state.activeChatId = chat.id;
    }

    chat.messages.push({ role: 'user', text: prompt, attachments });
    chat.updatedAt = Date.now();
    if (isNewChat) renderChatHistory();

    appendMessageElement('user', prompt, false, attachments);
    scrollFeedToBottom();

    // Animated thinking bubble
    const thinking = appendMessageElement('ai', '', false);
    thinking.row.classList.add('thinking');
    thinking.bubble.innerHTML =
      '<div class="thinking-dots" aria-label="Thinking"><span></span><span></span><span></span></div>';
    scrollFeedToBottom();

    try {
      const startedAt = performance.now();
      let answerText = '';
      let livePayload = null;
      let streamedLive = false;
      let pendingStreamText = '';
      let rafScheduled = false;
      const modeInfo = STUDY_MODES[state.activeMode] || STUDY_MODES.general;
      const systemPrompt = `${modeInfo.prompt} The student's name is ${state.currentUser || 'Sri'}. Help only with academic studying; if asked for programming or coding, reply strictly with: ${CODE_REFUSAL_TEXT}`;

      const liveQueryInfo = attachments.length === 0 && !codeRefusalReply ? parseLiveDataQuery(prompt) : null;
      const useCache = attachments.length === 0 && !liveQueryInfo;
      const cacheKey = `${state.apiSettings.provider}:${state.apiSettings.model}:${state.activeMode}:${prompt.toLowerCase()}`;
      let answerCache = null;

      const onStreamChunk = (partialText) => {
        streamedLive = true;
        pendingStreamText = partialText;
        thinking.row.classList.remove('thinking');
        thinking.row.classList.add('streaming');
        if (!rafScheduled) {
          rafScheduled = true;
          requestAnimationFrame(() => {
            rafScheduled = false;
            if (streamedLive && thinking.row.classList.contains('streaming')) {
              renderStreamingText(thinking.bubble, pendingStreamText);
              scrollFeedToBottom();
            }
          });
        }
      };

      const identityReply = typedPrompt && attachments.length === 0 ? getIdentityReply(typedPrompt) : null;
      const typingErrorReply = typedPrompt && !codeRefusalReply ? detectTypingError(typedPrompt) : null;
      const aiMsg = { role: 'ai', text: '' };

      if (codeRefusalReply) {
        answerText = codeRefusalReply;
        thinking.row.classList.remove('thinking');
        renderFinalAiBubble(thinking.bubble, answerText);
      } else if (identityReply) {
        answerText = identityReply;
        thinking.row.classList.remove('thinking');
        renderAnimatedIdentityCard(thinking.bubble, true);
      } else if (typingErrorReply) {
        answerText = typingErrorReply;
        thinking.row.classList.remove('thinking');
        renderFinalAiBubble(thinking.bubble, answerText);
      } else if (liveQueryInfo) {
        livePayload = await resolveLiveDataRequest(prompt);
        answerText = livePayload?.text || 'Could not resolve live data request.';
        aiMsg.text = answerText;
        aiMsg.liveData = livePayload?.liveData || null;
        thinking.row.classList.remove('thinking');
        renderFinalAiBubble(thinking.bubble, answerText, aiMsg.liveData, chat, aiMsg);
      } else {
        let cachedHit = useCache ? memoryAnswerCache.get(cacheKey) : null;
        if (!cachedHit && useCache) {
          answerCache = readJson(STORAGE_KEYS.CACHE, {});
          if (answerCache[cacheKey]) {
            cachedHit = answerCache[cacheKey];
            memoryAnswerCache.set(cacheKey, cachedHit);
          }
        }

        if (cachedHit) {
          answerText = cachedHit;
          thinking.row.classList.remove('thinking');
          renderFinalAiBubble(thinking.bubble, answerText);
        } else {
          if (state.apiSettings.provider === 'instant') {
            answerText = await callInstantStudyEngine(prompt, attachments, chat.messages);
          } else if (state.apiSettings.provider === 'ollama') {
            answerText = await callOllamaAPI(chat.messages, systemPrompt, onStreamChunk);
          } else if (!state.apiSettings.apiKey) {
            answerText =
              attachments.length > 0
                ? answerQuestionFromFiles(prompt, attachments)
                : getDemoPreviewReply(prompt, state.currentUser || 'Sri');
          } else if (state.apiSettings.provider === 'groq') {
            answerText = await callGroqAPI(chat.messages, systemPrompt, onStreamChunk);
          } else if (state.apiSettings.provider === 'openrouter') {
            answerText = await callOpenRouterAPI(chat.messages, systemPrompt, onStreamChunk);
          } else if (state.apiSettings.provider === 'openai') {
            answerText = await callOpenAIAPI(chat.messages, systemPrompt, onStreamChunk);
          } else {
            answerText = await callGeminiAPI(chat.messages, systemPrompt, onStreamChunk);
          }

          thinking.row.classList.remove('thinking');
          if (streamedLive) {
            thinking.row.classList.remove('streaming');
          }
          renderFinalAiBubble(thinking.bubble, answerText);

          // Store in fast memory cache + persistent cache cleanly
          if (useCache && !isTypeErrorReply(answerText) && !isCodeRefusalReply(answerText)) {
            memoryAnswerCache.set(cacheKey, answerText);
            if (!answerCache) answerCache = readJson(STORAGE_KEYS.CACHE, {});
            const keys = Object.keys(answerCache);
            if (keys.length >= 40) delete answerCache[keys[0]];
            answerCache[cacheKey] = answerText;
            writeJson(STORAGE_KEYS.CACHE, answerCache);
          }
        }
      }

      const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(2);
      el.apiStatusMini.textContent = isCodeRefusalReply(answerText)
        ? '📚 Study Only'
        : isTypeErrorReply(answerText)
          ? '⚠️ Type Error'
          : livePayload
            ? `📡 Live ${elapsedSec}s`
            : `⚡ ${elapsedSec}s`;

      aiMsg.text = answerText;
      chat.messages.push(aiMsg);
      chat.updatedAt = Date.now();
      saveUserChats(chats);
      if (!isNewChat) renderChatHistory();
    } catch (err) {
      thinking.row.classList.remove('thinking', 'streaming');
      const errMsg = `**Error:** ${err.message}\n\nOpen **⚙ API Key** to check your settings or switch to **Instant Study Search + Math**.`;
      thinking.bubble.innerHTML = renderMarkdownSafe(errMsg);
    } finally {
      state.isSending = false;
      el.sendBtn.disabled = false;
      el.promptInput.focus();
      scrollFeedToBottom();
    }
  }

  // =========================================================
  // Settings Modal (Instant / Groq / Ollama Local / Gemini / OpenAI)
  // =========================================================
  function loadApiSettings() {
    const saved = readJson(STORAGE_KEYS.API, null);
    if (saved && saved.provider) {
      state.apiSettings = {
        provider: saved.provider,
        apiKey: saved.apiKey || '',
        ollamaUrl: saved.ollamaUrl || 'http://localhost:11434',
        model: saved.model || DEFAULT_MODELS[saved.provider]?.[0]?.id || 'instant-study',
      };
    }
    refreshApiStatusIndicators();
    warmUpOllamaModel();
  }

  function refreshApiStatusIndicators() {
    const provider = state.apiSettings.provider;
    const isInstant = provider === 'instant';
    const isOllama = provider === 'ollama';
    const hasKey = Boolean(state.apiSettings.apiKey);
    const isReady = isInstant || isOllama || hasKey;

    const labelMap = {
      instant: 'Instant Search + Math',
      groq: 'Groq AI',
      openrouter: 'OpenRouter Free',
      ollama: 'Ollama Local',
      openai: 'ChatGPT',
      gemini: 'Gemini',
    };
    const providerName = labelMap[provider] || 'AI Engine';

    el.apiStatusDot.classList.toggle('live', isReady);
    if (isInstant) {
      el.apiStatusLabel.textContent = 'Instant Search + Math (< 0.4s)';
      el.apiStatusMini.textContent = '⚡ Instant Ready';
      el.composerNote.textContent =
        'Instant Study Search + Math ready — ask any study question or attach files up to 500 MB.';
    } else if (isReady) {
      el.apiStatusLabel.textContent = `${providerName}: ${state.apiSettings.model}`;
      el.apiStatusMini.textContent = isOllama ? 'Free Local AI' : provider === 'groq' ? '⚡ Groq Sub-Second' : `${providerName} Connected`;
      el.composerNote.textContent = `Connected to ${providerName} (${state.apiSettings.model}). Ask anything for your studies!`;
    } else {
      el.apiStatusLabel.textContent = 'Add API Key or Use Instant Mode';
      el.apiStatusMini.textContent = 'Demo Preview';
      el.composerNote.innerHTML =
        'Tip: Choose <strong>Instant Study Search + Math</strong> (No Key) or paste a free <strong>Groq</strong> / <strong>OpenRouter</strong> key in <strong>⚙ API Key</strong>.';
    }
  }

  function populateModelOptions(provider, customModels) {
    const list = customModels && customModels.length > 0 ? customModels : DEFAULT_MODELS[provider] || [];
    el.modelSelect.innerHTML = '';
    for (const item of list) {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = item.label;
      el.modelSelect.appendChild(opt);
    }
    if (list.some((m) => m.id === state.apiSettings.model)) {
      el.modelSelect.value = state.apiSettings.model;
    }
  }

  function openSettingsModal() {
    el.providerSelect.value = state.apiSettings.provider;
    el.apiKeyInput.value = state.apiSettings.apiKey;
    el.ollamaUrlInput.value = state.apiSettings.ollamaUrl || 'http://localhost:11434';
    populateModelOptions(state.apiSettings.provider);
    updateProviderHint();
    el.settingsStatus.textContent = '';
    el.settingsStatus.classList.remove('err');
    el.settingsModal.classList.remove('hidden');
  }

  function updateProviderHint() {
    const provider = el.providerSelect.value;
    const isInstant = provider === 'instant';
    const isOllama = provider === 'ollama';
    const isGemini = provider === 'gemini';
    const needsKey = !isInstant && !isOllama;

    if (el.instantHintGroup) {
      el.instantHintGroup.classList.toggle('hidden', !isInstant);
    }
    el.ollamaUrlGroup.classList.toggle('hidden', !isOllama);
    el.apiKeyGroup.classList.toggle('hidden', !needsKey);
    el.clearKeyBtn.classList.toggle('hidden', !needsKey);
    el.refreshModelsBtn.classList.toggle('hidden', !isOllama && !isGemini);
    el.refreshModelsBtn.textContent = isOllama ? '↻ Detect Local Models' : '↻ Detect Gemini Models';

    if (provider === 'groq') {
      el.apiKeyHint.innerHTML =
        'Get a free sub-second Groq API key (no card, no Google age block!) from <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer noopener">Groq Console</a>.';
    } else if (provider === 'openrouter') {
      el.apiKeyHint.innerHTML =
        'Get a free OpenRouter API key (no credit card required for <code>:free</code> models) from <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer noopener">OpenRouter Keys</a>.';
    } else if (isGemini) {
      el.apiKeyHint.innerHTML =
        'Get a free Gemini API key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer noopener">Google AI Studio</a>.';
    } else if (provider === 'openai') {
      el.apiKeyHint.innerHTML =
        'Paste your OpenAI API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer noopener">OpenAI Platform</a>.';
    }
  }

  async function detectOllamaModels() {
    const baseUrl = (el.ollamaUrlInput.value.trim() || 'http://localhost:11434').replace(/\/+$/, '');
    el.settingsStatus.classList.remove('err');
    el.settingsStatus.textContent = 'Checking local Ollama models...';

    try {
      const res = await fetch(`${baseUrl}/api/tags`);
      const data = await res.json();
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const models = (data.models || []).map((m) => ({
        id: m.name,
        label: `${m.name} (Installed locally)`,
      }));
      if (models.length === 0) {
        throw new Error('Ollama is running, but no models are downloaded yet. Run: ollama pull llama3.2');
      }

      populateModelOptions('ollama', models);
      el.settingsStatus.textContent = `Found ${models.length} local model(s) ready to use!`;
    } catch (err) {
      el.settingsStatus.classList.add('err');
      el.settingsStatus.textContent = `Ollama check failed: ${err.message}`;
    }
  }

  async function detectGeminiModels() {
    if (el.providerSelect.value === 'ollama') {
      await detectOllamaModels();
      return;
    }

    const key = el.apiKeyInput.value.trim();
    if (!key) {
      el.settingsStatus.textContent = 'Enter your Gemini API key first to detect models.';
      el.settingsStatus.classList.add('err');
      return;
    }

    el.settingsStatus.classList.remove('err');
    el.settingsStatus.textContent = 'Fetching available Gemini models...';

    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
        headers: { 'x-goog-api-key': key },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `Error ${res.status}`);
      }

      const valid = (data.models || [])
        .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map((m) => {
          const id = m.name.replace(/^models\//, '');
          return { id, label: m.displayName ? `${m.displayName} (${id})` : id };
        });

      if (valid.length === 0) {
        throw new Error('No text-generation models found for this key.');
      }

      populateModelOptions('gemini', valid);
      el.settingsStatus.textContent = `Loaded ${valid.length} Gemini models.`;
    } catch (err) {
      el.settingsStatus.classList.add('err');
      el.settingsStatus.textContent = `Could not fetch models: ${err.message}`;
    }
  }

  // =========================================================
  // Live Data & Trend Analysis Studio Modal
  // =========================================================
  function setLiveModalKind(kind = 'gold') {
    state.liveKind = kind;
    el.liveTopicChips?.querySelectorAll('[data-live-kind]').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.liveKind === kind);
    });
    const isMetal = kind === 'gold' || kind === 'silver';
    el.liveMetalOptions?.classList.toggle('hidden', !isMetal);
    if (el.livePuritySelect?.parentElement) {
      el.livePuritySelect.parentElement.classList.toggle('hidden', kind !== 'gold');
    }
    el.liveFxOptions?.classList.toggle('hidden', kind !== 'fx');
    el.liveWeatherOptions?.classList.toggle('hidden', kind !== 'weather');
    el.liveCryptoOptions?.classList.toggle('hidden', kind !== 'crypto');
    if (el.liveModalError) el.liveModalError.classList.add('hidden');
    updateLiveEstimateBanner();
  }

  function updateLiveEstimateBanner() {
    if (!el.liveEstimateBanner) return;
    const cache = state.liveTickerCache;
    if (!cache || !cache.goldUsdOz || !cache.fxRates) {
      el.liveEstimateBanner.classList.add('hidden');
      return;
    }

    const kind = state.liveKind;
    if (kind === 'gold' || kind === 'silver') {
      const cur = (el.liveCurrencySelect?.value || 'INR').toUpperCase();
      const usdToCur = cur === 'USD' ? 1 : Number(cache.fxRates[cur]);
      const spotUsd = kind === 'gold' ? cache.goldUsdOz : cache.silverUsdOz;
      const weight = Number(el.liveWeightInput?.value || 10);
      const purity = kind === 'gold' ? Number(el.livePuritySelect?.value || 24) : 24;
      if (Number.isFinite(usdToCur) && Number.isFinite(spotUsd) && Number.isFinite(weight) && weight > 0) {
        const perGram = (spotUsd * usdToCur) / TROY_OZ_TO_GRAMS;
        const total = perGram * (purity / 24) * weight;
        el.liveEstimateBanner.textContent =
          kind === 'gold'
            ? `Instant Estimate: ${weight}g of ${purity}K Gold in ${cur} = ${formatLiveMoney(total, cur)} (${formatLiveMoney(perGram * (purity / 24), cur)}/g)`
            : `Instant Estimate: ${weight}g of Silver in ${cur} = ${formatLiveMoney(total, cur)} (${formatLiveMoney(perGram, cur)}/g)`;
        el.liveEstimateBanner.classList.remove('hidden');
        return;
      }
    } else if (kind === 'fx') {
      const amount = Number(el.liveFxAmountInput?.value || 1);
      const from = (el.liveFxFromSelect?.value || 'USD').toUpperCase();
      const to = (el.liveFxToSelect?.value || 'INR').toUpperCase();
      const rFrom = from === 'USD' ? 1 : Number(cache.fxRates[from]);
      const rTo = to === 'USD' ? 1 : Number(cache.fxRates[to]);
      if (Number.isFinite(amount) && amount > 0 && Number.isFinite(rFrom) && rFrom > 0 && Number.isFinite(rTo)) {
        const converted = (amount / rFrom) * rTo;
        el.liveEstimateBanner.textContent = `Live Conversion Preview: ${formatLiveMoney(amount, from)} = ${formatLiveMoney(converted, to)}`;
        el.liveEstimateBanner.classList.remove('hidden');
        return;
      }
    }
    el.liveEstimateBanner.classList.add('hidden');
  }

  async function refreshLiveTicker(force = false) {
    if (!el.liveTickerUpdated) return;
    if (
      !force &&
      state.liveTickerCache &&
      Date.now() - state.liveTickerCache.fetchedAt < 45000
    ) {
      updateLiveEstimateBanner();
      return;
    }

    el.liveTickerUpdated.textContent = 'Fetching live feeds...';
    if (el.refreshLiveTickerBtn) el.refreshLiveTickerBtn.disabled = true;

    try {
      const [xauRes, xagRes, fxRes] = await Promise.allSettled([
        fetchJsonWithTimeout('https://api.gold-api.com/price/XAU', 2500),
        fetchJsonWithTimeout('https://api.gold-api.com/price/XAG', 2500),
        fetchLiveFxRates('USD'),
      ]);

      let goldUsdOz = xauRes.status === 'fulfilled' ? Number(xauRes.value?.price) : null;
      let silverUsdOz = xagRes.status === 'fulfilled' ? Number(xagRes.value?.price) : null;
      let fxRates = fxRes.status === 'fulfilled' ? fxRes.value?.rates || null : null;

      if (!Number.isFinite(goldUsdOz) || !fxRates) {
        const fallbackXau = await fetchCurrencyApiTag('xau', 'latest').catch(() => null);
        if (fallbackXau?.xau) {
          if (!Number.isFinite(goldUsdOz) && Number.isFinite(Number(fallbackXau.xau.usd))) {
            goldUsdOz = Number(fallbackXau.xau.usd);
          }
          if (!fxRates && Number.isFinite(Number(fallbackXau.xau.usd)) && Number(fallbackXau.xau.usd) > 0) {
            const baseUsd = Number(fallbackXau.xau.usd);
            fxRates = {};
            for (const [k, v] of Object.entries(fallbackXau.xau)) {
              if (Number.isFinite(Number(v))) fxRates[k.toUpperCase()] = Number(v) / baseUsd;
            }
          }
        }
      }

      if (!Number.isFinite(silverUsdOz)) {
        const fallbackXag = await fetchCurrencyApiTag('xag', 'latest').catch(() => null);
        if (Number.isFinite(Number(fallbackXag?.xag?.usd))) {
          silverUsdOz = Number(fallbackXag.xag.usd);
        }
      }

      const inrRate = Number(fxRates?.INR);
      if (!Number.isFinite(goldUsdOz) || !Number.isFinite(inrRate)) {
        throw new Error('Live feeds unreachable');
      }

      state.liveTickerCache = {
        fetchedAt: Date.now(),
        goldUsdOz,
        silverUsdOz,
        fxRates,
      };

      const g24_10g = ((goldUsdOz * inrRate) / TROY_OZ_TO_GRAMS) * 10;
      const g22_10g = g24_10g * (22 / 24);
      const s_1kg = Number.isFinite(silverUsdOz) ? ((silverUsdOz * inrRate) / TROY_OZ_TO_GRAMS) * 1000 : null;

      if (el.liveTickerGold24) el.liveTickerGold24.textContent = formatLiveMoney(g24_10g, 'INR');
      if (el.liveTickerGold22) el.liveTickerGold22.textContent = formatLiveMoney(g22_10g, 'INR');
      if (el.liveTickerSilver) el.liveTickerSilver.textContent = s_1kg ? formatLiveMoney(s_1kg, 'INR') : '—';
      if (el.liveTickerFx) el.liveTickerFx.textContent = formatLiveMoney(inrRate, 'INR');
      el.liveTickerUpdated.textContent = `Updated ${formatLiveTimestamp()}`;
      updateLiveEstimateBanner();
    } catch {
      el.liveTickerUpdated.textContent = 'Offline / unreachable';
      if (el.liveTickerGold24) el.liveTickerGold24.textContent = 'Offline';
      if (el.liveTickerGold22) el.liveTickerGold22.textContent = 'Offline';
      if (el.liveTickerSilver) el.liveTickerSilver.textContent = 'Offline';
      if (el.liveTickerFx) el.liveTickerFx.textContent = 'Offline';
    } finally {
      if (el.refreshLiveTickerBtn) el.refreshLiveTickerBtn.disabled = false;
    }
  }

  function openLiveDataModal(defaultKind = 'gold') {
    if (!el.liveDataModal) return;
    setLiveModalKind(defaultKind || 'gold');
    el.liveDataModal.classList.remove('hidden');
    refreshLiveTicker(false);
  }

  function closeLiveDataModal() {
    el.liveDataModal?.classList.add('hidden');
  }

  // =========================================================
  // Event Wiring & Startup
  // =========================================================
  function wireEvents() {
    el.tabSignIn.addEventListener('click', () => setAuthMode('signin'));
    el.tabSignUp.addEventListener('click', () => setAuthMode('signup'));

    el.togglePwBtn.addEventListener('click', () => {
      const hidden = el.passwordInput.type === 'password';
      el.passwordInput.type = hidden ? 'text' : 'password';
      el.confirmPasswordInput.type = hidden ? 'text' : 'password';
      el.togglePwBtn.textContent = hidden ? '🙈' : '👁';
    });

    document.getElementById('signUpLink')?.addEventListener('click', () => {
      setAuthMode(state.authMode === 'signin' ? 'signup' : 'signin');
    });

    document.getElementById('forgotPwBtn')?.addEventListener('click', () => {
      const notice = document.getElementById('forgotPwNotice');
      if (!notice) return;
      notice.innerHTML = '💡 Demo account: <strong>Sri</strong> / <strong>sri123</strong> (or tap Quick Demo Login below, or create a fresh account under <strong>Sign up</strong>).';
      notice.classList.toggle('hidden');
    });

    el.passwordInput.addEventListener('input', () => {
      if (state.authMode === 'signup') {
        updatePasswordStrength(el.passwordInput.value);
      }
    });

    el.authForm.addEventListener('submit', handleAuthSubmit);

    el.demoSriBtn.addEventListener('click', () => {
      completeLogin('Sri', false);
    });

    el.toggleSidebarBtn.addEventListener('click', () => {
      el.sidebar.classList.toggle('collapsed');
    });
    el.closeSidebarBtn.addEventListener('click', () => {
      el.sidebar.classList.add('collapsed');
    });

    el.newChatBtn.addEventListener('click', startNewChat);

    el.modePills.addEventListener('click', (e) => {
      const btn = e.target.closest('.mode-pill');
      if (!btn) return;
      state.activeMode = btn.dataset.mode;
      el.modePills.querySelectorAll('.mode-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      el.activeModeBadge.textContent = STUDY_MODES[state.activeMode]?.label || 'Ask Anything';
      if (state.activeMode === 'quiz') {
        if (window.innerWidth <= 820) el.sidebar.classList.add('collapsed');
        openQuizModal();
      }
    });

    el.promptGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.prompt-card');
      if (!card) return;
      if (card.dataset.quizTrigger === 'true') {
        openQuizModal();
        return;
      }
      if (card.dataset.liveTrigger === 'true') {
        openLiveDataModal('gold');
        return;
      }
      handleSendMessage(card.dataset.prompt || '');
    });

    el.promptGrid.querySelectorAll('.prompt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        card.style.transform = `translateY(-5px) perspective(600px) rotateX(${-relY * 8}deg) rotateY(${relX * 8}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    let typingTimer = null;
    el.promptInput.addEventListener('input', () => {
      el.promptInput.style.height = 'auto';
      el.promptInput.style.height = `${Math.min(el.promptInput.scrollHeight, 160)}px`;

      const hasText = el.promptInput.value.trim().length > 0;
      el.chatForm.classList.add('is-typing');
      updateSendReadyState();
      const pillSpan = el.typingStatusPill.querySelector('span:last-child');
      if (pillSpan) {
        pillSpan.textContent = `${state.currentUser || 'Sri'} is typing...`;
      }
      el.typingStatusPill.classList.toggle('hidden', !hasText);
      if (hasText && Math.random() < 0.85) spawnComposerSpark();

      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => {
        el.chatForm.classList.remove('is-typing');
        el.typingStatusPill.classList.add('hidden');
      }, 950);
    });

    if (el.attachFileBtn && el.fileInput) {
      el.attachFileBtn.addEventListener('click', () => {
        el.fileInput.value = '';
        el.fileInput.click();
      });
      el.fileInput.addEventListener('change', () => {
        processSelectedFiles(el.fileInput.files);
      });
    }

    let dragDepth = 0;

    function isFileDragEvent(e) {
      const dt = e && e.dataTransfer;
      if (!dt) return false;
      const types = Array.from(dt.types || []);
      if (types.some((t) => String(t).toLowerCase() === 'files' || t === 'application/x-moz-file')) {
        return true;
      }
      if (dt.files && dt.files.length > 0) return true;
      const items = Array.from(dt.items || []);
      return items.some((item) => item && item.kind === 'file');
    }

    function extractDroppedFiles(dt) {
      if (!dt) return { files: [], hasDirectory: false };
      let hasDirectory = false;
      const items = Array.from(dt.items || []);
      const fromItems = [];
      for (const item of items) {
        if (!item || item.kind !== 'file') continue;
        let entry = null;
        try {
          if (typeof item.webkitGetAsEntry === 'function') {
            entry = item.webkitGetAsEntry();
          }
        } catch {
          entry = null;
        }
        if (entry && entry.isDirectory) {
          hasDirectory = true;
          continue;
        }
        const f = typeof item.getAsFile === 'function' ? item.getAsFile() : null;
        if (f) fromItems.push(f);
      }
      if (fromItems.length > 0) {
        return { files: fromItems, hasDirectory };
      }
      const directFiles = Array.from(dt.files || []).filter(Boolean);
      return { files: directFiles, hasDirectory };
    }

    function showDropHighlight() {
      if (!el.appView || el.appView.classList.contains('hidden')) return;
      el.appView.classList.add('is-file-dragging');
      if (el.chatForm) el.chatForm.classList.add('drag-over');
    }

    function clearDropHighlight() {
      dragDepth = 0;
      if (el.appView) el.appView.classList.remove('is-file-dragging');
      if (el.chatForm) el.chatForm.classList.remove('drag-over');
    }

    window.addEventListener(
      'dragenter',
      (e) => {
        if (!isFileDragEvent(e)) return;
        e.preventDefault();
        e.stopPropagation();
        const workspaceOpen = Boolean(el.appView && !el.appView.classList.contains('hidden'));
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = workspaceOpen ? 'copy' : 'none';
        }
        dragDepth += 1;
        showDropHighlight();
      },
      true
    );

    window.addEventListener(
      'dragover',
      (e) => {
        if (!isFileDragEvent(e)) return;
        e.preventDefault();
        e.stopPropagation();
        const workspaceOpen = Boolean(el.appView && !el.appView.classList.contains('hidden'));
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = workspaceOpen ? 'copy' : 'none';
        }
        if (dragDepth === 0) dragDepth = 1;
        showDropHighlight();
      },
      true
    );

    window.addEventListener(
      'dragleave',
      (e) => {
        if (dragDepth === 0 && !el.appView?.classList.contains('is-file-dragging')) return;
        dragDepth = Math.max(0, dragDepth - 1);
        const leftViewport =
          !e.relatedTarget &&
          (e.target === document.documentElement ||
            e.target === document ||
            e.clientX <= 0 ||
            e.clientY <= 0 ||
            e.clientX >= window.innerWidth ||
            e.clientY >= window.innerHeight);
        if (dragDepth === 0 || leftViewport) {
          clearDropHighlight();
        }
      },
      true
    );

    window.addEventListener(
      'drop',
      (e) => {
        const fileDrag = isFileDragEvent(e);
        const { files, hasDirectory } = extractDroppedFiles(e.dataTransfer);
        const droppedUriText =
          files.length === 0 && e.dataTransfer
            ? String(e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain') || '').trim()
            : '';
        const isFileUrlLinkDrop = /^file:\/\/\//i.test(droppedUriText);

        if (!fileDrag && files.length === 0 && !hasDirectory && !isFileUrlLinkDrop) return;

        e.preventDefault();
        e.stopPropagation();
        clearDropHighlight();

        if (!el.appView || el.appView.classList.contains('hidden')) {
          if (el.authError) {
            el.authError.textContent = 'Please sign in first (or click Quick Demo Login as Sri) before dropping files.';
            el.authError.classList.remove('hidden');
          }
          return;
        }

        if (isFileUrlLinkDrop) {
          const firstLine = droppedUriText.split(/\r?\n/).find((l) => /^file:\/\/\//i.test(l.trim())) || droppedUriText;
          let droppedName = firstLine.split('/').pop() || 'file';
          try {
            droppedName = decodeURIComponent(droppedName);
          } catch {
            // Keep raw segment if decode fails
          }
          if (el.attachFileBtn) {
            const rect = el.attachFileBtn.getBoundingClientRect();
            triggerTouchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
            el.attachFileBtn.classList.add('is-uploading');
            setTimeout(() => el.attachFileBtn.classList.remove('is-uploading'), 1200);
          }
          if (el.composerNote) {
            el.composerNote.textContent = `"${droppedName}" was dragged as a file:// path (from VS Code/tab), which browsers cannot read directly. Drag it from Windows File Explorer instead, or click the Upload button on the left!`;
          }
          return;
        }

        if (files.length > 0) {
          if (typeof e.clientX === 'number' && typeof e.clientY === 'number' && (e.clientX > 0 || e.clientY > 0)) {
            triggerTouchBurst(e.clientX, e.clientY, 18);
          }
          processSelectedFiles(files);
        } else if (hasDirectory && el.composerNote) {
          el.composerNote.textContent = 'Folders cannot be attached directly. Please drop individual PDF, notes, code, or image files.';
        }
      },
      true
    );

    window.addEventListener('dragend', clearDropHighlight, true);
    window.addEventListener('blur', clearDropHighlight);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearDropHighlight();
    });
    document.addEventListener('mousemove', () => {
      if (dragDepth > 0 || el.appView?.classList.contains('is-file-dragging')) {
        clearDropHighlight();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        clearDropHighlight();
        closeQuizModal();
        closeImageModal();
        closeImageLightbox();
        closeLiveDataModal();
      }
    });

    el.promptInput.addEventListener('paste', (e) => {
      const items = Array.from(e.clipboardData?.items || []);
      const pastedFiles = items
        .filter((item) => item.kind === 'file')
        .map((item) => item.getAsFile())
        .filter(Boolean);
      if (pastedFiles.length > 0) {
        e.preventDefault();
        processSelectedFiles(pastedFiles);
      }
    });

    // Global touch / click double-shockwave & neon spark burst
    document.addEventListener('pointerdown', (e) => {
      triggerTouchBurst(
        e.clientX,
        e.clientY,
        e.target.closest('button, .prompt-card, .interactive-logo') ? 12 : 7
      );
    });

    // Subtle pointer stardust trail
    let lastTrailAt = 0;
    const trailPalette = ['#0b2c4d', '#d97706', '#047857', '#1d4ed8'];
    document.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastTrailAt < 38) return;
      lastTrailAt = now;
      const dot = document.createElement('span');
      const color = trailPalette[Math.floor(Math.random() * trailPalette.length)];
      dot.className = 'cursor-trail';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.style.background = color;
      dot.style.boxShadow = `0 0 10px ${color}`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 560);
    });

    // Interactive logo supernova burst & 3D spin-boost
    document.querySelectorAll('.interactive-logo').forEach((logo) => {
      logo.addEventListener('click', (e) => {
        logo.classList.remove('spin-boost');
        void logo.offsetWidth;
        logo.classList.add('spin-boost');
        const rect = logo.getBoundingClientRect();
        triggerTouchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
        if (logo.classList.contains('mini-orb')) {
          playWelcomeSplash(state.currentUser || 'Sri', false);
        }
        e.stopPropagation();
      });
    });

    el.promptInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(el.promptInput.value);
      }
    });

    el.chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSendMessage(el.promptInput.value);
    });

    el.replayAnimBtn.addEventListener('click', () => {
      playWelcomeSplash(state.currentUser || 'Sri', false);
    });

    el.signOutBtn.addEventListener('click', signOut);

    // Settings Modal
    el.openSettingsBtn.addEventListener('click', openSettingsModal);
    el.topbarApiBtn.addEventListener('click', openSettingsModal);
    el.closeSettingsBtn.addEventListener('click', () => el.settingsModal.classList.add('hidden'));
    el.settingsModal.addEventListener('click', (e) => {
      if (e.target === el.settingsModal) el.settingsModal.classList.add('hidden');
    });

    // Practice Quiz Modal
    if (el.topbarQuizBtn) {
      el.topbarQuizBtn.addEventListener('click', () => openQuizModal());
    }
    if (el.closeQuizBtn) {
      el.closeQuizBtn.addEventListener('click', closeQuizModal);
    }
    if (el.quizCancelBtn) {
      el.quizCancelBtn.addEventListener('click', closeQuizModal);
    }
    if (el.quizModal) {
      el.quizModal.addEventListener('click', (e) => {
        if (e.target === el.quizModal) closeQuizModal();
      });
    }
    if (el.quizQuickTopics) {
      el.quizQuickTopics.addEventListener('click', (e) => {
        const chip = e.target.closest('.quiz-chip');
        if (!chip) return;
        el.quizQuickTopics.querySelectorAll('.quiz-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (el.quizTopicInput) {
          el.quizTopicInput.value = chip.dataset.topic || '';
          el.quizTopicInput.focus();
        }
        if (el.quizError) el.quizError.classList.add('hidden');
      });
    }
    if (el.quizAttachBtn && el.quizFileInput) {
      el.quizAttachBtn.addEventListener('click', () => {
        el.quizFileInput.value = '';
        el.quizFileInput.click();
      });
      el.quizFileInput.addEventListener('change', async () => {
        if (el.quizFileStatus) {
          el.quizFileStatus.textContent = 'Reading file...';
          el.quizFileStatus.classList.remove('has-file');
        }
        await processSelectedFiles(el.quizFileInput.files);
        refreshQuizFileChip();
        if (el.quizError) el.quizError.classList.add('hidden');
      });
    }
    if (el.quizCountPills) {
      el.quizCountPills.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-count]');
        if (!btn) return;
        el.quizCountPills.querySelectorAll('.quiz-chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        if (el.quizCountInput) {
          el.quizCountInput.value = btn.dataset.count || '5';
        }
      });
    }
    if (el.quizCountInput) {
      el.quizCountInput.addEventListener('input', () => {
        if (!el.quizCountPills) return;
        const val = el.quizCountInput.value.trim();
        el.quizCountPills.querySelectorAll('.quiz-chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.count === val);
        });
      });
    }
    if (el.quizForm) {
      el.quizForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (activeFileReadPromise) {
          try {
            await activeFileReadPromise;
          } catch {
            // File read errors surfaced cleanly
          }
        }
        const rawTopic = (el.quizTopicInput?.value || '').trim();
        const hasPendingFile = state.pendingAttachments.length > 0;
        if (!rawTopic && !hasPendingFile) {
          if (el.quizError) {
            el.quizError.textContent = 'Please enter a topic heading (or attach a study file) to generate your quiz.';
            el.quizError.classList.remove('hidden');
          }
          el.quizTopicInput?.focus();
          return;
        }
        const topic = rawTopic || `From Attached File: ${state.pendingAttachments[0].name}`;
        const rawNum = Number(el.quizCountInput?.value || 5);
        const count = Number.isFinite(rawNum) ? Math.max(1, Math.min(100, Math.round(rawNum))) : 5;
        const difficulty = el.quizDiffSelect?.value || 'Medium';
        closeQuizModal();
        await launchGeneratedQuiz(topic, count, difficulty);
      });
    }

    // Verified Study Image & Diagram Studio Modal + Lightbox
    if (el.topbarImageBtn) {
      el.topbarImageBtn.addEventListener('click', () => openImageModal());
    }
    if (el.closeImageBtn) {
      el.closeImageBtn.addEventListener('click', closeImageModal);
    }
    if (el.imageCancelBtn) {
      el.imageCancelBtn.addEventListener('click', closeImageModal);
    }
    if (el.imageModal) {
      el.imageModal.addEventListener('click', (e) => {
        if (e.target === el.imageModal) closeImageModal();
      });
    }
    if (el.imageQuickTopics) {
      el.imageQuickTopics.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-img-topic]');
        if (!chip) return;
        el.imageQuickTopics.querySelectorAll('.quiz-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (el.imagePromptInput) {
          el.imagePromptInput.value = chip.dataset.imgTopic || '';
          el.imagePromptInput.focus();
        }
        if (el.imageError) el.imageError.classList.add('hidden');
      });
    }
    if (el.imageForm) {
      el.imageForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawTopic = (el.imagePromptInput?.value || '').trim();
        if (!rawTopic) {
          if (el.imageError) {
            el.imageError.textContent = 'Please enter a study topic or diagram name to create an image.';
            el.imageError.classList.remove('hidden');
          }
          el.imagePromptInput?.focus();
          return;
        }
        const codeGuard = getCodeRefusalReply(rawTopic, []);
        if (codeGuard) {
          if (el.imageError) {
            el.imageError.textContent = codeGuard;
            el.imageError.classList.remove('hidden');
          }
          return;
        }
        const typoGuard = detectTypingError(rawTopic);
        if (typoGuard) {
          if (el.imageError) {
            el.imageError.textContent = `Type Error: "${rawTopic}" looks like unrecognized text. Please enter a clear study topic (e.g., Photosynthesis, Solar System, Water Cycle).`;
            el.imageError.classList.remove('hidden');
          }
          return;
        }
        const style = el.imageStyleSelect?.value || 'diagram';
        closeImageModal();
        await launchCreatedStudyImage(rawTopic, style, `Create ${style}: ${rawTopic}`);
      });
    }
    if (el.closeLightboxBtn) {
      el.closeLightboxBtn.addEventListener('click', closeImageLightbox);
    }
    if (el.imageLightboxModal) {
      el.imageLightboxModal.addEventListener('click', (e) => {
        if (e.target === el.imageLightboxModal) closeImageLightbox();
      });
    }

    // Live Data & Trend Analysis Studio Modal
    if (el.topbarLiveBtn) {
      el.topbarLiveBtn.addEventListener('click', () => openLiveDataModal('gold'));
    }
    if (el.closeLiveModalBtn) {
      el.closeLiveModalBtn.addEventListener('click', closeLiveDataModal);
    }
    if (el.liveModalCancelBtn) {
      el.liveModalCancelBtn.addEventListener('click', closeLiveDataModal);
    }
    if (el.liveDataModal) {
      el.liveDataModal.addEventListener('click', (e) => {
        if (e.target === el.liveDataModal) closeLiveDataModal();
      });
    }
    if (el.refreshLiveTickerBtn) {
      el.refreshLiveTickerBtn.addEventListener('click', () => refreshLiveTicker(true));
    }
    if (el.liveTopicChips) {
      el.liveTopicChips.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-live-kind]');
        if (!chip) return;
        setLiveModalKind(chip.dataset.liveKind || 'gold');
      });
    }
    [
      el.liveCurrencySelect,
      el.livePuritySelect,
      el.liveWeightInput,
      el.liveFxAmountInput,
      el.liveFxFromSelect,
      el.liveFxToSelect,
    ].forEach((ctrl) => {
      if (ctrl) {
        ctrl.addEventListener('input', updateLiveEstimateBanner);
        ctrl.addEventListener('change', updateLiveEstimateBanner);
      }
    });
    if (el.liveDataForm) {
      el.liveDataForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const kind = state.liveKind || 'gold';
        let query = 'Today gold rate and live trend analysis';
        if (kind === 'gold') {
          const cur = el.liveCurrencySelect?.value || 'INR';
          const purity = el.livePuritySelect?.value || '24';
          const weight = Number(el.liveWeightInput?.value || 10);
          const safeW = Number.isFinite(weight) && weight > 0 ? weight : 10;
          query = `${safeW}g ${purity}k gold rate today in ${cur}`;
        } else if (kind === 'silver') {
          const cur = el.liveCurrencySelect?.value || 'INR';
          const weight = Number(el.liveWeightInput?.value || 1000);
          const safeW = Number.isFinite(weight) && weight > 0 ? weight : 1000;
          query = `${safeW}g silver rate today in ${cur}`;
        } else if (kind === 'fx') {
          const amt = Number(el.liveFxAmountInput?.value || 100);
          const from = el.liveFxFromSelect?.value || 'USD';
          const to = el.liveFxToSelect?.value || 'INR';
          if (from === to) {
            if (el.liveModalError) {
              el.liveModalError.textContent = 'Please select two different currencies for live FX analysis.';
              el.liveModalError.classList.remove('hidden');
            }
            return;
          }
          query = `${Number.isFinite(amt) && amt > 0 ? amt : 1} ${from} to ${to} live exchange rate`;
        } else if (kind === 'weather') {
          const city = (el.liveCityInput?.value || '').trim() || 'Chennai';
          query = `Live weather forecast analysis in ${city}`;
        } else if (kind === 'crypto') {
          const coin = el.liveCryptoCoinSelect?.value || 'BTC';
          const cur = el.liveCryptoCurSelect?.value || 'INR';
          query = `Live ${coin} price analysis in ${cur}`;
        } else if (kind === 'overview') {
          query = 'Live data analysis and market overview today';
        }
        closeLiveDataModal();
        await handleSendMessage(query);
      });
    }

    el.providerSelect.addEventListener('change', () => {
      const provider = el.providerSelect.value;
      populateModelOptions(provider);
      updateProviderHint();
    });

    el.toggleApiKeyBtn.addEventListener('click', () => {
      const hidden = el.apiKeyInput.type === 'password';
      el.apiKeyInput.type = hidden ? 'text' : 'password';
      el.toggleApiKeyBtn.textContent = hidden ? 'Hide' : 'Show';
    });

    el.refreshModelsBtn.addEventListener('click', detectGeminiModels);

    el.clearKeyBtn.addEventListener('click', () => {
      el.apiKeyInput.value = '';
      state.apiSettings.apiKey = '';
      writeJson(STORAGE_KEYS.API, state.apiSettings);
      refreshApiStatusIndicators();
      el.settingsStatus.classList.remove('err');
      el.settingsStatus.textContent = 'API key cleared. Switched to Demo Preview.';
    });

    el.saveSettingsBtn.addEventListener('click', () => {
      state.apiSettings = {
        provider: el.providerSelect.value,
        apiKey: el.apiKeyInput.value.trim(),
        ollamaUrl: el.ollamaUrlInput.value.trim() || 'http://localhost:11434',
        model: el.modelSelect.value,
      };
      writeJson(STORAGE_KEYS.API, state.apiSettings);
      refreshApiStatusIndicators();
      warmUpOllamaModel();
      el.settingsStatus.classList.remove('err');
      el.settingsStatus.textContent = 'Saved! Ready to answer your questions.';
      setTimeout(() => el.settingsModal.classList.add('hidden'), 650);
    });
  }

  function initWorkflowBanner() {
    const banner = document.getElementById('govWorkflowBanner');
    const track = document.getElementById('workflowTrack');
    const railProgress = document.getElementById('wfRailProgress');
    const railGlider = document.getElementById('wfRailGlider');
    const stageCounter = document.getElementById('wfStageCounter');
    const detailText = document.getElementById('wfDetailText');
    const prevBtn = document.getElementById('wfPrevBtn');
    const pauseBtn = document.getElementById('wfPauseBtn');
    const nextBtn = document.getElementById('wfNextBtn');
    const tryBtn = document.getElementById('wfTryBtn');
    if (!banner || !track) return;

    const nodes = Array.from(track.querySelectorAll('.wf-node'));
    if (!nodes.length) return;

    const stageDescriptions = [
      '<strong>Stage 01 — Select Mode:</strong> Pick Ask Anything, Explain Simple, Step-by-Step, or Exam Summary from the left menu.',
      '<strong>Stage 02 — Ask GK or Math:</strong> Ask factual GK questions or math equations — answered cleanly in &lt; 0.4s locally.',
      '<strong>Stage 03 — Attach Study PDF:</strong> Upload or drag &amp; drop lecture PDFs, CSVs, and notes up to 500 MB for instant Q&amp;A.',
      '<strong>Stage 04 — Accuracy Check:</strong> Built-in verification prevents factual hallucinations and stays 100% focused on academics.',
      '<strong>Stage 05 — Practice Quiz:</strong> Enter any syllabus topic or PDF to auto-generate 1–100 scored MCQ exam questions.',
    ];

    let activeStep = 0;
    let isPaused = false;
    let isHoverPaused = false;

    function applyStep(stepIndex) {
      const total = nodes.length;
      activeStep = ((stepIndex % total) + total) % total;
      nodes.forEach((node, idx) => {
        node.classList.toggle('is-active', idx === activeStep);
      });
      const pct = total > 1 ? (activeStep / (total - 1)) * 100 : 0;
      if (railProgress) railProgress.style.width = `${pct}%`;
      if (railGlider) railGlider.style.left = `${pct}%`;
      if (stageCounter) stageCounter.textContent = `Stage 0${activeStep + 1} / 0${total}`;
      if (detailText && stageDescriptions[activeStep]) {
        detailText.innerHTML = stageDescriptions[activeStep];
      }
    }

    function runStageAction(action) {
      if (action === 'mode') {
        const nextModeBtn = el.modePills?.querySelector('.mode-pill[data-mode="steps"]');
        nextModeBtn?.click();
      } else if (action === 'gk') {
        handleSendMessage('Which planet is known as the Red Planet?');
      } else if (action === 'attach') {
        el.fileInput?.click();
      } else if (action === 'verify') {
        handleSendMessage('who are');
      } else if (action === 'quiz') {
        if (typeof openQuizModal === 'function') openQuizModal();
      }
    }

    nodes.forEach((node, idx) => {
      node.addEventListener('click', () => {
        const alreadyActive = idx === activeStep;
        applyStep(idx);
        if (alreadyActive) {
          runStageAction(node.dataset.action);
        }
      });
    });

    prevBtn?.addEventListener('click', () => applyStep(activeStep - 1));
    nextBtn?.addEventListener('click', () => applyStep(activeStep + 1));
    pauseBtn?.addEventListener('click', () => {
      isPaused = !isPaused;
      pauseBtn.textContent = isPaused ? '▶' : '⏸';
      pauseBtn.title = isPaused ? 'Resume workflow animation' : 'Pause workflow animation';
    });
    tryBtn?.addEventListener('click', () => {
      const activeNode = nodes[activeStep];
      if (activeNode) runStageAction(activeNode.dataset.action);
    });

    banner.addEventListener('mouseenter', () => { isHoverPaused = true; });
    banner.addEventListener('mouseleave', () => { isHoverPaused = false; });

    applyStep(0);
    setInterval(() => {
      if (isPaused || isHoverPaused) return;
      if (el.heroEmptyState?.classList.contains('hidden')) return;
      if (el.appView?.classList.contains('hidden')) return;
      applyStep(activeStep + 1);
    }, 2800);
  }

  function initModernStudyControls() {
    const subjPills = document.getElementById('subjectPills');
    const topSubjTags = document.getElementById('topbarSubjectTags');
    const subjSelect = document.getElementById('subjectSelect');
    const trySampleBtn = document.getElementById('trySampleBtn');
    const quickChipsBar = document.getElementById('quickChipsBar');
    const micBtn = document.getElementById('micBtn');

    function setActiveSubject(subject) {
      const clean = subject || 'all';
      state.activeSubject = clean;
      if (subjSelect) subjSelect.value = clean;
      subjPills?.querySelectorAll('.subject-pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.subject === clean);
      });
      topSubjTags?.querySelectorAll('.subj-tag').forEach((b) => {
        b.classList.toggle('active', b.dataset.subject === clean);
      });
    }

    subjPills?.addEventListener('click', (e) => {
      const btn = e.target.closest('.subject-pill');
      if (!btn) return;
      setActiveSubject(btn.dataset.subject);
    });

    topSubjTags?.addEventListener('click', (e) => {
      const btn = e.target.closest('.subj-tag');
      if (!btn) return;
      setActiveSubject(btn.dataset.subject);
      if (el.promptInput) {
        const subjectLabel = btn.textContent.trim();
        el.promptInput.placeholder = `Ask your ${subjectLabel} question...`;
        el.promptInput.focus();
      }
    });

    subjSelect?.addEventListener('change', () => {
      setActiveSubject(subjSelect.value);
    });

    trySampleBtn?.addEventListener('click', () => {
      const q = trySampleBtn.dataset.prompt || 'Explain photosynthesis in simple terms';
      handleSendMessage(q);
    });

    quickChipsBar?.addEventListener('click', (e) => {
      const chip = e.target.closest('.quick-sug-chip');
      if (!chip) return;
      const action = chip.dataset.action;
      if (action === 'image') {
        openImageModal();
        return;
      }
      if (action === 'live-studio') {
        openLiveDataModal('gold');
        return;
      }
      if (action === 'quiz') {
        openQuizModal();
        return;
      }
      if (action === 'summary') {
        const sumMode = el.modePills?.querySelector('.mode-pill[data-mode="summary"]');
        sumMode?.click();
      }
      const prompt = chip.dataset.prompt;
      if (prompt) handleSendMessage(prompt);
    });

    if (micBtn) {
      let recognition = null;
      let listening = false;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

      micBtn.addEventListener('click', () => {
        if (!SpeechRec) {
          el.promptInput?.focus();
          if (el.typingStatusPill) {
            const sp = el.typingStatusPill.querySelector('span:last-child');
            if (sp) sp.textContent = 'Voice mic requires Chrome/Edge HTTPS or localhost — type your question below.';
            el.typingStatusPill.classList.remove('hidden');
            setTimeout(() => el.typingStatusPill.classList.add('hidden'), 2600);
          }
          return;
        }
        if (listening && recognition) {
          recognition.stop();
          return;
        }
        try {
          recognition = new SpeechRec();
          recognition.lang = 'en-US';
          recognition.interimResults = true;
          recognition.maxAlternatives = 1;
          listening = true;
          micBtn.classList.add('is-listening');

          recognition.onresult = (event) => {
            let transcript = '';
            for (let i = 0; i < event.results.length; i += 1) {
              transcript += event.results[i][0].transcript;
            }
            if (el.promptInput) {
              el.promptInput.value = transcript.trim();
              el.promptInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
          };
          recognition.onend = () => {
            listening = false;
            micBtn.classList.remove('is-listening');
          };
          recognition.onerror = () => {
            listening = false;
            micBtn.classList.remove('is-listening');
          };
          recognition.start();
        } catch {
          listening = false;
          micBtn.classList.remove('is-listening');
        }
      });
    }
  }

  async function init() {
    initBackgroundParticles();
    initAuthCardTilt();
    initWorkflowBanner();
    initModernStudyControls();
    wireEvents();
    await ensureSeedDemoUser();

    if (window.innerWidth <= 820) {
      el.sidebar.classList.add('collapsed');
    }

    const session = readJson(STORAGE_KEYS.SESSION, null);
    if (session && session.username) {
      state.currentUser = formatDisplayName(session.username);
      el.authView.classList.add('hidden');
      openWorkspace(state.currentUser);
    }
  }

  init();
})();
