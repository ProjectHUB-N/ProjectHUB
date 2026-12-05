
(() => {
  'use strict';

  // ==========================================
  // 1. PROJECT SEARCH AND CATEGORY FILTER
  // ==========================================
  const projectSearch = document.getElementById('search');
  const projectFilter = document.getElementById('filter');
  const projectCards = [...document.querySelectorAll('#cards .project')];
  const noProjectsMessage = document.getElementById('none');

  function applyProjectFilters() {
    const query = projectSearch
      ? projectSearch.value.toLowerCase().trim()
      : '';

    const category = projectFilter ? projectFilter.value : 'All';
    let visibleCount = 0;

    projectCards.forEach(card => {
      const matchesCategory =
        category === 'All' || card.dataset.category === category;

      const matchesSearch =
        card.innerText.toLowerCase().includes(query);

      const visible = matchesCategory && matchesSearch;
      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if (noProjectsMessage) {
      noProjectsMessage.hidden = visibleCount !== 0;
    }
  }

  if (projectSearch) {
    projectSearch.addEventListener('input', applyProjectFilters);
  }

  if (projectFilter) {
    projectFilter.addEventListener('change', applyProjectFilters);
  }


  // ==========================================
  // 2. MOBILE NAVIGATION
  // ==========================================
  const menuButton = document.getElementById('menu');
  const navigationLinks = document.getElementById('navlinks');

  if (menuButton && navigationLinks) {
    menuButton.addEventListener('click', () => {
      navigationLinks.classList.toggle('open');
    });

    navigationLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navigationLinks.classList.remove('open');
      });
    });
  }


  // ==========================================
  // 3. DEMO PUBLISHING FORM
  // ==========================================
  const demoForm = document.getElementById('demoForm');

  if (demoForm) {
    demoForm.addEventListener('submit', event => {
      event.preventDefault();

      const message = document.getElementById('formMessage');

      if (message) {
        message.textContent =
          'Preview only: your details were not uploaded or saved. ' +
          'Online publishing will activate after backend and moderation setup.';
      }
    });
  }


  // ==========================================
  // 4. SCROLL REVEAL ANIMATIONS
  // ==========================================
  const revealTargets = document.querySelectorAll(
    '.section, .zones article, .manifesto-inner, .founder'
  );

  revealTargets.forEach(element => {
    element.classList.add('reveal');
  });

  if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealTargets.forEach(element => {
      element.classList.add('visible');
    });
  }


  // ==========================================
  // 5. ACADEMY ASSEMBLY ANIMATION
  // ==========================================
  const buildPlayButton = document.getElementById('buildPlay');

  if (buildPlayButton) {
    buildPlayButton.addEventListener('click', () => {
      const buildParts = [...document.querySelectorAll('.build-part')];
      const buildStatus = document.getElementById('buildStatus');

      buildParts.forEach(part => {
        part.classList.remove('on');
      });

      let index = 0;
      buildPlayButton.disabled = true;

      function revealNextPart() {
        if (index < buildParts.length) {
          buildParts[index].classList.add('on');

          if (buildStatus) {
            buildStatus.textContent =
              'Step ' + (index + 1) + ' of ' + buildParts.length;
          }

          index++;
          setTimeout(revealNextPart, 650);
        } else {
          if (buildStatus) {
            buildStatus.textContent = 'Concept animation complete';
          }

          buildPlayButton.disabled = false;
        }
      }

      revealNextPart();
    });
  }


  // ==========================================
  // 6. ACADEMY LESSONS
  // ==========================================
  const lessonText = {
    electricity:
      'Electricity is the movement of electric charge. A simple circuit needs a complete path and a suitable power source.',

    arduino:
      'Arduino is an open-source electronics platform. A microcontroller board runs a sketch and interacts with connected components.',

    sensors:
      'Sensors detect things such as distance, light, temperature or movement and provide information to a project.',

    safety:
      'Learn component names and circuit concepts first. For real workshop activities, follow the equipment guidance and work with a knowledgeable adult.'
  };

  document.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => {
      const output = document.getElementById('lessonOutput');

      if (output) {
        output.textContent =
          lessonText[button.dataset.lesson] || 'Lesson not available yet.';
      }
    });
  });


  // ==========================================
  // 7. COMPONENT LIBRARY SEARCH
  // ==========================================
  const componentSearch = document.getElementById('componentSearch');

  if (componentSearch) {
    componentSearch.addEventListener('input', () => {
      const query = componentSearch.value.toLowerCase().trim();

      document.querySelectorAll('#componentGrid article').forEach(article => {
        const matches = article.innerText.toLowerCase().includes(query);

        // Inline display ensures filtering works even if CSS overrides
        // the browser's default hidden styling.
        article.style.display = matches ? '' : 'none';
      });
    });
  }


  // ==========================================
  // 8. HUB-BOT OFFLINE KNOWLEDGE BASE
  // ==========================================
  const botAnswers = [
    [/resistor|resistance/i,
      'A resistor limits current in a circuit. It is commonly used with an LED to help keep current within a suitable range.'],

    [/capacitor/i,
      'A capacitor stores and releases electrical energy. It is used for filtering, smoothing and timing.'],

    [/led|light emitting/i,
      'An LED is a light-emitting diode. It is used as an indicator, in displays and in lighting projects.'],

    [/arduino|uno/i,
      'Arduino is a beginner-friendly electronics platform. You write a sketch that tells its microcontroller how to respond to inputs and control outputs.'],

    [/esp32/i,
      'ESP32 is a microcontroller family with wireless features on many boards. It is popular for connected projects and sensors.'],

    [/sensor|ultrasonic/i,
      'A sensor detects a physical condition such as distance, light or temperature and gives a signal a controller can use.'],

    [/motor driver|l298|l293/i,
      'A motor driver is an interface between a controller and a motor. It helps the controller manage motor operation.'],

    [/solder/i,
      'Soldering joins electronic parts using a filler metal. Real workshop work needs suitable adult supervision.'],

    [/robot/i,
      'A robot combines a controller, inputs such as sensors, and outputs such as motors. Start by understanding each block and its job.']
  ];

  const botForm = document.getElementById('botForm');

  if (botForm) {
    botForm.addEventListener('submit', event => {
      event.preventDefault();

      const questionInput = document.getElementById('botQuestion');
      const chat = document.getElementById('botChat');

      if (!questionInput || !chat) return;

      const question = questionInput.value.trim();
      if (!question) return;

      const match = botAnswers.find(([regex]) => regex.test(question));

      const answer = match
        ? match[1]
        : 'I do not have a lesson for that exact question yet. Try asking about Arduino, ESP32, resistor, capacitor, LED, sensors, motor drivers or soldering concepts.';

      const paragraph = document.createElement('p');
      paragraph.className = 'bot-answer';

      const label = document.createElement('b');
      label.textContent = 'HUB-BOT: ';

      paragraph.append(label, document.createTextNode(answer));
      chat.append(paragraph);

      questionInput.value = '';
      paragraph.scrollIntoView({ block: 'nearest' });
    });
  }


  // ==========================================
  // 9. PROJECT LIBRARY COUNT
  // ==========================================
  const projectCount = projectCards.length;
  const projectCountElement = document.getElementById('projectCount');

  if (projectCountElement) {
    projectCountElement.textContent =
      String(projectCount).padStart(2, '0');
  }


  // ==========================================
  // 10. PERSONAL LEARNING TIMER
  // ==========================================
  const STORAGE_TIMER = 'phn-study-seconds';

  function getSavedSeconds() {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_TIMER)) || 0);
    } catch (error) {
      return 0;
    }
  }

  function saveSeconds(value) {
    try {
      localStorage.setItem(STORAGE_TIMER, String(value));
    } catch (error) {
      // Timer continues for this page session if storage is unavailable.
    }
  }

  let seconds = getSavedSeconds();
  let timerRunning = false;
  let timerHandle = null;
  let lastTick = 0;

  const timeElement = document.getElementById('studyTime');
  const timerState = document.getElementById('timerState');

  function drawTime() {
    if (!timeElement) return;

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60) % 60;
    const remainingSeconds = seconds % 60;

    timeElement.textContent =
      String(hours).padStart(2, '0') + ':' +
      String(minutes).padStart(2, '0') + ':' +
      String(remainingSeconds).padStart(2, '0');
  }

  drawTime();

  const startButton = document.getElementById('timerStart');
  const stopButton = document.getElementById('timerStop');
  const resetButton = document.getElementById('timerReset');

  if (startButton) {
    startButton.addEventListener('click', () => {
      if (timerRunning) return;

      timerRunning = true;
      lastTick = Date.now();

      if (timerState) {
        timerState.textContent =
          'Timer running — only while this page is open';
      }

      function tick() {
        if (!timerRunning) return;

        const now = Date.now();
        seconds += Math.floor((now - lastTick) / 1000);
        lastTick = now;

        saveSeconds(seconds);
        drawTime();

        timerHandle = setTimeout(tick, 1000);
      }

      tick();
    });
  }

  if (stopButton) {
    stopButton.addEventListener('click', () => {
      timerRunning = false;
      clearTimeout(timerHandle);
      saveSeconds(seconds);

      if (timerState) {
        timerState.textContent = 'Timer stopped';
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      timerRunning = false;
      clearTimeout(timerHandle);

      seconds = 0;
      saveSeconds(seconds);
      drawTime();

      if (timerState) {
        timerState.textContent = 'Timer reset';
      }
    });
  }


  // ==========================================
  // 11. PERSONAL PROJECT COUNTER
  // ==========================================
  const STORAGE_PROJECTS = 'phn-my-projects';

  function getSavedProjects() {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_PROJECTS)) || 0);
    } catch (error) {
      return 0;
    }
  }

  let myProjects = getSavedProjects();

  const myProjectCount = document.getElementById('myProjectCount');
  const addMyProjectButton = document.getElementById('addMyProject');

  if (myProjectCount) {
    myProjectCount.textContent = String(myProjects);
  }

  if (addMyProjectButton) {
    addMyProjectButton.addEventListener('click', () => {
      myProjects++;

      try {
        localStorage.setItem(STORAGE_PROJECTS, String(myProjects));
      } catch (error) {
        // Counter still updates for this page session.
      }

      if (myProjectCount) {
        myProjectCount.textContent = String(myProjects);
      }
    });
  }


  // ==========================================
  // 12. PROJECT DETAILS POPUP
  // ==========================================

  // Add popup styling from JavaScript so no separate CSS
  // paste is required for this feature.
  const detailsStyle = document.createElement('style');

  detailsStyle.textContent = `
    .project-details-btn {
      display: inline-block;
      margin-top: 12px;
      padding: 10px 16px;
      border: 1px solid currentColor;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }

    .project-details-btn:hover {
      opacity: 0.8;
    }

    .project-details-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      place-items: center;
      padding: 20px;
      background: rgba(0, 0, 0, 0.78);
    }

    .project-details-overlay.open {
      display: grid;
    }

    .project-details-panel {
      width: min(100%, 540px);
      max-height: 85vh;
      overflow-y: auto;
      padding: 26px;
      border-radius: 16px;
      background: #101b25;
      color: #ffffff;
      border: 1px solid #526575;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    }

    .project-details-panel h2 {
      margin: 12px 0 16px;
    }

    .project-details-panel h3 {
      margin: 20px 0 8px;
    }

    .project-details-panel p {
      line-height: 1.7;
      margin: 12px 0;
    }

    .project-details-panel a {
      display: inline-block;
      margin-top: 18px;
      color: #8de0bd;
      font-weight: 600;
    }

    .project-details-close {
      float: right;
      cursor: pointer;
      padding: 8px 12px;
      border: 1px solid #526575;
      border-radius: 7px;
      background: transparent;
      color: #ffffff;
    }
  `;

  document.head.append(detailsStyle);


  // Create popup
  const detailsOverlay = document.createElement('div');

  detailsOverlay.className = 'project-details-overlay';

  detailsOverlay.innerHTML = `
    <div class="project-details-panel"
         role="dialog"
         aria-modal="true"
         aria-labelledby="projectDetailTitle">

      <button class="project-details-close" type="button">
        ✕ Close
      </button>

      <h2 id="projectDetailTitle">Project Details</h2>

      <p id="projectDetailCategory"></p>

      <h3>About this project</h3>
      <p id="projectDetailDescription"></p>

      <h3>Project guide</h3>
      <p>
        Open the project PDF guide for its available build instructions
        and learning material.
      </p>

      <a id="projectDetailPDF" href="#" target="_blank" rel="noopener">
        Open Project PDF ↗
      </a>
    </div>
  `;

  document.body.append(detailsOverlay);

  const detailsTitle = detailsOverlay.querySelector('#projectDetailTitle');
  const detailsCategory = detailsOverlay.querySelector('#projectDetailCategory');
  const detailsDescription = detailsOverlay.querySelector('#projectDetailDescription');
  const detailsPDF = detailsOverlay.querySelector('#projectDetailPDF');
  const detailsClose = detailsOverlay.querySelector('.project-details-close');

  let previouslyFocusedElement = null;

  function closeProjectDetails() {
    detailsOverlay.classList.remove('open');

    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  }

  function openProjectDetails(card, button) {
    const title = card.querySelector('.project-info h3');
    const description = card.querySelector('.project-info p');
    const pdfLink = card.querySelector('a[download], a[href$=".pdf"]');

    detailsTitle.textContent = title
      ? title.textContent.trim()
      : 'Project Details';

    detailsDescription.textContent = description
      ? description.textContent.trim()
      : 'Project information is not available yet.';

    const category = card.dataset.category || 'Project';
    const meta = card.querySelector('.meta');

    detailsCategory.textContent = meta
      ? category + ' · ' + meta.textContent.trim()
      : category;

    if (pdfLink) {
      detailsPDF.href = pdfLink.getAttribute('href');
      detailsPDF.style.display = 'inline-block';
    } else {
      detailsPDF.removeAttribute('href');
      detailsPDF.style.display = 'none';
    }

    previouslyFocusedElement = button;
    detailsOverlay.classList.add('open');
    detailsClose.focus();
  }

  detailsClose.addEventListener('click', closeProjectDetails);

  detailsOverlay.addEventListener('click', event => {
    if (event.target === detailsOverlay) {
      closeProjectDetails();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && detailsOverlay.classList.contains('open')) {
      closeProjectDetails();
    }
  });


  // Add a View Details button to every project card
  projectCards.forEach(card => {
    const projectInfo = card.querySelector('.project-info');

    if (!projectInfo) return;

    // Prevent duplicate buttons if the script is initialized again.
    if (projectInfo.querySelector('.project-details-btn')) return;

    const detailsButton = document.createElement('button');

    detailsButton.type = 'button';
    detailsButton.className = 'project-details-btn';
    detailsButton.textContent = 'View Details →';

    detailsButton.addEventListener('click', () => {
      openProjectDetails(card, detailsButton);
    });

    const downloadLink = projectInfo.querySelector('a[download]');

    if (downloadLink) {
      downloadLink.before(detailsButton);
    } else {
      projectInfo.append(detailsButton);
    }
  });

})();
