/* Кабинет А. С. Пушкина — демонстрационный проект.
   Интерактивная мемориальная комната: хотспоты, модальные окна, аудиозона. */

(function () {
  'use strict';

  /* ---------- содержимое объектов ---------- */
  var CONTENT = {
    portrait: {
      title: 'Портрет Пушкина',
      img: 'assets/photo/web/m-portrait.jpg',
      alt: 'Портрет А. С. Пушкина работы О. А. Кипренского, 1827 год',
      html: '<p>Александр Сергеевич Пушкин (1799–1837) — русский поэт, драматург и прозаик, ' +
        'родоначальник современного русского литературного языка.</p>' +
        '<p>Портрет написал Орест Кипренский в 1827 году — один из самых известных прижизненных ' +
        'изображений поэта. Пушкин учился в Царскосельском лицее, автор поэмы «Руслан и Людмила», ' +
        'романа «Евгений Онегин», поэмы «Медный всадник», повести «Капитанская дочка».</p>' +
        '<p>Погиб на дуэли с Жоржем Дантесом 27 января (9 февраля) 1837 года в Санкт-Петербурге.</p>'
    },
    desk: {
      title: 'Письменный стол',
      img: 'assets/photo/web/m-desk.jpg',
      alt: 'Письменный стол с пером, чернильницей и рукописями',
      html: '<p>Пушкин писал пером и чернилами, оставляя множество черновиков. ' +
        'Роман «Евгений Онегин» создавался с 1823 по 1831 год.</p>' +
        '<p>Рукописи поэта хранятся в Пушкинском доме (ИРЛИ РАН) и других архивах. ' +
        'Черновики показывают, как он переписывал строки по нескольку раз, отыскивая точное слово.</p>'
    },
    books: {
      title: 'Книжная полка',
      img: 'assets/photo/web/m-books.jpg',
      alt: 'Книжные стеллажи с old-изданиями',
      html: '<p>Основные произведения А. С. Пушкина:</p>' +
        '<ul>' +
        '<li>«Руслан и Людмила» (1820)</li>' +
        '<li>«Кавказский пленник» (1822)</li>' +
        '<li>«Бахчисарайский фонтан» (1824)</li>' +
        '<li>«Евгений Онегин» (1823–1831)</li>' +
        '<li>«Борис Годунов» (1825)</li>' +
        '<li>«Пиковая дама» (1834)</li>' +
        '<li>«Капитанская дочка» (1836)</li>' +
        '<li>Стихотворения: «Зимнее утро», «Я вас любил…», «Я помню чудное мгновенье…»</li>' +
        '</ul>'
    },
    clock: {
      title: 'Часы и эпоха',
      img: 'assets/photo/web/m-clock.jpg',
      alt: 'Интерьер мемориального кабинета',
      html: '<p>1820–1830-е годы — эпоха Александра I и Николая I, «золотой век» русской поэзии.</p>' +
        '<p>Петербург — столица империи; в салонах и Царскосельском лицее звучат стихи. ' +
        'Пушкин живёт то в Петербурге, то в Царском Селе, в южных ссылках и в Михайловском.</p>' +
        '<p>Осенью 1830 года в Болдине за несколько недель он создал «Повести Белкина», ' +
        '«Маленькие трагедии» и новые главы «Евгения Онегина» — этот период назвали «Болдинской осенью».</p>'
    },
    audio: {
      title: 'Аудиозона',
      img: 'assets/photo/web/m-audio.jpg',
      alt: 'Кабинет с креслом — место для чтения',
      html: '<p>Демонстрационная функция: браузер прочитает отрывок из стихотворения ' +
        '«Зимнее утро» синтезом речи.</p>' +
        '<p>«Мороз и солнце; день чудесный! Еще ты дремлешь, друг прелестный — ' +
        'Пора, красавица, проснись…»</p>',
      audio: 'Мороз и солнце; день чудесный! Еще ты дремлешь, друг прелестный — ' +
        'Пора, красавица, проснись. Открой сомкнуты негой взоры навстречу северной Авроры, ' +
        'звездою севера явись!'
    }
  };

  var LABELS = {
    portrait: 'Портрет — биография',
    desk: 'Стол — рукописи и творчество',
    books: 'Полка — произведения',
    clock: 'Часы — эпоха',
    audio: 'Аудиозона — послушать'
  };

  /* ---------- масштаб сцены и панорама ---------- */
  var stage = document.getElementById('stage');
  var viewport = document.getElementById('viewport');
  var MODE = 'contain';          /* contain — вписывание; cover — заполнение + drag */
  var pan = { x: 0, y: 0 };      /* текущий сдвиг в px экрана */
  var scale = 1;
  var coverPanInit = false;      /* стартовый центр задан только один раз */

  function clampPan() {
    /* сцена не должна уходить за край: видимая область всегда внутри фото */
    var w = 1200 * scale, h = 800 * scale;
    var maxX = Math.max(0, (w - window.innerWidth) / 2);
    var maxY = Math.max(0, (h - window.innerHeight) / 2);
    pan.x = Math.max(-maxX, Math.min(maxX, pan.x));
    pan.y = Math.max(-maxY, Math.min(maxY, pan.y));
  }

  function applyStage() {
    clampPan();
    stage.style.setProperty('--s', String(scale));
    stage.style.setProperty('--panX', pan.x + 'px');
    stage.style.setProperty('--panY', pan.y + 'px');
    /* точки-хотспоты не должны мельчать на маленьких экранах */
    stage.style.setProperty('--inv', String(Math.min(2.6, Math.max(1, 1 / scale))));
    var pannable = MODE === 'cover';
    viewport.classList.toggle('pannable', pannable);
  }

  function fit() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var contain = Math.min(vw / 1200, vh / 800);
    var cover = Math.max(vw / 1200, vh / 800);
    /* cover — на телефонных экранах (узких или альбомных), где вписывание
       оставляет комнату маленькой; на десктопе — как раньше, вписывание */
    MODE = (vw <= 760 || vh <= 500) ? 'cover' : 'contain';
    scale = (MODE === 'cover') ? cover : contain;
    if (MODE === 'contain') {
      pan.x = 0; pan.y = 0;
    } else if (!coverPanInit) {
      /* стартовый вид — на письменном столе (36%;48% сцены 1200×800) */
      pan.x = (600 - 432) * scale;
      pan.y = (400 - 384) * scale;
      coverPanInit = true;
    }
    applyStage();
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  fit();

  /* ---------- перетаскивание комнаты (touch + мышь) ---------- */
  var drag = null;               /* {pointerId, startX, startY, panX, panY, moved} */
  var suppressClick = false;     /* клик после перетаскивания не открывает окно */

  viewport.addEventListener('pointerdown', function (e) {
    suppressClick = false;       /* новое взаимодействие — снимаем погашение */
    if (MODE !== 'cover' || e.button > 0) return;   /* cover-режим; только ЛКМ */
    drag = {
      pointerId: e.pointerId,
      startX: e.clientX, startY: e.clientY,
      panX: pan.x, panY: pan.y,
      moved: false
    };
    /* без setPointerCapture — иначе клик по точке может уйти на viewport;
       touch-указатели и так захватываются неявно, мышь — на window ниже */
  });

  window.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    var dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 8) return;  /* порог */
    if (!drag.moved) {
      drag.moved = true;
      viewport.classList.add('dragging');
    }
    pan.x = drag.panX + dx;
    pan.y = drag.panY + dy;
    applyStage();
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    if (drag.moved) {
      suppressClick = true;      /* погасить клик, завершивший перетаскивание */
      setTimeout(function () { suppressClick = false; }, 150);
      viewport.classList.remove('dragging');
    }
    drag = null;
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* ---------- подсказка ---------- */
  var hint = document.getElementById('hint');
  var hintTimer = null;
  function showHint(text) {
    hint.textContent = text;
    hint.classList.add('show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hint.classList.remove('show'); }, 2600);
  }

  /* ---------- модальное окно ---------- */
  var modal = document.getElementById('modal');
  var modalImg = document.getElementById('modal-img');
  var modalTitle = document.getElementById('modal-title');
  var modalText = document.getElementById('modal-text');
  var audioBtn = document.getElementById('audio-btn');
  var lastFocus = null;
  var currentKey = null;

  function openModal(key) {
    var c = CONTENT[key];
    if (!c) return;
    currentKey = key;
    modalImg.src = c.img;
    modalImg.alt = c.alt;
    modalTitle.textContent = c.title;
    modalText.innerHTML = c.html;
    if (c.audio && 'speechSynthesis' in window) {
      /* сперва показываем кнопку; если голоса ru-RU точно нет — фолбэк */
      if (hasRussianVoice() === false) {
        showAudioFallback('В этом браузере нет русского голоса — ' +
          'прочитайте отрывок текстом выше.');
      } else {
        audioBtn.hidden = false;
        audioFallback.hidden = true;
        audioBtn.classList.remove('playing');
        audioBtn.querySelector('.audio-label').textContent = 'Слушать отрывок';
        audioBtn.querySelector('.audio-icon').textContent = '▶';
      }
    } else {
      audioBtn.hidden = true;
      audioFallback.hidden = true;
    }
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close').focus();
    document.querySelectorAll('.hotspot').forEach(function (h) {
      h.classList.toggle('active', h.dataset.target === key);
    });
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    stopAudio();
    document.querySelectorAll('.hotspot').forEach(function (h) { h.classList.remove('active'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- аудио (синтез речи браузера) ---------- */
  var speaking = false;
  var audioFallback = document.getElementById('audio-fallback');

  /* Голоса загружаются асинхронно — перечитываем при каждой проверке. */
  function russianVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < voices.length; i++) {
      var lang = (voices[i].lang || '').toLowerCase().replace('_', '-');
      if (lang.indexOf('ru') === 0) return voices[i];
    }
    return null;
  }
  /* true — русский голос есть; false — точно нет; null — ещё неизвестно
     (голоса не загрузились — попробуем молча, ошибку поймает onerror). */
  function hasRussianVoice() {
    if (!('speechSynthesis' in window)) return false;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    return !!russianVoice();
  }

  function showAudioFallback(msg) {
    if (msg) audioFallback.textContent = msg;
    audioFallback.hidden = false;
    audioBtn.hidden = true;
  }

  function stopAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    speaking = false;
    if (audioBtn) {
      audioBtn.classList.remove('playing');
      audioBtn.querySelector('.audio-label').textContent = 'Слушать отрывок';
      audioBtn.querySelector('.audio-icon').textContent = '▶';
    }
  }
  function toggleAudio() {
    if (!('speechSynthesis' in window)) {
      showAudioFallback('Синтез речи не поддерживается этим браузером — ' +
        'прочитайте отрывок текстом выше.');
      return;
    }
    if (speaking) { stopAudio(); return; }
    var c = CONTENT[currentKey];
    if (!c || !c.audio) return;
    if (hasRussianVoice() === false) {
      showAudioFallback('В этом браузере нет русского голоса — ' +
        'прочитайте отрывок текстом выше.');
      return;
    }
    var u = new SpeechSynthesisUtterance(c.audio);
    u.lang = 'ru-RU';
    var ru = russianVoice();
    if (ru) u.voice = ru;
    u.rate = 0.95;
    u.onend = stopAudio;
    u.onerror = function () {
      stopAudio();
      showAudioFallback('Не удалось включить озвучку — ' +
        'прочитайте отрывок текстом выше.');
    };
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (err) {
      stopAudio();
      showAudioFallback('Не удалось включить озвучку — ' +
        'прочитайте отрывок текстом выше.');
      return;
    }
    speaking = true;
    audioBtn.classList.add('playing');
    audioBtn.querySelector('.audio-label').textContent = 'Остановить';
    audioBtn.querySelector('.audio-icon').textContent = '■';
  }

  /* голоса могут прийти позже — прогреваем список и снимаем фолбэк,
     если русский голос так и не появился, пока окно открыто */
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      if (currentKey === 'audio' && !modal.hidden && hasRussianVoice() === false) {
        showAudioFallback('В этом браузере нет русского голоса — ' +
          'прочитайте отрывок текстом выше.');
      }
    });
  }

  /* ---------- обработчики ---------- */
  document.querySelectorAll('.hotspot').forEach(function (h) {
    var key = h.dataset.target;
    h.addEventListener('click', function () {
      if (suppressClick) return;    /* клик по итогу перетаскивания */
      openModal(key);
    });
    h.addEventListener('mouseenter', function () { showHint(LABELS[key] || ''); });
    h.addEventListener('focus', function () { showHint(LABELS[key] || ''); });
    h.addEventListener('mouseleave', function () { hint.classList.remove('show'); });
    h.addEventListener('blur', function () { hint.classList.remove('show'); });
    h.addEventListener('touchstart', function () { showHint(LABELS[key] || ''); }, { passive: true });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('back-btn').addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  audioBtn.addEventListener('click', toggleAudio);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* остановить озвучку при уходе со страницы */
  window.addEventListener('beforeunload', function () {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });

  /* ---------- приветственная подсказка ---------- */
  setTimeout(function () {
    showHint(MODE === 'cover'
      ? 'Потяните комнату, чтобы осмотреть её, нажмите на точки'
      : 'Нажмите на светящиеся точки, чтобы осмотреть комнату');
  }, 900);
})();
