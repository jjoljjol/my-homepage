/* James Park — personal site
   Small progressive enhancements only; the page works without JS. */

(function () {
    'use strict';

    var docEl = document.documentElement;

    /* Current year in the footer */
    var year = document.getElementById('year');
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    /* Header: subtle divider once the page is scrolled */
    var header = document.getElementById('site-header');
    var onScroll = function () {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Reveal sections as they enter the viewport */
    var revealTargets = document.querySelectorAll(
        '.section-head, .app-card, .repo-card, .contact-card, .about-copy, .about-list'
    );

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && 'IntersectionObserver' in window) {
        revealTargets.forEach(function (el) {
            el.classList.add('reveal');
        });

        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

        revealTargets.forEach(function (el) {
            revealObserver.observe(el);
        });
    }

    /* Highlight the nav link for the section currently on screen */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
    var sections = navLinks
        .map(function (link) {
            var id = link.getAttribute('href');
            return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
        })
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    link.classList.toggle(
                        'is-active',
                        link.getAttribute('href') === '#' + entry.target.id
                    );
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

        sections.forEach(function (section) {
            spy.observe(section);
        });
    }

    /* Keep the active nav item visible on narrow screens */
    if (docEl && 'requestAnimationFrame' in window) {
        var nav = document.querySelector('.site-nav');
        if (nav) {
            nav.addEventListener('click', function (e) {
                var link = e.target.closest('a');
                if (!link) return;
                nav.scrollTo({ left: Math.max(0, link.offsetLeft - 12), behavior: 'smooth' });
            });
        }
    }
})();
