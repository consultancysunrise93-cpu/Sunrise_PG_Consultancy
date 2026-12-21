/* ==========================================================================
   SUNRISE MEDICAL CONSULTANCY — Multi-Page Controls & WhatsApp Routing
   Supports Home, NEET PG (MD/MS), MBBS, and MDS Pages
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const PHONES = {
    line1: { raw: '918088119784', display: '+91 80881 19784' },
    line2: { raw: '919740937958', display: '+91 97409 37958' }
  };

  const programType = document.body.dataset.program || 'pg';

  /* 1. Sticky Navbar & Mobile Menu */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      const expanded = navbar.classList.toggle('is-menu-open');
      hamburger.setAttribute('aria-expanded', String(expanded));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navbar.classList.remove('is-menu-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Specialty / Branch Category Filter */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const branchCards = document.querySelectorAll('.branch-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      branchCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* 3. Interactive Budget & Fee Reduction Planner */
  const plannerState = {
    track:
      document.querySelector('[data-planner-group="track"] .pill-opt.is-selected')?.dataset.value ||
      'Clinical PG (MD / MS)',
    budget:
      document.querySelector('[data-planner-group="budget"] .pill-opt.is-selected')?.dataset.value ||
      '₹15L – ₹30L / Year'
  };

  const trackRecommendations = {
    // NEET PG (MD / MS)
    'Clinical PG (MD / MS)|Under ₹15L / Year':
      'Focus on Karnataka KEA low-fee private seats, minority quota colleges, and late-round Deemed/State mop-up openings—actively lowering your overall management fee by 20–30%.',
    'Clinical PG (MD / MS)|₹15L – ₹30L / Year':
      'Ideal zone for MS General Surgery, MS Orthopaedics, MS ENT, MS Ophthalmology, MD Anaesthesia, MD Psychiatry & MD Paediatrics in Karnataka and top pan-India colleges with negotiated concessions.',
    'Clinical PG (MD / MS)|₹30L – ₹50L / Year':
      'High-conversion pathway for MD General Medicine, MS OBG & Respiratory Medicine across premier Karnataka & Deemed institutions—zero hidden charges and maximum fee optimization.',
    'Clinical PG (MD / MS)|₹50L+ Priority Tier':
      'Direct priority shortlisting for MD Radio-Diagnosis & MD Dermatology in top Deemed & Karnataka colleges, utilizing NRI-to-management conversion rounds for the lowest possible final package.',
    'Non-Clinical / Para-Clinical PG|Under ₹15L / Year':
      'Extensive NMC-recognized MD Pathology, Microbiology, Pharmacology, Community Medicine & Pre-Clinical seats across Karnataka & India—many with deep tuition waivers and monthly PG stipends.',
    'Non-Clinical / Para-Clinical PG|₹15L – ₹30L / Year':
      'Priority placement in reputed metropolitan teaching hospitals for Pathology & Para-Clinical branches with negotiated concessions and strong clinical-lab exposure.',
    'Non-Clinical / Para-Clinical PG|₹30L – ₹50L / Year':
      'Custom institutional seat locking across Tier-1 Deemed universities with maximum concession structuring for high-demand Pathology departments.',
    'Non-Clinical / Para-Clinical PG|₹50L+ Priority Tier':
      'Bespoke pan-India priority counselling across premier medical universities with transparent fee locking and full documentation support.',

    // MBBS (NEET UG)
    'Karnataka Private / KEA MBBS|Under ₹12L / Year':
      'Target Karnataka KEA Open Private Quota (OPN) & Minority seats in top NMC-approved colleges across Bengaluru, Mysuru, Mangaluru & Hubballi—we handle complete KEA choice filling.',
    'Karnataka Private / KEA MBBS|₹12L – ₹20L / Year':
      'Optimal budget for reputed Karnataka private & pan-India open-state MBBS colleges (UP, Rajasthan, Haryana, TN) with transparent total 4.5-year tuition planning.',
    'Karnataka Private / KEA MBBS|₹20L – ₹30L / Year':
      'Strong placement access to established Deemed Universities & premium Karnataka Q-quota seats with end-to-end counselling and zero surprise hostel/misc charges.',
    'Karnataka Private / KEA MBBS|NRI / Priority Conversion':
      'Strategic tracking of Karnataka Q/NRI & MCC Deemed NRI-to-Management conversions in mop-up/stray rounds to bring down overall MBBS fees significantly.',
    'All-India Deemed & Open State MBBS|Under ₹12L / Year':
      'Explore lowest-fee open-state private medical colleges across UP, Bihar, Kerala, Chhattisgarh & select southern states with complete NMC & hospital-flow verification.',
    'All-India Deemed & Open State MBBS|₹12L – ₹20L / Year':
      'Wide selection of MCC Deemed & open-state private MBBS seats nationwide with negotiated fee schedules and clear 4.5-year total cost comparisons.',
    'All-India Deemed & Open State MBBS|₹20L – ₹30L / Year':
      'Direct counselling into top-ranked Deemed medical universities across Karnataka, Maharashtra, Tamil Nadu & Puducherry with strong PG preparation ecosystems.',
    'All-India Deemed & Open State MBBS|NRI / Priority Conversion':
      'Complete documentation & stray-round conversion support across MCC Deemed and State NRI seats—protecting families from inflated middlemen quotes.',

    // MDS (NEET MDS)
    'Clinical MDS (Endo / Ortho / OS / Prostho)|Under ₹6L / Year':
      'Target lowest-fee DCI-recognized Karnataka & pan-India private dental colleges in Endodontics, Orthodontics, Oral Surgery & Prosthodontics via strategic mop-up & state counselling.',
    'Clinical MDS (Endo / Ortho / OS / Prostho)|₹6L – ₹10L / Year':
      'Best-value zone for top-ranked Bengaluru, Mysuru, Mangaluru & Deemed dental colleges with heavy clinical patient flow and negotiated management fee concessions.',
    'Clinical MDS (Endo / Ortho / OS / Prostho)|₹10L – ₹15L / Year':
      'Priority access to premier clinical MDS departments (Conservative Dentistry & Endodontics, Orthodontics, Oral & Maxillofacial Surgery) with full fee transparency.',
    'Clinical MDS (Endo / Ortho / OS / Prostho)|₹15L+ Premier Deemed':
      'Fast-track placement into India’s top Deemed Dental Universities with international implant/microscope training and structured total-package optimization.',
    'Non-Clinical / Para-Clinical MDS|Under ₹6L / Year':
      'Lowest possible overall fees—often with major institutional fee waivers—for MDS Oral Medicine & Radiology, Oral Pathology, and Public Health Dentistry across Karnataka & India.',
    'Non-Clinical / Para-Clinical MDS|₹6L – ₹10L / Year':
      'Guaranteed placement in reputed teaching dental hospitals with reduced tuition packages, academic mentorship, and smooth state/MCC allotment.',
    'Non-Clinical / Para-Clinical MDS|₹10L – ₹15L / Year':
      'Premier university dental departments with research grants, hospital attachments, and zero hidden charges.',
    'Non-Clinical / Para-Clinical MDS|₹15L+ Premier Deemed':
      'Bespoke Deemed University MDS counselling with end-to-end documentation and transparent college reporting.'
  };

  const plannerOutputText = document.getElementById('plannerOutputText');
  const plannerWa1 = document.getElementById('plannerWaLine1');
  const plannerWa2 = document.getElementById('plannerWaLine2');

  const updatePlanner = () => {
    const key = `${plannerState.track}|${plannerState.budget}`;
    const advice =
      trackRecommendations[key] ||
      'Custom seat mapping across Karnataka & pan-India NMC/DCI-approved colleges with full counselling support to secure the lowest possible management fee.';

    if (plannerOutputText) {
      plannerOutputText.textContent = advice;
    }

    const programLabel =
      programType === 'mbbs' ? 'MBBS' : programType === 'mds' ? 'MDS (Dental PG)' : 'NEET PG (MD/MS)';

    const msg = encodeURIComponent(
      `Hello Sunrise Medical Consultancy! I am looking for a ${programLabel} seat (${plannerState.track}) in Karnataka or anywhere in India within ${plannerState.budget} at the lowest possible overall fee. Please guide me through the counselling process.`
    );

    if (plannerWa1) plannerWa1.href = `https://wa.me/${PHONES.line1.raw}?text=${msg}`;
    if (plannerWa2) plannerWa2.href = `https://wa.me/${PHONES.line2.raw}?text=${msg}`;
  };

  document.querySelectorAll('[data-planner-group]').forEach((group) => {
    const groupName = group.dataset.plannerGroup;
    const pills = group.querySelectorAll('.pill-opt');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');
        plannerState[groupName] = pill.dataset.value;
        updatePlanner();
      });
    });
  });

  if (plannerOutputText) {
    updatePlanner();
  }

  /* 4. Direct WhatsApp Counselling Form Builder */
  const counsellingForm = document.getElementById('counsellingForm');
  const sendLine2Btn = document.getElementById('sendLine2Btn');

  const buildWhatsAppUrl = (phoneRaw) => {
    const name = document.getElementById('docName')?.value.trim() || 'Applicant';
    const neetScore = document.getElementById('neetScore')?.value.trim() || 'Not shared yet';
    const track = document.getElementById('seatTrack')?.value || 'Management Seat Enquiry';
    const branch = document.getElementById('preferredBranch')?.value.trim() || 'Open to lowest-fee options';
    const budget = document.getElementById('targetBudget')?.value || 'Lowest Possible Fee';
    const notes = document.getElementById('docNotes')?.value.trim();

    const heading =
      programType === 'mbbs'
        ? 'MBBS Management Seat & Lowest-Fee Counselling'
        : programType === 'mds'
          ? 'MDS Dental PG Seat & Fee Reduction Counselling'
          : 'NEET PG (MD/MS) Management Seat & Fee Reduction';

    let message =
      `Hello Sunrise Medical Consultancy,%0A` +
      `I would like guidance for *${encodeURIComponent(heading)}* (Karnataka / All-India).%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*NEET Rank / Score:* ${encodeURIComponent(neetScore)}%0A` +
      `*Seat Category:* ${encodeURIComponent(track)}%0A` +
      `*Preference / Location:* ${encodeURIComponent(branch)}%0A` +
      `*Target Budget:* ${encodeURIComponent(budget)}`;

    if (notes) {
      message += `%0A*Notes:* ${encodeURIComponent(notes)}`;
    }

    return `https://wa.me/${phoneRaw}?text=${message}`;
  };

  if (counsellingForm) {
    counsellingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(buildWhatsAppUrl(PHONES.line1.raw), '_blank', 'noopener,noreferrer');
    });
  }

  if (sendLine2Btn) {
    sendLine2Btn.addEventListener('click', () => {
      window.open(buildWhatsAppUrl(PHONES.line2.raw), '_blank', 'noopener,noreferrer');
    });
  }

  /* 5. FAQ Accordion */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherPanel = other.querySelector('.faq-panel');
        const otherTrigger = other.querySelector('.faq-trigger');
        if (otherPanel) otherPanel.style.maxHeight = null;
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  /* 6. Floating Dual-Line WhatsApp & Call Dock */
  const dockTrigger = document.getElementById('dockTrigger');
  const dockMenu = document.getElementById('dockMenu');

  if (dockTrigger && dockMenu) {
    dockTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dockMenu.classList.toggle('is-open');
      dockTrigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!dockMenu.contains(e.target) && !dockTrigger.contains(e.target)) {
        dockMenu.classList.remove('is-open');
        dockTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 7. Scroll Reveal Animations */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
