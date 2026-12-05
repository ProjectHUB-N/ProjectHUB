
(() => {
  const search = document.getElementById('search');
  const filter = document.getElementById('filter');
  const cards = [...document.querySelectorAll('.project')];
  const none = document.getElementById('none');

  // Project search and category filter
  function applyFilters() {
    const q = search.value.toLowerCase().trim();
    const cat = filter.value;
    let count = 0;

    cards.forEach(card => {
      const matches =
        (cat === 'All' || card.dataset.category === cat) &&
        card.innerText.toLowerCase().includes(q);

      card.hidden = !matches;
      if (matches) count++;
    });

    if (none) none.hidden = count !== 0;
  }

  if (search && filter) {
    search.addEventListener('input', applyFilters);
    filter.addEventListener('change', applyFilters);
  }

  // Mobile navigation
  const menu = document.getElementById('menu');
  const navlinks = document.getElementById('navlinks');

  if (menu && navlinks) {
    menu.addEventListener('click', () => {
      navlinks.classList.toggle('open');
    });

    navlinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navlinks.classList.remove('open');
      });
    });
  }

  // Demo publishing form
  const demoForm = document.getElementById('demoForm');

  if (demoForm) {
    demoForm.addEventListener('submit', e => {
      e.preventDefault();
      const message = document.getElementById('formMessage');

      if (message) {
        message.textContent =
          'Preview only: your details were not uploaded or saved.\n' +
          'Online publishing will activate after backend and moderation setup.';
      }
    });
  }

  // Scroll reveal animations
  const targets = document.querySelectorAll(
    '.section, .zones article, .manifesto-inner, .founder'
  );

  targets.forEach(x => x.classList.add('reveal'));

  if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(x => io.observe(x));
  } else {
    targets.forEach(x => x.classList.add('visible'));
  }

  // Academy assembly animation
  const buildPlay = document.getElementById('buildPlay');

  if (buildPlay) {
    buildPlay.addEventListener('click', () => {
      const parts = [...document.querySelectorAll('.build-part')];
      const status = document.getElementById('buildStatus');

      parts.forEach(p => p.classList.remove('on'));

      let i = 0;
      buildPlay.disabled = true;

      const reveal = () => {
        if (i < parts.length) {
          parts[i].classList.add('on');

          if (status) {
            status.textContent = 'Step ' + (i + 1) + ' of ' + parts.length;
          }

          i++;
          setTimeout(reveal, 650);
        } else {
          if (status) status.textContent = 'Concept animation complete';
          buildPlay.disabled = false;
        }
      };

      reveal();
    });
  }

  // Academy lessons
  const lessonText = {
    electricity:
      'Electricity is the movement of electric charge. A simple circuit needs a complete path and a suitable power source.',
    arduino:
      'Arduino is an open-source electronics platform. A microcontroller board runs a sketch and interacts with connected components.',
    sensors:
      'Sensors detect things such as distance, light, temperature or movement and provide information to a project.',
    safety:
      'Learn component names and circuit concepts first.\nFor real workshop activities, follow the equipment guidance and work with a knowledgeable adult.'
  };

  document.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => {
      const output = document.getElementById('lessonOutput');
      if (output) {
        output.textContent = lessonText[button.dataset.lesson] ||
          'Lesson not available yet.';
      }
    });
  });

  // Component library search
  const componentSearch = document.getElementById('componentSearch');

  if (componentSearch) {
    componentSearch.addEventListener('input', () => {
      const q = componentSearch.value.toLowerCase();

      document.querySelectorAll('#componentGrid article').forEach(article => {
        article.hidden = !article.innerText.toLowerCase().includes(q);
      });
    });
  }

  // HUB-BOT offline knowledge base
  const botAnswers = [
    [/resistor|resistance/i,
      'A resistor limits current in a circuit. It is commonly used with an LED to help keep the current within a suitable range.'],
    [/capacitor/i,
      'A capacitor stores and releases electrical energy. You may see it used for filtering, smoothing and timing.'],
    [/led|light emitting/i,
      'An LED is a light-emitting diode. It is used as an indicator, in displays and in lighting projects.'],
    [/arduino|uno/i,
      'Arduino is a beginner-friendly electronics platform.\nYou write a sketch that tells its microcontroller how to respond to inputs and control outputs.'],
    [/esp32/i,
      'ESP32 is a microcontroller family with wireless features on many boards. It is popular for connected projects and sensors.'],
    [/sensor|ultrasonic/i,
      'A sensor detects a physical condition such as distance, light or temperature and gives a signal a controller can use.'],
    [/motor driver|l298|l293/i,
      'A motor driver is an interface between a controller and a motor.\nIt helps the controller manage motor operation.'],
    [/solder/i,
      'Soldering joins electronic parts using a filler metal. This site teaches concepts and safety awareness only; real workshop work needs suitable adult supervision.'],
    [/robot/i,
      'A robot combines a controller, inputs such as sensors, and outputs such as motors. Start by understanding each block and its job.']
  ];

  const botForm = document.getElementById('botForm');

  if (botForm) {
    botForm.addEventListener('submit', e => {
      e.preventDefault();

      const question = document.getElementById('botQuestion');
      const chat = document.getElementById('botChat');

      if (!question || !chat) return;

      const q = question.value.trim();
      if (!q) return;

      const match = botAnswers.find(([regex]) => regex.test(q));

      const answer = match
        ? match[1]
        : 'I do not have a lesson for that exact question yet.\n' +
          'Try asking about Arduino, ESP32, resistor, capacitor, LED, sensors, motor drivers or soldering concepts.';

      const p = document.createElement('p');
      p.className = 'bot-answer';

      const b = document.createElement('b');
      b.textContent = 'HUB-BOT: ';

      p.append(b, document.createTextNode(answer));
      chat.append(p);

      question.value = '';
      p.scrollIntoView({ block: 'nearest' });
    });
  }

  // Project library count
  const projectCount = document.querySelectorAll('#cards .project').length;
  const pc = document.getElementById('projectCount');

  if (pc) pc.textContent = String(projectCount).padStart(2, '0');

  // Personal learning timer
  let seconds = Number(localStorage.getItem('phn-study-seconds') || 0);
  let running = false;
  let timerHandle = null;
  let lastTick = 0;

  const timeEl = document.getElementById('studyTime');
  const stateEl = document.getElementById('timerState');

  function drawTime() {
    if (!timeEl) return;

    timeEl.textContent =
      String(Math.floor(seconds / 3600)).padStart(2, '0') + ':' +
      String(Math.floor(seconds / 60) % 60).padStart(2, '0') + ':' +
      String(seconds % 60).padStart(2, '0');
  }

  drawTime();

  const startBtn = document.getElementById('timerStart');
  const stopBtn = document.getElementById('timerStop');
  const resetBtn = document.getElementById('timerReset');

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (running) return;

      running = true;
      lastTick = Date.now();

      if (stateEl) {
        stateEl.textContent = 'Timer running — only while this page is open';
      }

      const tick = () => {
        if (!running) return;

        const now = Date.now();
        seconds += Math.floor((now - lastTick) / 1000);
        lastTick = now;

        localStorage.setItem('phn-study-seconds', String(seconds));
        drawTime();

        timerHandle = setTimeout(tick, 1000);
      };

      tick();
    });
  }

  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      running = false;
      clearTimeout(timerHandle);
      localStorage.setItem('phn-study-seconds', String(seconds));
      if (stateEl) stateEl.textContent = 'Timer stopped';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      running = false;
      clearTimeout(timerHandle);
      seconds = 0;

      localStorage.setItem('phn-study-seconds', '0');
      drawTime();

      if (stateEl) stateEl.textContent = 'Timer reset';
    });
  }

  // Personal project counter
  let mine = Number(localStorage.getItem('phn-my-projects') || 0);
  const mineEl = document.getElementById('myProjectCount');

  if (mineEl) mineEl.textContent = String(mine);

  const addMine = document.getElementById('addMyProject');

  if (addMine) {
    addMine.addEventListener('click', () => {
      mine++;
      localStorage.setItem('phn-my-projects', String(mine));
/* ProjectHUB-N Component Search Fix */
.component-grid article[hidden] {
  display: none !important;
}
      if (mineEl) mineEl.textContent = String(mine);
    });
  }
})();
