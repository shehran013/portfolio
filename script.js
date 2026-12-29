document.addEventListener('DOMContentLoaded', () => {
  // 1. Work Category Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const workItems = document.querySelectorAll('[data-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      workItems.forEach((item) => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('is-hidden');
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });

  // 2. KINETIC Prototype Interactions
  const kineticTabs = document.querySelectorAll('.phone-tab[data-target]');
  const kineticViews = document.querySelectorAll('#kineticScreen .phone-view');

  kineticTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      kineticTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      kineticViews.forEach((view) => {
        view.classList.toggle('active', view.dataset.view === target);
      });
    });
  });

  document.querySelectorAll('.habit-check').forEach((btn) => {
    btn.addEventListener('click', () => {
      const checked = btn.classList.toggle('checked');
      btn.textContent = checked ? '✓' : '';
    });
  });

  const timerBtn = document.getElementById('kineticTimerBtn');
  const timerDisplay = document.getElementById('kineticTimer');
  let timerRunning = false;
  let timerInterval = null;
  let secondsLeft = 25 * 60;

  if (timerBtn && timerDisplay) {
    timerBtn.addEventListener('click', () => {
      timerRunning = !timerRunning;
      timerBtn.textContent = timerRunning ? 'Pause Session' : 'Resume Session';

      if (timerRunning) {
        timerInterval = setInterval(() => {
          if (secondsLeft > 0) {
            secondsLeft -= 1;
            const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
            const secs = String(secondsLeft % 60).padStart(2, '0');
            timerDisplay.textContent = `${mins}:${secs}`;
          }
        }, 1000);
      } else {
        clearInterval(timerInterval);
      }
    });
  }

  // 3. ATELIER Prototype Interactions
  const catPills = document.querySelectorAll('.cat-pill');
  const atelierItems = document.querySelectorAll('.atelier-item');
  const bagCountEl = document.getElementById('atelierBagCount');
  let bagCount = 1;

  catPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.cat;
      catPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      atelierItems.forEach((item) => {
        item.style.display = cat === 'all' || item.dataset.cat === cat ? 'flex' : 'none';
      });
    });
  });

  document.querySelectorAll('.add-bag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      bagCount += 1;
      if (bagCountEl) bagCountEl.textContent = String(bagCount);
    });
  });

  // 4. Accessible Modals (Project Details, Resume, Showreel)
  const projectData = {
    p03: {
      eyebrow: '03 · GRAPHIC DESIGN · VISUAL',
      title: 'Brand Visual & Layout Design',
      imageSrc: './design/1.png',
      body: 'Custom graphic composition crafted with clean visual hierarchy and balanced typography.',
      tags: ['Adobe Illustrator', 'Visual Design']
    },
    p04: {
      eyebrow: '04 · GRAPHIC DESIGN · VISUAL',
      title: 'Shield & Brand Graphic Design',
      imageSrc: './design/2.png',
      body: 'Precision graphic layout crafted for print and digital brand presentation.',
      tags: ['Print Design', 'Illustrator']
    },
    p05: {
      eyebrow: '05 · GRAPHIC DESIGN · STANDEE',
      title: 'Event Standee Design (3ft × 6ft)',
      imageSrc: './design/standee%20design.png',
      body: 'Large-format 3×6ft standee layout on a clean white background for high-visibility display.',
      tags: ['Large Format', 'Print Ready']
    },
    p06: {
      eyebrow: '06 · VIDEO EDITING · 9:16 SHORT',
      title: 'High-Retention Vertical Short #01',
      youtubeId: 'tUHfRfqobS0',
      body: 'Fast-paced 9:16 vertical edit engineered for 3-second hook retention, dynamic captions, and crisp pacing.',
      tags: ['Premiere Pro', '9:16 Reel', 'Retention']
    },
    p07: {
      eyebrow: '07 · VIDEO EDITING · 9:16 SHORT',
      title: 'High-Retention Vertical Short #02',
      youtubeId: 'oC-DVnpmla4',
      body: 'Punch-in zooms, kinetic typography, and sound design crafted to maximize short-form watch time.',
      tags: ['Premiere Pro', 'Sound Design', '9:16 Reel']
    },
    p08: {
      eyebrow: '08 · VIDEO EDITING · 16:9 YOUTUBE',
      title: 'YouTube Feature Edit #03',
      youtubeId: 'iuDZZywfTWM',
      body: 'Long-form 16:9 storytelling with clean audio mastering, structured pacing, and custom visual callouts.',
      tags: ['Premiere Pro', 'Storytelling', 'Audio Mastering']
    },
    p09: {
      eyebrow: '09 · VIDEO EDITING · 16:9 YOUTUBE',
      title: 'YouTube Feature Edit #04',
      youtubeId: '8E5sousFDjc',
      body: 'Dynamic B-roll synchronization, color grading, and seamless transitions for high viewer retention.',
      tags: ['Color Grading', 'B-Roll Sync', 'Premiere Pro']
    },
    p10: {
      eyebrow: '10 · VIDEO EDITING · 16:9 YOUTUBE',
      title: 'YouTube Feature Edit #05',
      youtubeId: 'qP1cCkSIgpY',
      body: 'Polished 16:9 production edit combining motion graphics, crisp audio leveling, and narrative flow.',
      tags: ['Motion Graphics', 'Premiere Pro', '16:9 YouTube']
    },
    p11: {
      eyebrow: '11 · MARKETING · META ADS FUNNEL',
      title: 'B2B Lead Generation — 3-Tier Ad Funnel',
      body: 'Structured TOF/MOF/BOF paid social creative system achieving an 86% 3-second hook hold rate and 3.9% outbound CTR.',
      tags: ['Meta Ads Manager', 'A/B Testing', 'Funnel Strategy']
    },
    p12: {
      eyebrow: '12 · STRATEGY · CONTENT ROADMAP',
      title: 'Multi-Platform Content & Scripting Blueprint',
      body: 'End-to-end monthly content calendar, 3-act video scripting framework, and retention analytics.',
      tags: ['Scriptwriting', 'Content Strategy', 'Work Plan']
    },
    p13: {
      eyebrow: '06 · GRAPHIC DESIGN · STANDEE',
      title: 'Event Standee Design (3ft × 6ft Blue)',
      imageSrc: './design/Standee_3x6%20FT%20BLUE%20BACK%20GROUND1.jpg',
      body: 'Large-format 3×6ft standee layout on a deep blue background for event and booth branding.',
      tags: ['Large Format', 'Print Ready']
    },
    p14: {
      eyebrow: '11 · VIDEO EDITING · 16:9 YOUTUBE',
      title: 'YouTube Feature Edit #06',
      youtubeId: 'E6mXQRxgBjs',
      body: 'Clean 16:9 narrative edit with crisp audio leveling, engaging B-roll pacing, and visual polish.',
      tags: ['Premiere Pro', '16:9 YouTube']
    },
    p15: {
      eyebrow: '12 · VIDEO EDITING · 9:16 SHORT',
      title: 'High-Retention Vertical Short #03',
      youtubeId: 'rQ5_ohFHXY8',
      body: 'Snappy 9:16 vertical reel edit with kinetic captions, crisp pacing, and strong hook retention.',
      tags: ['Premiere Pro', '9:16 Reel']
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalMedia = document.getElementById('modalMedia');
  const modalBody = document.getElementById('modalBody');
  const modalTags = document.getElementById('modalTags');

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach((m) => {
      m.hidden = true;
    });
    if (modalMedia) modalMedia.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-project]').forEach((card) => {
    const openProject = () => {
      const data = projectData[card.dataset.project];
      if (!data || !projectModal) return;
      modalEyebrow.textContent = data.eyebrow;
      modalTitle.textContent = data.title;
      if (data.youtubeId) {
        modalMedia.innerHTML = `<div class="modal-video-wrap"><iframe src="https://www.youtube.com/embed/${data.youtubeId}?autoplay=1&rel=0" title="${data.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      } else if (data.imageSrc) {
        modalMedia.innerHTML = `<div class="modal-image-wrap"><img src="${data.imageSrc}" alt="${data.title}" /></div>`;
      } else if (data.pdfSrc) {
        modalMedia.innerHTML = `<div class="modal-pdf-wrap"><iframe src="${data.pdfSrc}" title="${data.title}"></iframe><a href="${data.pdfSrc}" target="_blank" rel="noopener noreferrer" class="btn-outline">Open Full PDF</a></div>`;
      } else {
        modalMedia.innerHTML = '';
      }
      modalBody.textContent = data.body;
      modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');
      openModal(projectModal);
    };

    card.addEventListener('click', openProject);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject();
      }
    });
  });

  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = document.getElementById(trigger.dataset.modalOpen);
      openModal(target);
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
});
