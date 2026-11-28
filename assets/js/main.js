/**
* Template Name: KnightOne - v4.7.0
* Template URL: https://bootstrapmade.com/knight-simple-one-page-bootstrap-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  /*
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  } */

  /**
   * Initiate glightbox 
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });

      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Impact section: table, totals and charts.
   * Data lives in assets/data/impact.json — add entries with scripts/add_impact.py
   */
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function parseISO(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return { y, m, d };
  }

  function formatLong(iso) {
    const { y, m, d } = parseISO(iso);
    return `${MONTHS[m - 1]} ${d}, ${y}`;
  }

  function formatShort(iso) {
    const { y, m, d } = parseISO(iso);
    return `${MONTHS[m - 1]} ${d} '${String(y).slice(2)}`;
  }

  function buildImpactTable(entries) {
    const tableBody = select('.impact tbody');
    if (!tableBody) return;

    const firstToiletryDate = entries.find(e => e.toiletryBags != null)?.date;

    // Newest first so the latest numbers are visible without scrolling
    tableBody.innerHTML = [...entries].reverse().map(e => {
      let toiletry = '—';
      if (e.toiletryBags != null) {
        toiletry = `<strong>${e.toiletryBags}</strong>`;
        if (e.date === firstToiletryDate) toiletry += ' <small class="text-muted">(tracking started)</small>';
      }
      return `<tr><td>${formatLong(e.date)}</td><td><strong>${e.meals ?? '—'}</strong></td><td>${toiletry}</td></tr>`;
    }).join('');
  }

  function calculateImpactStats(entries, historicalServes) {
    const sum = key => entries.reduce((total, e) => total + (e[key] || 0), 0);
    const totalServes = entries.filter(e => e.meals != null).length;

    animateNumber('total-meals', sum('meals'));
    animateNumber('total-serves', totalServes);
    animateNumber('total-historical-serves', historicalServes + totalServes);
    animateNumber('total-toiletry-bags', sum('toiletryBags'));
  }

  function animateNumber(elementId, targetNumber) {
    const element = select(`#${elementId}`);
    if (!element) return;

    const duration = 1500;
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      element.textContent = Math.floor(targetNumber * easeOutQuart).toLocaleString();
      if (progress < 1) requestAnimationFrame(updateNumber);
    }

    requestAnimationFrame(updateNumber);
  }

  function renderLineChart(canvas, points, label, color) {
    if (!canvas || typeof Chart === 'undefined') return;

    const isSmall = window.matchMedia('(max-width: 576px)').matches;
    const dense = points.length > 30;

    new Chart(canvas, {
      type: 'line',
      data: {
        labels: points.map(p => formatShort(p.date)),
        datasets: [{
          label,
          data: points.map(p => p.value),
          borderColor: color,
          backgroundColor: color + '1a',
          borderWidth: isSmall ? 2 : 3,
          fill: true,
          tension: 0.3,
          pointBackgroundColor: color,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1,
          // Hide dots when there are lots of weeks; they still appear on hover/tap
          pointRadius: dense || isSmall ? 0 : 4,
          pointHoverRadius: 6,
          pointHitRadius: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { title: items => formatLong(points[items[0].dataIndex].date) }
          }
        },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(0, 0, 0, 0.08)' }, ticks: { font: { size: 11 } } },
          x: {
            grid: { display: false },
            ticks: {
              font: { size: isSmall ? 10 : 11 },
              maxRotation: 0,
              autoSkip: true,
              maxTicksLimit: isSmall ? 4 : 8
            }
          }
        }
      }
    });
  }

  function buildImpactCharts(entries) {
    const series = key => entries.filter(e => e[key] != null).map(e => ({ date: e.date, value: e[key] }));
    renderLineChart(select('#mealsChart'), series('meals'), 'Meals Shared', '#009961');
    renderLineChart(select('#toiletryChart'), series('toiletryBags'), 'Toiletry Bags', '#3b82f6');
  }

  async function initImpact() {
    if (!select('.impact')) return;
    try {
      const res = await fetch('assets/data/impact.json', { cache: 'no-cache' });
      const data = await res.json();
      const entries = [...data.entries].sort((a, b) => a.date.localeCompare(b.date));
      buildImpactTable(entries);
      calculateImpactStats(entries, data.historicalServes || 0);
      buildImpactCharts(entries);
    } catch (err) {
      console.error('Could not load impact data', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImpact);
  } else {
    initImpact();
  }

})()
