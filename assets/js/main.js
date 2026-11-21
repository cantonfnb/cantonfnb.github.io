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

  const impactData = [
    { date: "May 17th, 2025", mealsShared: 91 },
    { date: "May 24th, 2025", mealsShared: 85},
    { date: "June 21st, 2025", mealsShared: 100 },
    { date: "June 28th, 2025", mealsShared: 125 },
    { date: "July 5th, 2025", mealsShared: 101 },
    { date: "July 12th, 2025", mealsShared: 110 },
    { date: "July 19th, 2025", mealsShared: 126 },
    { date: "July 26th 2025", mealsShared: 90 },
    { date: "August 23rd, 2025", mealsShared: 107 },
    { date: "August 30th, 2025", mealsShared: 125 },
    { date: "September 6th, 2025", mealsShared: 135 },
    { date: "September 13th, 2025", mealsShared: 148 },
    { date: "September 20th, 2025", mealsShared: 162 },

    { date: "September 27th, 2025", mealsShared: 85 },
    { date: "October 4th, 2025", mealsShared: 170 },
    { date: "October 11th, 2025", mealsShared: 131 },
    { date: "October 18th, 2025", mealsShared: 137 },
    { date: "October 25th, 2025", mealsShared: 182 },
    { date: "November 1st, 2025", mealsShared: 168},
    { date: "November 8th, 2025", mealsShared: 211},
    { date: "November 15th, 2025", mealsShared: 185},
    { date: "November 22nd, 2025", mealsShared: 174},
    { date: "November 29th, 2025", mealsShared: 138},
    { date: "December 6th, 2025", mealsShared: 110},
    { date: "December 13th, 2025", mealsShared: 95},
    { date: "December 20th, 2025", mealsShared: 101},
    { date: "December 27th, 2025", mealsShared: 114},
    { date: "January 3rd, 2026", mealsShared: 112},
    { date: "January 10th, 2026", mealsShared: 127},
    { date: "January 17th, 2026", mealsShared: 115},
    { date: "January 24th, 2026", mealsShared: 123},
    { date: "January 31st, 2026", mealsShared: 92},
    { date: "February 7th, 2026", mealsShared: 105},
    { date: "February 14th, 2026", mealsShared: 104},
    { date: "February 21st, 2026", mealsShared: 152},
    { date: "February 28th, 2026", mealsShared: 96},
    { date: "March 7th, 2026", mealsShared: 95},
    { date: "March 14th, 2026", mealsShared: 95},
    { date: "March 21st 2026", mealsShared: 162},
    { date: "March 28th 2026", mealsShared: 160},
    { date: "April 4th 2026", mealsShared: 140},
    { date: "April 11th, 2026", mealsShared: 153},
    { date: "April 18th, 2026", mealsShared: 132},
    { date: "April 25th, 2026", mealsShared: 132},
    { date: "May 2nd, 2026", mealsShared: 126},
    { date: "May 9th, 2026", mealsShared: 142},
    { date: "May 16th, 2026", mealsShared: 138},
    { date: "May 23rd, 2026", mealsShared: 165},
    { date: "May 30th, 2026", mealsShared: 164},
    { date: "Jun 6th, 2026", mealsShared: 175},
    { date: "Jun 13th, 2026", mealsShared: 130},
    { date: "Jun 20th, 2026", mealsShared: 168},
    { date: "Jun 27th, 2026", mealsShared: 150},
    { date: "Jul 4th, 2026", mealsShared: 106},
    { date: "Jul 11th, 2026", mealsShared: 128},
    { date: "Jul 18th, 2026", mealsShared: 170},
    { date: "Jul 25th, 2026", mealsShared: 176},
    { date: "Aug 1st, 2026", mealsShared: 166},
    { date: "Aug 8th, 2026", mealsShared: 186},
    { date: "Aug 15th, 2026", mealsShared: 216},
    { date: "Aug 22th, 2026", mealsShared: 105},
    { date: "Aug 29th, 2026", mealsShared: 155},
    { date: "Sep 5th, 2026", mealsShared: 131},
    { date: "Sep 12th, 2026", mealsShared: 142},
    { date: "Sep 19th, 2026", mealsShared: 152},
    { date: "Sep 26th, 2026", mealsShared: 169},
    { date: "Oct 3rd, 2026", mealsShared: 190},
    { date: "Oct 10th, 2026", mealsShared: 150},
    { date: "Oct 17th, 2026", mealsShared: 121},
    { date: "Oct 24th, 2026", mealsShared: 190},
    { date: "Oct 31st, 2026", mealsShared: 105},
    { date: "Nov 7th, 2026", mealsShared: 133},
    { date: "Nov 14th, 2026", mealsShared: 116},
    { date: "Nov 21th, 2026", mealsShared: 125},
  ];

  // Toiletry bag tracking started April 11th, 2026
  const toiletryData = [
    { date: "April 11th, 2026", toiletryBags: 55 },
    { date: "April 18th, 2026", toiletryBags: 44 },
    { date: "April 25th, 2026", toiletryBags: 44 },
    { date: "May 2nd, 2026", toiletryBags: 37 },
    { date: "May 9th, 2026", toiletryBags: 53 },
    { date: "May 16th, 2026", toiletryBags: 50},
    { date: "May 23rd, 2026", toiletryBags: 46},
    { date: "May 30th, 2026", toiletryBags: 59},
    { date: "Jun 6th, 2026", toiletryBags: 45},
    { date: "Jun 13th, 2026", toiletryBags: 55},
    { date: "Jun 20th, 2026", toiletryBags: 60},
    { date: "Jun 27th, 2026", toiletryBags: 45},
    { date: "Jul 4th, 2026", toiletryBags: 30},
    { date: "Jul 11th, 2026", toiletryBags: 35},
    { date: "Jul 18th, 2026", toiletryBags: 60},
    { date: "Jul 25th, 2026", toiletryBags: 47},
    { date: "Aug 1st, 2026", toiletryBags: 35},
    { date: "Aug 8th, 2026", toiletryBags: 50},
    { date: "Aug 15th, 2026", toiletryBags: 55},
    { date: "Aug 22nd, 2026", toiletryBags: 33},
    { date: "Aug 29th, 2026", toiletryBags: 51},
    { date: "Sep 5th, 2026", toiletryBags: 43},
    { date: "Sep 12th, 2026", toiletryBags: 36},
    { date: "Sep 19th, 2026", toiletryBags: 49},
    { date: "Sep 26th, 2026", toiletryBags: 63},
    { date: "Oct 3rd, 2026", toiletryBags: 22},
    { date: "Oct 10th, 2026", toiletryBags: 36},
    { date: "Oct 17th, 2026", toiletryBags: 57},
    { date: "Oct 24th, 2026", toiletryBags: 56},
    { date: "Oct 31st, 2026", toiletryBags: 34},
    { date: "Nov 7th, 2026", toiletryBags: 53},
    { date: "Nov 14th, 2026", toiletryBags: 38},
    { date: "Nov 21th, 2026", toiletryBags: 53},
  ];

  function buildImpactTable() {
    const tableBody = select('.impact tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    // Build a map of toiletry data by date
    const toiletryMap = {};
    toiletryData.forEach(entry => { toiletryMap[entry.date] = entry.toiletryBags; });

    let toiletryTrackingStarted = false;

    impactData.forEach(entry => {
      const row = document.createElement('tr');
      const toiletryBags = toiletryMap[entry.date];
      let toiletryCell;
      if (toiletryBags !== undefined) {
        if (!toiletryTrackingStarted) {
          toiletryCell = `<strong>${toiletryBags}</strong> <small class="text-muted">(tracking started)</small>`;
          toiletryTrackingStarted = true;
        } else {
          toiletryCell = `<strong>${toiletryBags}</strong>`;
        }
      } else {
        toiletryCell = '—';
      }
      row.innerHTML = `
        <td>${entry.date}</td>
        <td><strong>${entry.mealsShared}</strong></td>
        <td>${toiletryCell}</td>
      `;
      tableBody.appendChild(row);
    });

    calculateImpactStats();

    buildImpactChart();
  }

  function calculateImpactStats() {
    let totalMeals = 0;
    let totalServes = impactData.length;

    // Historical serves before detailed tracking (May 2021 - April 2025)
    const historicalServes = 214; // Serves before May 2025
    const totalHistoricalServes = historicalServes + totalServes;

    impactData.forEach(entry => {
      totalMeals += entry.mealsShared;
    });

    let totalToiletryBags = 0;
    toiletryData.forEach(entry => {
      totalToiletryBags += entry.toiletryBags;
    });

    animateNumber('total-meals', totalMeals);
    animateNumber('total-serves', totalServes);
    animateNumber('total-historical-serves', totalHistoricalServes);
    animateNumber('total-toiletry-bags', totalToiletryBags);
  }

  function animateNumber(elementId, targetNumber) {
    const element = select(`#${elementId}`);
    if (!element) return;

    const duration = 1500;
    const startTime = performance.now();
    const startNumber = 0;

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easeOutQuart);

      element.textContent = currentNumber;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = targetNumber;
      }
    }

    requestAnimationFrame(updateNumber);
  }

  function buildImpactChart() {
    // Build toiletry map
    const toiletryMap = {};
    toiletryData.forEach(entry => { toiletryMap[entry.date] = entry.toiletryBags; });
    const toiletryValues = impactData.map(entry => toiletryMap[entry.date] ?? 0);
    const mealsData = impactData.map(entry => entry.mealsShared);
    const labels = impactData.map(entry => {
      const parts = entry.date.replace(/(\d+)(st|nd|rd|th)/, '$1').split(' ');
      return `${parts[0]} ${parts[1]}`;
    });

    // Meals chart
    const mealsCanvas = select('#mealsChart');
    if (mealsCanvas) {
      new Chart(mealsCanvas, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Meals Shared',
            data: mealsData,
            borderColor: '#009961',
            backgroundColor: 'rgba(0, 153, 97, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#009961',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, position: 'top', labels: { usePointStyle: true, padding: 20, font: { size: 14 } } }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(0, 0, 0, 0.1)' }, ticks: { font: { size: 12 } } },
            x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45 } }
          }
        }
      });
    }

    // Toiletry chart — only show dates where we actually tracked toiletries
    const toiletryCanvas = select('#toiletryChart');
    if (toiletryCanvas) {
      const firstTrackedIndex = toiletryValues.findIndex(v => v !== 0);
      const tLabels = labels.slice(firstTrackedIndex);
      const tValues = toiletryValues.slice(firstTrackedIndex);

      new Chart(toiletryCanvas, {
        type: 'line',
        data: {
          labels: tLabels,
          datasets: [{
            label: 'Toiletry Bags',
            data: tValues,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#3b82f6',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, position: 'top', labels: { usePointStyle: true, padding: 20, font: { size: 14 } } }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(0, 0, 0, 0.1)' }, ticks: { font: { size: 12 } } },
            x: { grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 45 } }
          }
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildImpactTable);
  } else {
    buildImpactTable();
  }

})()























