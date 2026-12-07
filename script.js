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
        '.section-head, .app-card, .repo-card, .contact-card, .about-copy, .about-list, .board-panel'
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
            .replace(/>/g, '&gt;')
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

        /* Images stay links — the board never loads a remote image. */
        text = text.replace(/!\[([^\]]*)\]\(\s*([^)\s]+)(?:\s+&quot;[^)]*&quot;)?\s*\)/g,
            function (m, alt, url) {
                return makeLink(alt || 'image', url);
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
    }

    if (modal) {
        modal.addEventListener('close', function () {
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
