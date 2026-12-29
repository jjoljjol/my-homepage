/* AIorSI — personal site
   Small progressive enhancements only; the page works without JS
   (except the Board, which reads posts from GitHub Issues). */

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
        '.section-head, .app-card, .repo-card, .contact-card, .notice-card, .about-copy, .about-list, .board-panel'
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

/* ---------- Board: posts kept as GitHub Issues on this repository ----------
   Public issues opened by the site owner (@jjoljjol) are the posts. Nothing is
   stored anywhere else; the board is just a reader for that issue list.
   `window.BOARD_MOCK` is only used by the local preview harness. */

(function () {
    'use strict';

    var listEl = document.getElementById('board-list');
    var panel = document.getElementById('board-panel');
    if (!listEl || !panel) return;

    var REPO = 'https://github.com/jjoljjol/my-homepage';
    var API = 'https://api.github.com/repos/jjoljjol/my-homepage/issues' +
        '?state=open&creator=jjoljjol&sort=created&direction=desc&per_page=20';
    var ISSUES_URL = REPO + '/issues';
    var NEW_URL = ISSUES_URL + '/new';

    var posts = [];
    var mock = Array.isArray(window.BOARD_MOCK) ? window.BOARD_MOCK : null;

    /* ---------- text helpers ---------- */

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeUrl(raw) {
        var url = String(raw || '').trim();
        if (!url) return null;
        if (/^(https?:\/\/|mailto:)/i.test(url)) return url;
        if (/^\/\//.test(url)) return 'https:' + url;
        if (/^www\./i.test(url)) return 'https://' + url;
        if (/^\/[^/]/.test(url)) return 'https://github.com' + url;
        if (url.charAt(0) === '#') return url;
        return null;
    }

    function makeLink(label, url) {
        var safe = safeUrl(url);
        if (!safe) return label;
        var attrs = safe.charAt(0) === '#'
            ? ''
            : ' target="_blank" rel="noopener noreferrer nofollow ugc"';
        return '<a href="' + safe + '"' + attrs + '>' + label + '</a>';
    }

    /* Inline Markdown. The input is already HTML-escaped. */
    function inline(text) {
        text = text.replace(/`([^`]+)`/g, function (m, code) {
            return '<code>' + code + '</code>';
        });

        /* Images: drawn inline only from an https source; anything else stays a link. */
        text = text.replace(/!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+&quot;[^)]*&quot;)?\s*\)/g,
            function (m, alt, url) {
                var safe = safeUrl(url);
                if (!safe || !/^https:\/\//i.test(safe)) return makeLink(alt || 'image', url);
                return '<img src="' + safe + '" alt="' + alt + '" loading="lazy" decoding="async">';
            });

        text = text.replace(/\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+&quot;[^)]*&quot;)?\s*\)/g,
            function (m, label, url) {
                return makeLink(label, url);
            });

        text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>');
        text = text.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
        text = text.replace(/(^|[\s(])_([^_\n]+)_(?=$|[\s).,;:!?])/g, '$1<em>$2</em>');
        text = text.replace(/~~([^~]+)~~/g, '<del>$1</del>');

        return text.replace(/\n/g, '<br>');
    }

    /* A deliberately small, fully-escaping Markdown renderer:
       headings, paragraphs, lists, blockquotes, rules, fenced code,
       inline code, bold, italic, strikethrough and links. */
    function renderMarkdown(source) {
        var src = String(source || '').replace(/\r\n?/g, '\n').trim();
        if (!src) {
            return '<p class="board-prose-note">This post has no text yet. ' +
                makeLink('Open it on GitHub', ISSUES_URL) + '</p>';
        }

        var codeBlocks = [];
        src = src.replace(/```[^\n`]*\n([\s\S]*?)```/g, function (m, code) {
            codeBlocks.push('<pre class="board-code"><code>' +
                escapeHtml(code.replace(/\n$/, '')) + '</code></pre>');
            return '\n\u0000B' + (codeBlocks.length - 1) + '\u0000\n';
        });

        src = escapeHtml(src);

        var lines = src.split('\n');
        var out = [];
        var para = [];
        var listType = null;
        var listItems = [];
        var quote = [];

        function flushPara() {
            if (para.length) {
                out.push('<p>' + inline(para.join('\n')) + '</p>');
                para = [];
            }
        }

        function flushList() {
            if (listType && listItems.length) {
                out.push('<' + listType + '>' +
                    listItems.map(function (item) { return '<li>' + item + '</li>'; }).join('') +
                    '</' + listType + '>');
            }
            listType = null;
            listItems = [];
        }

        function flushQuote() {
            if (quote.length) {
                out.push('<blockquote><p>' + inline(quote.join('\n')) + '</p></blockquote>');
            }
            quote = [];
        }

        function flushAll() {
            flushPara();
            flushList();
            flushQuote();
        }

        lines.forEach(function (raw) {
            var line = raw.replace(/\s+$/, '');

            if (!line.trim()) {
                flushAll();
                return;
            }

            var block = line.trim().match(/^\u0000B(\d+)\u0000$/);
            if (block) {
                flushAll();
                out.push(codeBlocks[Number(block[1])]);
                return;
            }

            var heading = line.match(/^(#{1,6})\s+(.*)$/);
            if (heading) {
                flushAll();
                var level = heading[1].length <= 2 ? 3 : 4;
                var headingText = inline(heading[2].replace(/\s+#+\s*$/, ''));
                out.push('<h' + level + '>' + headingText + '</h' + level + '>');
                return;
            }

            if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
                flushAll();
                out.push('<hr>');
                return;
            }

            if (/^>\s?/.test(line)) {
                flushPara();
                flushList();
                quote.push(line.replace(/^>\s?/, ''));
                return;
            }

            var bullet = line.match(/^\s*[-*+]\s+(.*)$/);
            if (bullet) {
                flushPara();
                flushQuote();
                if (listType && listType !== 'ul') flushList();
                listType = 'ul';
                listItems.push(inline(bullet[1]));
                return;
            }

            var numbered = line.match(/^\s*\d+[.)]\s+(.*)$/);
            if (numbered) {
                flushPara();
                flushQuote();
                if (listType && listType !== 'ol') flushList();
                listType = 'ol';
                listItems.push(inline(numbered[1]));
                return;
            }

            flushList();
            flushQuote();
            para.push(line.trim());
        });

        flushAll();
        return out.join('');
    }

    function plainText(body) {
        return String(body || '')
            .replace(/```[\s\S]*?```/g, ' ')
            .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
            .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
            .replace(/<[^>]*>/g, ' ')
            .replace(/[#>*_`~<>]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function excerpt(body, limit) {
        var text = plainText(body);
        if (!text) return 'No text in this post — open it to read on GitHub.';
        if (text.length <= limit) return text;
        return text.slice(0, limit).replace(/\s+\S*$/, '') + '…';
    }

    function formatDate(iso) {
        var date = new Date(iso);
        if (isNaN(date.getTime())) return '';
        try {
            return date.toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
            });
        } catch (e) {
            return date.toISOString().slice(0, 10);
        }
    }

    /* ---------- rendering ---------- */

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    function renderCards() {
        listEl.textContent = '';

        posts.forEach(function (post, index) {
            var item = el('li', 'board-item');
            var card = el('button', 'board-card');
            card.type = 'button';
            card.setAttribute('data-post', String(index));
            card.setAttribute('aria-haspopup', 'dialog');
            card.setAttribute('aria-label', 'Read post: ' + post.title);

            var meta = el('span', 'board-card-meta');
            var time = el('time', null, formatDate(post.created_at));
            if (post.created_at) time.setAttribute('datetime', post.created_at);
            meta.appendChild(time);
            if (post.number) {
                meta.appendChild(el('span', 'board-card-sep', '·'));
                meta.appendChild(el('span', 'board-card-num', '#' + post.number));
            }
            if (post.comments > 0) {
                meta.appendChild(el('span', 'board-card-sep', '·'));
                meta.appendChild(el('span', null, post.comments + (post.comments === 1 ? ' comment' : ' comments')));
            }

            var foot = el('span', 'board-card-foot');
            foot.appendChild(el('span', null, 'Read post'));
            var arrow = el('span', 'arrow', '→');
            arrow.setAttribute('aria-hidden', 'true');
            foot.appendChild(arrow);

            card.appendChild(meta);
            card.appendChild(el('span', 'board-card-title', post.title));
            card.appendChild(el('span', 'board-card-excerpt', excerpt(post.body, 148)));
            card.appendChild(foot);

            item.appendChild(card);
            listEl.appendChild(item);
        });
    }

    function renderEmpty() {
        listEl.textContent = '';
        var item = el('li', 'board-empty');

        item.appendChild(el('p', 'board-empty-kicker', 'No posts yet'));
        item.appendChild(el('p', 'board-empty-title', 'The board is ready for its first note.'));
        item.appendChild(el('p', 'board-empty-copy',
            'Posts here are published as GitHub issues on this site\u2019s repository, so the first one ' +
            'appears the moment it is written.'));

        var actions = el('div', 'board-empty-actions');
        var write = el('a', 'btn btn-small board-write', 'Write the first post');
        write.href = NEW_URL;
        write.target = '_blank';
        write.rel = 'noopener noreferrer';
        var arrow = el('span', 'ext', ' ↗');
        arrow.setAttribute('aria-hidden', 'true');
        write.appendChild(arrow);
        actions.appendChild(write);
        item.appendChild(actions);

        listEl.appendChild(item);
    }

    function renderError() {
        listEl.textContent = '';
        var item = el('li', 'board-empty board-error');

        item.appendChild(el('p', 'board-empty-kicker', 'Board unavailable'));
        item.appendChild(el('p', 'board-empty-title', 'Couldn\u2019t load the posts just now.'));
        item.appendChild(el('p', 'board-empty-copy',
            'GitHub\u2019s API may be rate-limited or unreachable from this network. ' +
            'The posts themselves are safe — they live on GitHub.'));

        var actions = el('div', 'board-empty-actions');

        var read = el('a', 'btn btn-small board-write', 'Read posts on GitHub');
        read.href = ISSUES_URL;
        read.target = '_blank';
        read.rel = 'noopener noreferrer';
        var arrow = el('span', 'ext', ' ↗');
        arrow.setAttribute('aria-hidden', 'true');
        read.appendChild(arrow);
        actions.appendChild(read);

        var retry = el('button', 'board-retry', 'Try again');
        retry.type = 'button';
        retry.addEventListener('click', load);
        actions.appendChild(retry);

        item.appendChild(actions);
        listEl.appendChild(item);
    }

    /* ---------- inline PDF slide viewer ----------
       A post can attach a carousel PDF. Rather than send the reader off the
       page, the first .pdf link in the body is drawn as slides above the text.
       PDF.js paints each page onto a <canvas>: an <iframe>/<embed> PDF is a
       blank frame or a download bar on most phone browsers. If the library or
       the file cannot load, the plain link in the post still works. */

    var PDF_JS_VERSION = '3.11.174';
    var PDF_JS_SOURCES = [
        'https://cdn.jsdelivr.net/npm/pdfjs-dist@' + PDF_JS_VERSION + '/build/pdf.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/' + PDF_JS_VERSION + '/pdf.min.js'
    ];
    var pdfJsPromise = null;
    var activePdf = null;

    /* Only an https link that ends in .pdf is a candidate. */
    function findPdfUrl(body) {
        var pattern = /\]\(\s*(https:\/\/[^\s)]+?\.pdf(?:[?#][^\s)]*)?)\s*\)/ig;
        var match;
        while ((match = pattern.exec(String(body || '')))) {
            var url = match[1];
            if (safeUrl(url)) return url;
        }
        return null;
    }

    function loadPdfJs() {
        if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
        if (pdfJsPromise) return pdfJsPromise;

        pdfJsPromise = new Promise(function (resolve, reject) {
            var index = 0;

            function next() {
                if (index >= PDF_JS_SOURCES.length) {
                    pdfJsPromise = null;
                    reject(new Error('PDF.js unavailable'));
                    return;
                }
                var src = PDF_JS_SOURCES[index++];
                var script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.crossOrigin = 'anonymous';
                script.onload = function () {
                    var lib = window.pdfjsLib;
                    if (!lib) { next(); return; }
                    try {
                        lib.GlobalWorkerOptions.workerSrc =
                            src.replace(/pdf\.min\.js$/, 'pdf.worker.min.js');
                    } catch (e) { /* the fake worker still renders */ }
                    resolve(lib);
                };
                script.onerror = function () {
                    script.remove();
                    next();
                };
                document.head.appendChild(script);
            }

            next();
        });

        return pdfJsPromise;
    }

    function destroyPdfViewer() {
        if (!activePdf) return;
        var viewer = activePdf;
        activePdf = null;
        viewer.destroy();
    }

    function mountPdfViewer(url) {
        destroyPdfViewer();
        if (!modalBody) return null;

        var root = document.createElement('section');
        root.className = 'post-pdf';
        root.setAttribute('aria-label', 'PDF slides');
        /* Static markup only; the URL is attached below through DOM properties. */
        root.innerHTML =
            '<div class="post-pdf-stage">' +
            '<canvas class="post-pdf-canvas" role="img" aria-label="PDF slide"></canvas>' +
            '<p class="post-pdf-status" role="status">Loading PDF…</p>' +
            '<button type="button" class="post-pdf-nav is-prev" aria-label="Previous slide">‹</button>' +
            '<button type="button" class="post-pdf-nav is-next" aria-label="Next slide">›</button>' +
            '</div>' +
            '<div class="post-pdf-bar">' +
            '<span class="post-pdf-count" aria-live="polite">– / –</span>' +
            '<span class="post-pdf-actions">' +
            '<a class="post-pdf-open" target="_blank" rel="noopener noreferrer">Open PDF' +
            '<span class="ext" aria-hidden="true"> ↗</span></a>' +
            '<a class="post-pdf-save" download>Download</a>' +
            '</span>' +
            '</div>';

        var openLink = root.querySelector('.post-pdf-open');
        if (openLink) openLink.href = url;
        var saveLink = root.querySelector('.post-pdf-save');
        if (saveLink) {
            saveLink.href = url;
            var name = url.split('#')[0].split('?')[0].split('/').pop();
            if (name) saveLink.setAttribute('download', name);
        }

        activePdf = makePdfViewer(root, url);
        modalBody.insertBefore(root, modalBody.firstChild);
        return activePdf;
    }

    function makePdfViewer(root, url) {
        var stage = root.querySelector('.post-pdf-stage');
        var bar = root.querySelector('.post-pdf-bar');
        var canvas = root.querySelector('.post-pdf-canvas');
        var statusEl = root.querySelector('.post-pdf-status');
        var countEl = root.querySelector('.post-pdf-count');
        var prevBtn = root.querySelector('.post-pdf-nav.is-prev');
        var nextBtn = root.querySelector('.post-pdf-nav.is-next');
        var ctx = canvas ? canvas.getContext('2d') : null;

        var doc = null;
        var pageNum = 1;
        var pageCount = 0;
        var renderTask = null;
        var requestId = 0;
        var destroyed = false;
        var resizeTimer = null;
        var observer = null;
        var lastWidth = 0;

        function setStatus(text) {
            if (!statusEl) return;
            statusEl.textContent = text || '';
            statusEl.hidden = !text;
        }

        function updateControls() {
            if (countEl) countEl.textContent = pageCount ? pageNum + ' / ' + pageCount : '– / –';
            if (prevBtn) prevBtn.disabled = !pageCount || pageNum <= 1;
            if (nextBtn) nextBtn.disabled = !pageCount || pageNum >= pageCount;
            root.classList.toggle('is-single', pageCount === 1);
        }

        /* Fit one whole slide plus its controls into the readable part of the
           dialog: never wider than the post column, never taller than the body. */
        function fitScale(base) {
            var stageStyle = window.getComputedStyle(stage);
            var padX = (parseFloat(stageStyle.paddingLeft) || 0) + (parseFloat(stageStyle.paddingRight) || 0);
            var padY = (parseFloat(stageStyle.paddingTop) || 0) + (parseFloat(stageStyle.paddingBottom) || 0);
            var availableWidth = Math.max(160, stage.clientWidth - padX);

            var bodyStyle = modalBody ? window.getComputedStyle(modalBody) : null;
            var bodyPadY = bodyStyle
                ? (parseFloat(bodyStyle.paddingTop) || 0) + (parseFloat(bodyStyle.paddingBottom) || 0)
                : 0;
            var barBlock = 46;
            if (bar) barBlock = (bar.offsetHeight || 35) + 11;

            var bodyHeight = modalBody ? modalBody.clientHeight : 0;
            var availableHeight = bodyHeight > 300 ? bodyHeight - bodyPadY - padY - barBlock : 0;
            if (availableHeight < 160) availableHeight = Math.round(window.innerHeight * 0.5);

            return Math.min(availableWidth / base.width, availableHeight / base.height);
        }

        function paint(page) {
            if (!ctx || !canvas) return Promise.resolve();

            var base = page.getViewport({ scale: 1 });
            var scale = fitScale(base);
            var dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
            var viewport = page.getViewport({ scale: scale });
            var cssWidth = Math.round(viewport.width);
            var cssHeight = Math.round(viewport.height);

            canvas.style.width = cssWidth + 'px';
            canvas.style.height = cssHeight + 'px';
            canvas.width = Math.round(cssWidth * dpr);
            canvas.height = Math.round(cssHeight * dpr);
            lastWidth = Math.round(stage.clientWidth);

            if (renderTask) {
                try { renderTask.cancel(); } catch (e) { /* already finished */ }
                renderTask = null;
            }

            var task = page.render({
                canvasContext: ctx,
                viewport: viewport,
                transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null
            });
            renderTask = task;

            return task.promise.then(function () {
                if (destroyed) return;
                if (renderTask === task) renderTask = null;
                root.classList.add('is-ready');
                canvas.setAttribute('aria-label', 'PDF slide ' + pageNum + ' of ' + pageCount);
                setStatus('');
            });
        }

        function show(n) {
            if (!doc) return;
            var target = Math.min(Math.max(1, n), pageCount || 1);
            pageNum = target;
            updateControls();

            var id = ++requestId;
            setStatus('Loading slide ' + target + '…');

            doc.getPage(target).then(function (page) {
                if (destroyed || id !== requestId) return;
                return paint(page);
            }).catch(function (err) {
                if (destroyed || id !== requestId) return;
                if (err && err.name === 'RenderingCancelledException') return;
                setStatus('This slide could not be drawn — open the PDF below.');
            });
        }

        function step(delta) {
            if (!pageCount) return;
            var next = pageNum + delta;
            if (next < 1 || next > pageCount) return;
            show(next);
        }

        function fail() {
            if (destroyed) return;
            root.classList.add('is-error');
            setStatus('PDF preview could not load here. Open or download it below.');
            if (countEl) countEl.textContent = 'PDF';
            if (prevBtn) prevBtn.hidden = true;
            if (nextBtn) nextBtn.hidden = true;
        }

        function start() {
            updateControls();
            setStatus('Loading PDF…');
            loadPdfJs().then(function (pdfjs) {
                return pdfjs.getDocument({ url: url, isEvalSupported: false }).promise;
            }).then(function (loaded) {
                if (destroyed) {
                    try { loaded.destroy(); } catch (e) { /* gone */ }
                    return;
                }
                doc = loaded;
                pageCount = doc.numPages;
                pageNum = 1;
                updateControls();
                show(1);
            }).catch(fail);
        }

        function onResize() {
            if (!doc) return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                if (destroyed) return;
                var width = Math.round(stage.clientWidth);
                if (Math.abs(width - lastWidth) < 8) return;
                show(pageNum);
            }, 160);
        }

        function onKey(event) {
            if (!pageCount || !modal) return;
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                step(1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                step(-1);
            }
        }

        /* Swipe: one finger, mostly horizontal, at least 40px. */
        var touchX = 0;
        var touchY = 0;
        var touched = false;

        if (stage) {
            stage.addEventListener('touchstart', function (event) {
                if (event.touches.length !== 1) { touched = false; return; }
                touched = true;
                touchX = event.touches[0].clientX;
                touchY = event.touches[0].clientY;
            }, { passive: true });

            stage.addEventListener('touchend', function (event) {
                if (!touched) return;
                touched = false;
                var touch = event.changedTouches && event.changedTouches[0];
                if (!touch) return;
                var dx = touch.clientX - touchX;
                var dy = touch.clientY - touchY;
                if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
                if (dx < 0) step(1); else step(-1);
            }, { passive: true });

            stage.addEventListener('touchcancel', function () { touched = false; }, { passive: true });
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
        if (modal) modal.addEventListener('keydown', onKey);

        if (window.ResizeObserver && stage) {
            observer = new ResizeObserver(onResize);
            observer.observe(stage);
        } else {
            window.addEventListener('resize', onResize);
        }

        function destroy() {
            destroyed = true;
            requestId += 1;

            if (renderTask) {
                try { renderTask.cancel(); } catch (e) { /* already finished */ }
                renderTask = null;
            }
            if (observer) {
                observer.disconnect();
                observer = null;
            } else {
                window.removeEventListener('resize', onResize);
            }
            clearTimeout(resizeTimer);
            if (modal) modal.removeEventListener('keydown', onKey);

            if (doc) {
                try { doc.destroy(); } catch (e) { /* already gone */ }
                doc = null;
            }
            if (canvas) {
                canvas.width = 0;
                canvas.height = 0;
            }
        }

        return { start: start, show: show, destroy: destroy };
    }

    /* ---------- modal ---------- */

    var modal = document.getElementById('board-modal');
    var modalDate = document.getElementById('board-modal-date');
    var modalNum = document.getElementById('board-modal-num');
    var modalTitle = document.getElementById('board-modal-title');
    var modalBody = document.getElementById('board-modal-body');
    var modalLink = document.getElementById('board-modal-link');
    var modalComments = document.getElementById('board-modal-comments');
    var modalClose = document.getElementById('board-modal-close');
    var lastFocus = null;

    function openPost(index) {
        var post = posts[index];
        if (!post || !modal || typeof modal.showModal !== 'function') return;

        modalTitle.textContent = post.title;
        if (modalDate) {
            modalDate.textContent = formatDate(post.created_at);
            if (post.created_at) modalDate.setAttribute('datetime', post.created_at);
        }
        if (modalNum) modalNum.textContent = post.number ? '#' + post.number : '';
        modalBody.innerHTML = renderMarkdown(post.body);

        /* Special Column (#40) only: the reading-lens bar re-renders this post. */
        if (window.ColumnLens) {
            window.ColumnLens.open(post, modalBody, modalBody.innerHTML);
        }

        /* A post with an attached PDF gets slides above its text. */
        var pdfUrl = findPdfUrl(post.body);
        if (pdfUrl) mountPdfViewer(pdfUrl); else destroyPdfViewer();
        modal.classList.toggle('has-pdf', !!pdfUrl);

        if (modalLink) {
            modalLink.href = post.html_url || ISSUES_URL;
        }

        if (modalComments) {
            if (post.comments > 0) {
                modalComments.hidden = false;
                modalComments.textContent = post.comments +
                    (post.comments === 1 ? ' comment on GitHub ↗' : ' comments on GitHub ↗');
                modalComments.href = (post.html_url || ISSUES_URL) + '#issuecomment';
            } else {
                modalComments.hidden = true;
            }
        }

        lastFocus = document.activeElement;
        modal.showModal();
        document.body.classList.add('board-locked');
        if (modalClose) modalClose.focus();

        /* The dialog has no width until it is shown, so the canvas is sized now. */
        var viewer = activePdf;
        if (viewer) {
            requestAnimationFrame(function () {
                if (activePdf === viewer) viewer.start();
            });
        }
    }

    if (modal) {
        modal.addEventListener('close', function () {
            destroyPdfViewer();
            if (window.ColumnLens) window.ColumnLens.close();
            document.body.classList.remove('board-locked');
            if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
        });

        modal.addEventListener('click', function (event) {
            if (event.target === modal) modal.close();
        });

        if (modalClose) {
            modalClose.addEventListener('click', function () {
                modal.close();
            });
        }
    }

    listEl.addEventListener('click', function (event) {
        var card = event.target.closest ? event.target.closest('.board-card') : null;
        if (!card) return;
        openPost(Number(card.getAttribute('data-post')));
    });

    /* ---------- loading ---------- */

    function load() {
        panel.setAttribute('aria-busy', 'true');

        var request = mock
            ? Promise.resolve(mock)
            : fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
                .then(function (response) {
                    if (!response.ok) throw new Error('GitHub API ' + response.status);
                    return response.json();
                });

        request.then(function (items) {
            posts = (items || []).filter(function (item) {
                /* Only the owner's posts, and never pull requests. */
                return item && !item.pull_request && item.title;
            });
            panel.setAttribute('aria-busy', 'false');

            if (mock) panel.classList.add('board-has-mock');

            if (posts.length) {
                renderCards();
            } else {
                renderEmpty();
            }
        }).catch(function () {
            panel.setAttribute('aria-busy', 'false');
            renderError();
        });
    }

    load();
})();
