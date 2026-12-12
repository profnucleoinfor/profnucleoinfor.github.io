const lessons = [
  {
    id: 1,
    title: 'Posição das mãos',
    icon: '🖐️',
    goal: 'Praticar a posição base: ASDF e JKL;',
    verse: '“Tudo o que fizerem, façam de todo o coração.” — Colossenses 3:23',
    texts: [
      'asdf jkl; asdf jkl;',
      'asdf jkl; asdf jkl; asdf jkl;',
      'fds a jkl ; asdf jkl;',
      'a s d f j k l ; a s d f j k l ;',
      'asdf jkl; sdlk fj;a asdf jkl;'
    ]
  },
  {
    id: 2,
    title: 'Fé e confiança',
    icon: '🙏',
    goal: 'Digitar palavras sobre confiar e não desanimar',
    verse: '“Confie no Senhor de todo o seu coração.” — Provérbios 3:5',
    texts: [
      'fé confiança esperança',
      'confie no Senhor de todo o coração',
      'não desanime continue firmemente',
      'a fé move montanhas',
      'confio em Deus em todo tempo'
    ]
  },
  {
    id: 3,
    title: 'Amor e respeito',
    icon: '❤️',
    goal: 'Praticar palavras que fortalecem as amizades',
    verse: '“Ame uns aos outros.” — João 13:34',
    texts: [
      'amor respeito amizade',
      'trate todos com carinho e respeito',
      'seja gentil e paciente',
      'o amor é paciente e bondoso',
      'respeite o próximo como a si mesmo'
    ]
  },
  {
    id: 4,
    title: 'Paciência e perseverança',
    icon: '🌱',
    goal: 'Digitar com atenção, sem desistir',
    verse: '“O que é paciente mostra prudência.” — Provérbios 14:29',
    texts: [
      'paciência calma atenção',
      'persistir é aprender',
      'continue com cuidado e foco',
      'a perseverança produz caráter',
      'com paciência se chega longe'
    ]
  },
  {
    id: 5,
    title: 'Gratidão e alegria',
    icon: '😄',
    goal: 'Digitar palavras de gratidão e alegria',
    verse: '“Deem graças em todas as circunstâncias.” — 1 Tessalonicenses 5:18',
    texts: [
      'gratidão alegria paz',
      'seja agradecido sempre',
      'celebre cada conquista',
      'a alegria do Senhor é a nossa força',
      'agradeço a Deus por tudo'
    ]
  },
  {
    id: 6,
    title: 'Acentos e cedilha',
    icon: '✨',
    goal: 'Praticar ç, ã, õ, é, ê, í, ó, ú, â e ô',
    verse: '“Sejam agradáveis as palavras que saem da boca de vocês.” — Efésios 4:29',
    texts: [
      'ação coração oração',
      'çã ã õ ê í ó ú â ô',
      'aprendizado oração coração',
      'não se esqueça da atenção',
      'a bênção vem da oração'
    ]
  },
  {
    id: 7,
    title: 'Verdades bíblicas',
    icon: '📖',
    goal: 'Digitar verdades que fortalecem a fé e o caráter',
    verse: '“Lâmpada para os meus pés é a tua palavra.” — Salmo 119:105',
    texts: [
      'Deus é amor',
      'Jesus ensina a verdade',
      'a Bíblia orienta a vida',
      'a palavra de Deus é viva',
      'Cristo é o caminho a verdade e a vida'
    ]
  },
  {
    id: 8,
    title: 'O plano da salvação',
    icon: '✝️',
    goal: 'Entender o amor de Deus, o perdão em Jesus e a nova vida',
    verse: '“Porque Deus amou o mundo de tal maneira que deu seu Filho unigênito.” — João 3:16',
    texts: [
      'Deus ama você',
      'Jesus oferece perdão',
      'nova vida em Cristo',
      'Jesus morreu e ressuscitou por nós',
      'crendo em Jesus temos vida eterna'
    ]
  },
  {
    id: 9,
    title: 'Desafio final: luz e serviço',
    icon: '⭐',
    goal: 'Digitar com velocidade, precisão e propósito',
    verse: '“Vocês são a luz do mundo.” — Mateus 5:14',
    texts: [
      'seja luz onde você estiver',
      'sirva com excelência',
      'dedique seu trabalho ao Senhor',
      'brilhe a luz de Cristo em você',
      'faça tudo para a glória de Deus'
    ]
  }
];

