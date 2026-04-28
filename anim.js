// ═══════════════════════════════════════════════
//  ADETAYO FELIX — anim.js
//  Handles: loader, scroll reveals, skill bars,
//           stat counters, card tilt, ripple
// ═══════════════════════════════════════════════
 
document.addEventListener('DOMContentLoaded', function () {
 
 
  // ── 1. PAGE LOADER ──────────────────────────────
  var loader = document.getElementById('loader');
 
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('gone');
    loader.classList.add('loader-out');
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    loader.style.pointerEvents = 'none';
    loader.style.display = 'none';
  }
 
  // Hide immediately if page is already loaded
  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }
 
  // Hard fallback — kill loader after 1 second no matter what
  setTimeout(hideLoader, 1000);
 
 
  // ── 2. SCROLL REVEAL (.scroll-in) ───────────────
  var scrollEls = document.querySelectorAll('.scroll-in');
 
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          entry.target.classList.add('in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
 
    scrollEls.forEach(function (el) {
      revealObs.observe(el);
    });
 
  } else {
    // Fallback for older browsers
    scrollEls.forEach(function (el) {
      el.classList.add('in-view');
    });
  }
 
 
  // ── 3. SKILL BAR ANIMATION ──────────────────────
  // Covers: .sk-fill (index) and .ask-fill (about)
  var allFills = document.querySelectorAll('.sk-fill, .ask-fill');
 
  if ('IntersectionObserver' in window) {
    var barObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bar = entry.target;
          var targetW = bar.getAttribute('data-w') || '0';
          setTimeout(function () {
            bar.style.width = targetW + '%';
          }, 120);
          barObs.unobserve(bar);
        }
      });
    }, { threshold: 0.25 });
 
    allFills.forEach(function (bar) {
      barObs.observe(bar);
    });
 
  } else {
    allFills.forEach(function (bar) {
      bar.style.width = (bar.getAttribute('data-w') || '0') + '%';
    });
  }
 
 
  // ── 4. STAT COUNTER ANIMATION ───────────────────
  var counters = document.querySelectorAll('.num-val');
 
  if ('IntersectionObserver' in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
 
    counters.forEach(function (el) {
      countObs.observe(el);
    });
 
  } else {
    counters.forEach(function (el) { animateCounter(el); });
  }
 
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count') || el.getAttribute('data-target') || '0', 10);
    var isDecimal = el.getAttribute('data-dec') === 'true';
    var duration = 1500;
    var frameRate = 16;
    var totalFrames = duration / frameRate;
    var current = 0;
    var increment = target / totalFrames;
 
    var timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      if (isDecimal) {
        el.textContent = (current / 10).toFixed(1);
      } else {
        el.textContent = Math.floor(current);
      }
    }, frameRate);
  }
 
 
  // ── 5. CARD TILT EFFECT ─────────────────────────
  var tiltCards = document.querySelectorAll('.area-card, .snip-card, .focus-card, .ac-box');
 
  tiltCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      var rotX = (y / rect.height) * 7;
      var rotY = -(x / rect.width) * 7;
      card.style.transform =
        'perspective(700px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-4px)';
    });
 
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease';
    });
 
    card.addEventListener('mouseenter', function () {
      card.style.transition = 'transform 0.1s ease';
    });
  });
 
 
  // ── 6. PROJECT CARD LIFT ON HOVER ───────────────
  var projCards = document.querySelectorAll('.proj-card, .proj-tile');
 
  projCards.forEach(function (card, i) {
    card.style.transitionDelay = (i * 0.08) + 's';
  });
 
 
  // ── 7. RIPPLE EFFECT ON BUTTONS ─────────────────
  var rippleBtns = document.querySelectorAll(
    '.btn-forest, .btn-sienna-lg, .btn-cream-lg, .btn-outline-h, .form-send-btn, .submit-btn'
  );
 
  // Inject ripple keyframe once
  if (!document.getElementById('ripple-kf')) {
    var style = document.createElement('style');
    style.id = 'ripple-kf';
    style.textContent = [
      '@keyframes rippleOut {',
      '  to { transform: scale(5); opacity: 0; }',
      '}'
    ].join('');
    document.head.appendChild(style);
  }
 
  rippleBtns.forEach(function (btn) {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
 
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      ripple.style.cssText = [
        'position:absolute',
        'width:60px',
        'height:60px',
        'border-radius:50%',
        'background:rgba(255,255,255,0.28)',
        'left:' + (e.clientX - rect.left - 30) + 'px',
        'top:' + (e.clientY - rect.top - 30) + 'px',
        'transform:scale(0)',
        'animation:rippleOut 0.55s ease-out forwards',
        'pointer-events:none'
      ].join(';');
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 560);
    });
  });
 
 
  // ── 8. SMOOTH SCROLL FOR ANCHOR LINKS ───────────
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
 
 
  // ── 9. CONTACT FORM SUCCESS STATE ───────────────
  var sendBtn = document.querySelector('.form-send-btn, .submit-btn');
  var formBody = document.getElementById('formBody');
  var successBox = document.getElementById('successBox');
 
  if (sendBtn && formBody && successBox) {
    sendBtn.addEventListener('click', function () {
      formBody.style.display = 'none';
      successBox.style.display = 'flex';
    });
  }
 
  var resetBtn = document.getElementById('resetBtn');
  if (resetBtn && formBody && successBox) {
    resetBtn.addEventListener('click', function () {
      formBody.style.display = 'block';
      successBox.style.display = 'none';
    });
  }
 
 
  // ── 10. SCROLL CUE FADE ON SCROLL ───────────────
  var scrollCue = document.querySelector('.scroll-cue, .down-arrow');
  if (scrollCue) {
    window.addEventListener('scroll', function () {
      var opacity = Math.max(0, 1 - window.scrollY / 160);
      scrollCue.style.opacity = opacity;
    });
  }
 
 
});