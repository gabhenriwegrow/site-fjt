document.addEventListener('DOMContentLoaded', function () {

  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('header--scrolled', window.scrollY > 50);
  });

  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mainNav.classList.toggle('active');
  });

  // Close nav on link click
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      mainNav.classList.remove('active');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        var offset = header.offsetHeight;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // Intersection Observer for scroll animations
  var animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animatedElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Add animation classes to sections
  var sections = [
    { selector: '.sobre__text', cls: 'fade-in-left' },
    { selector: '.sobre__image', cls: 'fade-in-right' },
    { selector: '.programacao__badge', cls: 'fade-in' },
    { selector: '.programacao__day-card', cls: 'fade-in' },
    { selector: '.marcas__descubra-text', cls: 'fade-in-left' },
    { selector: '.marcas__sponsors', cls: 'fade-in' },
    { selector: '.shows__content', cls: 'fade-in-right' },
    { selector: '.shows__day', cls: 'fade-in' },
    { selector: '.cadastro__content', cls: 'fade-in' },
    { selector: '.video__placeholder', cls: 'fade-in' },
    { selector: '.footer__sponsors', cls: 'fade-in' },
  ];

  var animObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  sections.forEach(function (item) {
    document.querySelectorAll(item.selector).forEach(function (el, i) {
      el.classList.add(item.cls);
      el.style.transitionDelay = (i * 0.15) + 's';
      animObserver.observe(el);
    });
  });

});