(() => {
  'use strict';

  const STORAGE_KEY = 'nicDigitaçãoPropositoV7';
  const $ = id => document.getElementById(id);

  // Estado único por navegador (sem identificação de aluno)
  let state = { lessons: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      state = saved.lessons ? saved : { lessons: saved };
    }
  } catch {
    state = { lessons: {} };
  }

  let current = null;
  let textIndex = 0;
  let startTime = null;
  let finished = false;
  let errors = 0;
  let streak = 0;

  function setText(id, text) {
    const el = $(id);
    if (el) el.textContent = text;
  }

  function setHtml(id, html) {
    const el = $(id);
    if (el) el.innerHTML = html;
  }

  function setStyleWidth(id, value) {
    const el = $(id);
    if (el) el.style.width = value;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('[NIC] Não foi possível salvar o progresso.', e);
    }
    renderHome();
    renderPerformance();
  }

  function xpFor(wpm, acc) {
    return Math.max(10, Math.min(120, Math.round(wpm * 4 + (acc - 60) * 2)));
  }

  function level(xp) {
    if (xp >= 1200) return 'Mestre do Teclado';
    if (xp >= 800) return 'Digitador Avançado';
    if (xp >= 400) return 'Digitador Intermediário';
    if (xp >= 150) return 'Aprendiz Rápido';
    return 'Iniciante';
  }

  function feedback(type, msg) {
    const f = $('feedback');
    if (f) f.className = 'feedback show ' + type;
    setHtml('feedback', msg);
  }

  function hideFeedback() {
    const f = $('feedback');
    if (f) f.className = 'feedback';
  }

  function renderHome() {
    const grid = $('lessonGrid');
    if (!grid) return;

    const progress = state.lessons || {};
    let xp = 0;
    let best = 0;
    let done = 0;

    lessons.forEach(l => {
      const s = progress[l.id];
      if (s) {
        xp += s.xp || 0;
        best = Math.max(best, s.wpm || 0);
        if (s.completed) done++;
      }
    });

    const fragment = document.createDocumentFragment();

    lessons.forEach(l => {
      const s = progress[l.id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'lesson';
      card.setAttribute('aria-label', 'Abrir missão ' + l.title);
      card.innerHTML = `<span aria-hidden="true">${l.icon}</span><h3>${l.title}</h3><p>${l.goal}</p>`;

      if (s?.completed) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = `Concluída · ${s.wpm || 0} PPM · ${s.acc || 0}%`;
        card.appendChild(badge);
      }

      card.addEventListener('click', () => openLesson(l));
      fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
    setText('doneCount', String(done));
    setText('xpTotal', String(xp));
    setText('bestWpm', String(best));
    setStyleWidth('xpBar', `${Math.min(100, (xp / 1200) * 100)}%`);
  }

  function renderPerformance() {
    const box = $('performanceSummary');
    if (!box) return;

    const progress = state.lessons || {};
    const hasData = Object.keys(progress).length > 0;

    if (!hasData) {
      box.innerHTML = '<p class="performance-note">Complete algumas missões no Treino de Digitação para ver seu desempenho aqui.</p>';
      return;
    }

    let xp = 0;
    let best = 0;
    let done = 0;
    let accTotal = 0;
    let count = 0;

    Object.values(progress).forEach(s => {
      xp += s.xp || 0;
      best = Math.max(best, s.wpm || 0);
      if (s.completed) done++;
      if (s.acc) {
        accTotal += s.acc;
        count++;
      }
    });

    const avg = count ? Math.round(accTotal / count) : 0;

    box.replaceChildren();

    [
      ['XP total', xp],
      ['Melhor PPM', best],
      ['Missões concluídas', done],
      ['Precisão média', `${avg}%`],
      ['Nível', level(xp)]
    ].forEach(([label, value]) => {
      const item = document.createElement('div');
      item.className = 'performance-item';
      const strong = document.createElement('strong');
      strong.textContent = String(value);
      const span = document.createElement('span');
      span.textContent = label;
      item.append(strong, span);
      box.appendChild(item);
    });
  }

  function openLesson(l) {
    current = l;
    textIndex = 0;
    errors = 0;
    streak = 0;
    finished = false;

    setText('lessonTitle', `${l.icon} ${l.title}`);
    setText('verse', l.verse);

    if ($('lessonGrid')) $('lessonGrid').hidden = true;
    if ($('trainScreen')) $('trainScreen').hidden = false;

    loadText();
  }

  function loadText() {
    if (!current) return;

    const text = current.texts[textIndex];
    startTime = null;
    finished = false;
    errors = 0;
    streak = 0;

    const typing = $('typing');
    if (typing) {
      typing.value = '';
      typing.disabled = false;
      typing.className = '';
      typing.focus();
    }

    renderTarget(text, '');
    setStyleWidth('progress', '0%');
    setText('timer', '0s');
    setText('liveWpm', '0');
    setText('liveAcc', '100%');
    setText('liveErrors', '0');
    setText('liveStreak', '0');
    hideFeedback();

    const result = $('result');
    if (result) result.className = 'result';
  }

  function renderTarget(text, typed) {
    let h = '';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      let cls = 'pending';
      if (i < typed.length) cls = typed[i] === c ? 'correct' : 'wrong';
      if (i === typed.length) cls += ' cursor';
      h += `<span class="${cls}">${c === ' ' ? '&nbsp;' : c}</span>`;
    }
    setHtml('target', h);
  }

  function updateLive(wpm, acc, err, str) {
    setText('liveWpm', String(wpm));
    setText('liveAcc', acc + '%');
    setText('liveErrors', String(err));
    setText('liveStreak', String(str));
  }

  function metrics(text, typed) {
    let right = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === text[i]) right++;
    }
    const secs = startTime ? Math.max(1, (Date.now() - startTime) / 1000) : 1;
    const wpm = Math.round(typed.length / 5 / (secs / 60));
    const acc = typed.length ? Math.round((right / typed.length) * 100) : 100;
    return { wpm: Math.max(0, wpm), acc, secs };
  }

  function checkText() {
    if (!current) return;

    const text = current.texts[textIndex];
    const typed = $('typing')?.value || '';
    const m = metrics(text, typed);

    if (m.acc >= 90) {
      feedback('good', `🌟 <strong>Que legal!</strong> Sua precisão foi de ${m.acc}% e você digitou ${m.wpm} PPM.`);
    } else if (m.acc >= 80) {
      feedback('warn', `👍 <strong>Bom trabalho!</strong> Precisão: ${m.acc}%. Vamos tentar novamente, com calma.`);
    } else {
      feedback('bad', `💪 <strong>Vamos tentar de novo!</strong> Precisão: ${m.acc}%. Respire e digite devagar.`);
    }

    if (m.acc >= 80) {
      if (textIndex < current.texts.length - 1) {
        setTimeout(() => {
          textIndex++;
          loadText();
        }, 900);
      } else {
        // Missão concluída
        const progress = state.lessons;
        const old = progress[current.id] || { xp: 0, wpm: 0, acc: 0, completed: false };
        const xp = xpFor(m.wpm, m.acc);

        progress[current.id] = {
          xp: Math.max(old.xp || 0, xp),
          wpm: Math.max(old.wpm || 0, m.wpm),
          acc: Math.max(old.acc || 0, m.acc),
          completed: true
        };

        save();
        finished = true;

        const typing = $('typing');
        if (typing) typing.disabled = true;

        setText('finalXp', `${progress[current.id].xp} XP`);
        setText('wpm', String(m.wpm));
        setText('acc', `${m.acc}%`);
        setText('errors', String(errors));
        setText('elapsed', `${Math.round(m.secs)}s`);
        setText('resultVerse', current.verse);
        setHtml('coach', `<strong>${level(progress[current.id].xp)}</strong>. Continue praticando postura e precisão.`);

        const result = $('result');
        if (result) result.className = 'result show';
      }
    } else {
      setTimeout(() => {
        if (!finished) loadText();
      }, 1400);
    }
  }

  // Evento de digitação
  const typing = $('typing');
  if (typing) {
    typing.addEventListener('input', () => {
      if (finished || !current) return;

      const text = current.texts[textIndex];
      let typed = typing.value;

      if (typed.length > text.length) {
        typing.value = typed.slice(0, text.length);
        typed = typing.value;
      }

      if (!startTime && typed.length) startTime = Date.now();

      const i = typed.length - 1;
      if (i >= 0) {
        if (typed[i] === text[i]) {
          streak++;
          if (streak === 10) {
            feedback('good', '🔥 <strong>Muito bem!</strong> Você acertou 10 letras seguidas!');
          }
        } else {
          errors++;
          streak = 0;
          typing.className = 'error';
          setTimeout(() => (typing.className = ''), 150);
        }
      }

      renderTarget(text, typed);
      const m = metrics(text, typed);
      updateLive(m.wpm, m.acc, errors, streak);
      setStyleWidth('progress', (typed.length / text.length) * 100 + '%');
      setText('timer', Math.round(m.secs) + 's');

      if (typed.length >= text.length) checkText();
    });
  }

  // Botões
  if ($('resetBtn')) $('resetBtn').addEventListener('click', loadText);

  if ($('nextTextBtn')) {
    $('nextTextBtn').addEventListener('click', () => {
      if (!current) return;
      if (textIndex < current.texts.length - 1) {
        textIndex++;
        loadText();
      } else {
        feedback('warn', 'Este já é o último texto da missão. Continue digitando para finalizar.');
      }
    });
  }

  function returnHome() {
    const train = $('trainScreen');
    if (train) train.hidden = true;
    const grid = $('lessonGrid');
    if (grid) grid.hidden = false;
    renderHome();
  }

  if ($('backBtn')) $('backBtn').addEventListener('click', returnHome);
  if ($('homeBtn')) $('homeBtn').addEventListener('click', returnHome);

  // Inicialização
  renderHome();
  renderPerformance();

  window.addEventListener('nic:desempenho-aberto', renderPerformance);
})();
