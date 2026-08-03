(() => {
    'use strict';

    const $ = (s) => document.querySelector(s);
    const $$ = (s) => Array.from(document.querySelectorAll(s));

    const REASONS = [
        'Seu sorriso',
        'Seu olhar',
        'Seu cabelo',
        'Sua voz',
        'O espírito santo em você',
        'Seu esforço',
        'Seu respeito',
        'A sua presença',
        'O seu amor',
        'O seu jeitinho',
        'Você brava',
        'Você dengosa',
        'Você com ciúmes',
        'A cor dos seus olhos',
        'Os seus cachos',
        'A sua fé',
        'Seu corpo',
        'Seu cheiro',
        'Sua risada',
        'Sua boca',
        'Você dormindo',
        'O seu carinho',
        'A sua dedicação',
        'A sua humildade',
        'Você babando em eu',
        'O seu colo',
        'Seu abraço',
        'Sua segurança',
        'Você escolheu ficar ao meu lado e isso nunca foi pouco',
        'Você, apenas você! 30 motivos são muito pouco kkk'
    ];

    const GALLERY = [
        { src: 'fotos/foto2.jpeg', cap: 'eu amo o seu cheiro' },
        { src: 'fotos/momento-viagem.jpeg', cap: 'voce é única' },
        { src: 'fotos/foto3.jpeg', cap: 'eu amo ser seu' },
        { src: 'fotos/foto4.jpeg', cap: 'você me salva todos os dias' },
        { src: 'fotos/foto5.jpeg', cap: 'minha felicidade é você' },
        { src: 'fotos/foto6.jpeg', cap: 'você é perfeita' },
        { src: 'fotos/foto7.jpeg', cap: 'eu amo sua boca' },
        { src: 'fotos/momento-agora.jpeg', cap: 'servir a Deus com você é sem explicação' },
        { src: 'fotos/foto1.jpeg', cap: 'amo o seu olhar' },
        { src: 'fotos/foto10.jpeg', cap: 'sempre nós!' }
    ];

    const TIMELINE = [
        { date: '10 de maio de 2025', title: 'o seu primeiro "sim"', text: 'O dia que a nossa união foi sinônimo de festas nos céus!', img: 'fotos/momento-namoro.jpeg' },
        { date: 'igreja', title: 'Congregando', text: 'A nossa primeira vez congregando juntos!', img: 'fotos/momento-congregando.jpeg' },
        { date: 'Viagem', title: 'Praia', text: 'Nossa primeira viagem juntos!', img: 'fotos/momento-viagem.jpeg' },
        { date: 'agora', title: 'Nós', text: 'Todos os dias eu oro para que papai do céu possa nos revestir de paz, suas bençãos e cumpra as nossas promessas!', img: 'fotos/momento-agora.jpeg' }
    ];

    const LETTERS = [
        { title: 'Nós', body: 'Eu nunca imaginei que Deus poderia me dar algo que eu sempre pedi, você é tudo o que eu pedi a ele! Eu não tenho palavras para descrever o quanto eu sou grato a Deus por ter você ao meu lado, você veio como a minha felicidade e se tornou ela! É a promessa mais linda que tenho dentre todas. Eu te amo muito Sarah! ' },
        { title: 'Futuro', body: 'Eu e você no mesmo caminho, debaixo do mesmo Deus. Que a sua palavra possa se cumprir em nós! O que mais desejo é que a nossa casinha fique pronta logo, possamos casar e ver tudo de Deus se cumprir! Eu te amo eternamente!' },
        { title: 'Conclusão', body: 'Sei que ainda passaremos muitas coisas.. mas que as nossas diferenças nunca nos afaste, que sempre haja um recomeço entre nós! Mesmo depois de nossas diferenças aparecerem com muitas desculpas, tentativas e com nosso amor esfriando eu sempre escolherei você! A quem Deus me mostrou um dia ser a minha esposa. Sempre estarei ao seu lado, haja o que houver você sempre será a minha escolha! Que Deus possa sempre olhar para nós, o que ele uniu é algo que nunca há de ser separado! Que sejamos sempre eu, você e o Senhor! ' }
    ];

    const makePlaceholder = (label, cls) => {
        const p = document.createElement('div');
        p.className = cls || 'gal-ph';
        const h = document.createElement('span');
        h.className = 'ph-heart';
        h.textContent = '♥';
        const t = document.createElement('span');
        t.className = 'ph-text';
        t.textContent = label;
        p.append(h, t);
        return p;
    };

    const type = (el, text, speed, done) => {
        if (!el) return;
        let i = 0;
        const step = () => {
            if (i <= text.length) {
                el.textContent = text.slice(0, i);
                i++;
                setTimeout(step, (speed || 42) + Math.random() * 60);
            } else if (done) {
                done();
            }
        };
        step();
    };

    const renderTimeline = () => {
        const wrap = $('#timeline');
        if (!wrap) return;
        TIMELINE.forEach((item) => {
            const div = document.createElement('div');
            div.className = 'tl-item';

            const dot = document.createElement('div');
            dot.className = 'tl-dot';

            const card = document.createElement('div');
            card.className = 'tl-card';

            const img = document.createElement('img');
            img.className = 'tl-img';
            img.src = item.img;
            img.alt = item.title;
            img.loading = 'lazy';
            img.addEventListener('error', () => {
                img.replaceWith(makePlaceholder(item.title, 'tl-ph'));
            });

            const body = document.createElement('div');
            body.className = 'tl-body';
            const title = document.createElement('h3');
            title.className = 'tl-title';
            title.textContent = item.title;
            const date = document.createElement('p');
            date.className = 'tl-date';
            date.textContent = item.date;
            const text = document.createElement('p');
            text.className = 'tl-text';
            text.textContent = item.text;
            body.append(title, date, text);

            card.append(img, body);
            div.append(dot, card);
            wrap.appendChild(div);
        });
    };

    const renderGallery = () => {
        const wrap = $('#gallery');
        if (!wrap) return;
        GALLERY.forEach((item, i) => {
            const el = document.createElement('div');
            el.className = 'gal-item';
            el.tabIndex = 0;
            el.setAttribute('role', 'button');
            el.setAttribute('aria-label', 'abrir foto: ' + item.cap);

            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.cap;
            img.loading = 'lazy';
            img.addEventListener('error', () => {
                img.replaceWith(makePlaceholder('foto ' + (i + 1), 'gal-ph'));
            });

            const cap = document.createElement('div');
            cap.className = 'gal-cap';
            cap.textContent = item.cap;

            el.append(img, cap);
            el.addEventListener('click', () => openLightbox(i));
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(i);
                }
            });
            wrap.appendChild(el);
        });
    };

    const renderLetters = () => {
        const wrap = $('#letters');
        if (!wrap) return;
        LETTERS.forEach((letter) => {
            const card = document.createElement('div');
            card.className = 'envelope-card';

            const env = document.createElement('div');
            env.className = 'envelope';
            env.tabIndex = 0;
            env.setAttribute('role', 'button');
            env.setAttribute('aria-label', 'abrir carta: ' + letter.title);

            const front = document.createElement('div');
            front.className = 'env-front';
            const flap = document.createElement('div');
            flap.className = 'env-flap';
            const body = document.createElement('div');
            body.className = 'letter';
            const seal = document.createElement('span');
            seal.className = 'letter-seal';
            seal.textContent = '♥';
            const title = document.createElement('strong');
            title.className = 'letter-title';
            title.textContent = letter.title;
            const txt = document.createElement('p');
            txt.className = 'letter-body';
            txt.textContent = letter.body;
            body.append(seal, title, txt);
            env.append(front, flap, body);

            const hint = document.createElement('span');
            hint.className = 'env-hint';
            hint.textContent = 'toque para abrir';

            card.append(env, hint);

            env.addEventListener('click', () => toggleLetterModal(letter));
            env.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleLetterModal(letter);
                }
            });
            wrap.appendChild(card);
        });
    };

    let currentLetter = null;

    const openLetterModal = (letter) => {
        currentLetter = letter;
        const modal = $('#letter-modal');
        if (!modal) return;
        const title = $('.lm-title');
        const body = $('.lm-body');
        if (title) title.textContent = letter.title;
        if (body) body.textContent = letter.body;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
    };

    const closeLetterModal = () => {
        currentLetter = null;
        const modal = $('#letter-modal');
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    };

    const toggleLetterModal = (letter) => {
        if (currentLetter === letter) {
            closeLetterModal();
        } else {
            openLetterModal(letter);
        }
    };

    const renderReasons = () => {
        const wrap = $('#reasons');
        if (!wrap) return;
        REASONS.forEach((text, i) => {
            const li = document.createElement('li');
            li.className = 'reason';
            const num = document.createElement('span');
            num.className = 'reason-num';
            num.textContent = String(i + 1).padStart(2, '0');
            const t = document.createElement('p');
            t.className = 'reason-text';
            t.textContent = text;
            li.append(num, t);
            wrap.appendChild(li);
        });
    };

    const START = new Date(2025, 0, 30, 0, 0, 0);

    const setNum = (id, v) => {
        const el = $(id);
        if (el) el.textContent = v;
    };

    const tick = () => {
        const now = new Date();
        let years = now.getFullYear() - START.getFullYear();
        let months = now.getMonth() - START.getMonth();
        let days = now.getDate() - START.getDate();
        if (days < 0) {
            months -= 1;
            days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        }
        if (months < 0) {
            years -= 1;
            months += 12;
        }
        const anchor = new Date(START);
        anchor.setFullYear(START.getFullYear() + years);
        anchor.setMonth(START.getMonth() + months);
        anchor.setDate(START.getDate() + days);
        let secs = Math.floor((now - anchor) / 1000);
        const hours = Math.floor(secs / 3600);
        secs -= hours * 3600;
        const minutes = Math.floor(secs / 60);
        const seconds = secs - minutes * 60;

        setNum('#c-years', years);
        setNum('#c-months', months);
        setNum('#c-days', days);
        setNum('#c-hours', hours);
        setNum('#c-minutes', minutes);
        setNum('#c-seconds', seconds);
    };

    let lbIndex = 0;

    const renderLightbox = () => {
        const stage = $('.lb-stage');
        const cap = $('#lb-caption');
        if (!stage || !cap) return;
        const item = GALLERY[lbIndex];

        const old = stage.querySelector('#lb-img, .lb-ph');
        if (old) old.remove();

        const img = document.createElement('img');
        img.id = 'lb-img';
        img.alt = item.cap;
        img.onload = () => { cap.textContent = item.cap; };
        img.onerror = () => {
            const ph = makePlaceholder('adicione a foto em fotos/foto-' + (lbIndex + 1) + '.jpg', 'lb-ph');
            img.replaceWith(ph);
            cap.textContent = item.cap;
        };
        stage.prepend(img);
        img.src = item.src;
    };

    const openLightbox = (i) => {
        lbIndex = i;
        const lb = $('#lightbox');
        if (!lb) return;
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        renderLightbox();
    };

    const closeLightbox = () => {
        const lb = $('#lightbox');
        if (!lb) return;
        lb.classList.remove('open');
        lb.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    };

    const initStars = () => {
        const canvas = $('#stars');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let W, H, stars = [];
        const resize = () => {
            W = canvas.width = canvas.offsetWidth;
            H = canvas.height = canvas.offsetHeight;
        };
        const make = () => {
            const count = Math.min(160, Math.floor((W * H) / 9000));
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.4 + 0.3,
                a: Math.random(),
                tw: Math.random() * 0.02 + 0.005,
                c: Math.random() < 0.5 ? '255,179,217' : '192,132,252'
            }));
        };
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            stars.forEach((s) => {
                s.a += s.tw;
                if (s.a > 1 || s.a < 0.15) s.tw *= -1;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + s.c + ',' + Math.max(0, Math.min(1, s.a)) + ')';
                ctx.fill();
            });
            requestAnimationFrame(draw);
        };
        resize();
        make();
        draw();
        window.addEventListener('resize', () => { resize(); make(); });
    };

    const initHearts = () => {
        const layer = $('#hearts-layer');
        if (!layer) return;
        const chars = ['♥', '❥', '♡', '✿', '✦'];
        const spawn = () => {
            const h = document.createElement('span');
            h.className = 'heart-float';
            h.textContent = chars[Math.floor(Math.random() * chars.length)];
            h.style.left = Math.random() * 100 + 'vw';
            h.style.fontSize = (14 + Math.random() * 22) + 'px';
            h.style.animationDuration = (9 + Math.random() * 10) + 's';
            h.style.animationDelay = (-Math.random() * 12) + 's';
            layer.appendChild(h);
            setTimeout(() => h.remove(), 20000);
        };
        for (let i = 0; i < 14; i++) spawn();
        setInterval(() => {
            if (layer.children.length < 16) spawn();
        }, 3000);
    };

    const initCursor = () => {
        if (!window.matchMedia('(pointer:fine)').matches) return;
        const dot = $('#cursor-dot');
        const ring = $('#cursor-ring');
        if (!dot || !ring) return;
        let mx = -100, my = -100, rx = -100, ry = -100;
        const loop = () => {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.transform = 'translate(' + (rx - ring.offsetWidth / 2) + 'px,' + (ry - ring.offsetHeight / 2) + 'px)';
            requestAnimationFrame(loop);
        };
        window.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.transform = 'translate(' + (mx - dot.offsetWidth / 2) + 'px,' + (my - dot.offsetHeight / 2) + 'px)';
        });
        document.addEventListener('mouseover', (e) => {
            const hover = e.target.closest('a,button,[role="button"],.gal-item,.envelope');
            ring.classList.toggle('hovering', !!hover);
        });
        loop();
    };

    const initParallax = () => {
        const orbs = $$('.orb[data-parallax]');
        let raf = null;
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                const y = window.scrollY;
                orbs.forEach((orb) => {
                    const rate = parseFloat(orb.dataset.parallax) || 0.3;
                    orb.style.transform = 'translateY(' + (y * rate) + 'px)';
                });
                raf = null;
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    };

    let confettiParts = [];
    let animatingConfetti = false;

    const burstConfetti = (x, y) => {
        const canvas = $('#confetti');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width = canvas.offsetWidth;
        const H = canvas.height = canvas.offsetHeight;
        const colors = ['#ff7ab0', '#c084fc', '#8b5cf6', '#f6d890', '#ffb3d9', '#ffffff'];
        const ox = x || W / 2;
        const oy = y || H / 2;
        for (let i = 0; i < 150; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 6 + Math.random() * 9;
            confettiParts.push({
                x: ox, y: oy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 4,
                w: 6 + Math.random() * 6,
                h: 8 + Math.random() * 8,
                c: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * Math.PI,
                vr: (Math.random() - 0.5) * 0.3,
                life: 1
            });
        }
        if (animatingConfetti) return;
        animatingConfetti = true;
        const frame = () => {
            ctx.clearRect(0, 0, W, H);
            confettiParts = confettiParts.filter((p) => p.life > 0 && p.y < H + 60);
            confettiParts.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.18;
                p.vx *= 0.99;
                p.rot += p.vr;
                p.life -= 0.006;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.fillStyle = p.c;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });
            if (confettiParts.length > 0) {
                requestAnimationFrame(frame);
            } else {
                ctx.clearRect(0, 0, W, H);
                animatingConfetti = false;
            }
        };
        frame();
    };

    const initMusic = () => {
        const btn = $('#music-toggle');
        if (!btn) return;
        const music = new Audio('audio/song.mp3');
        music.loop = true;
        music.volume = 0.6;
        const label = $('#music-label');
        const icon = $('#music-icon');
        btn.addEventListener('click', () => {
            if (music.paused) {
                music.play().catch(() => {});
                btn.classList.add('playing');
                btn.setAttribute('aria-pressed', 'true');
                if (label) label.textContent = 'pausar música';
            } else {
                music.pause();
                btn.classList.remove('playing');
                btn.setAttribute('aria-pressed', 'false');
                if (label) label.textContent = 'tocar música';
            }
        });
        if (icon) icon.textContent = '♪';
    };

    const initUi = () => {
        const startBtn = $('#btn-start');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                const hist = $('#historia');
                if (hist) hist.scrollIntoView({ behavior: 'smooth' });
            });
        }

        const backTop = $('#back-top');
        if (backTop) {
            backTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        const btn = $('#btn-surprise');
        const box = $('#surprise-box');
        if (btn && box) {
            btn.addEventListener('click', () => {
                if (box.hidden) {
                    box.hidden = false;
                    burstConfetti();
                } else {
                    box.hidden = true;
                }
            });
        }

        const close = $('#lb-close');
        if (close) close.addEventListener('click', closeLightbox);
        const prev = $('#lb-prev');
        if (prev) prev.addEventListener('click', () => {
            lbIndex = (lbIndex - 1 + GALLERY.length) % GALLERY.length;
            renderLightbox();
        });
        const next = $('#lb-next');
        if (next) next.addEventListener('click', () => {
            lbIndex = (lbIndex + 1) % GALLERY.length;
            renderLightbox();
        });
        const lb = $('#lightbox');
        if (lb) {
            lb.addEventListener('click', (e) => {
                if (e.target === lb) closeLightbox();
            });
            document.addEventListener('keydown', (e) => {
                if (!lb.classList.contains('open')) return;
                if (e.key === 'Escape') closeLightbox();
                else if (e.key === 'ArrowLeft') {
                    lbIndex = (lbIndex - 1 + GALLERY.length) % GALLERY.length;
                    renderLightbox();
                } else if (e.key === 'ArrowRight') {
                    lbIndex = (lbIndex + 1) % GALLERY.length;
                    renderLightbox();
                }
            });
        }
    };

    let heroTyped = false;
    let finalTyped = false;

    const initReveals = () => {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.classList.add('in-view');
                if (e.target.id === 'final-title' && !finalTyped) {
                    finalTyped = true;
                    const f = $('#final-type');
                    if (f) {
                        type(f, f.getAttribute('aria-label') || '', 34, () => {
                            const c = f.parentElement.querySelector('.caret');
                            if (c) c.style.display = 'none';
                        });
                    }
                }
                io.unobserve(e.target);
            });
        }, { threshold: 0.15 });
        $$('.reveal, .reveal-left, .reveal-right').forEach((el) => io.observe(el));
        const ft = $('#final-title');
        if (ft) io.observe(ft);
    };

    const initPreloader = () => {
        const preloader = $('#preloader');
        if (preloader) {
            document.body.classList.add('no-scroll');
            const hide = () => {
                preloader.classList.add('done');
                document.body.classList.remove('no-scroll');
                if (!heroTyped) {
                    heroTyped = true;
                    const tw = $('#typewriter');
                    if (tw) {
                        type(tw, tw.getAttribute('aria-label') || 'Eu, você e o Senhor!', 60, () => {
                            const c = tw.parentElement.querySelector('.caret');
                            if (c) c.style.display = 'none';
                        });
                    }
        }
        const lm = $('#letter-modal');
        if (lm) {
            const lmClose = $('#lm-close');
            if (lmClose) lmClose.addEventListener('click', closeLetterModal);
            lm.addEventListener('click', (e) => {
                if (e.target === lm) closeLetterModal();
            });
            document.addEventListener('keydown', (e) => {
                if (!lm.classList.contains('open')) return;
                if (e.key === 'Escape') closeLetterModal();
            });
        }
    };
            if (document.readyState === 'complete') {
                setTimeout(hide, 700);
            } else {
                window.addEventListener('load', () => setTimeout(hide, 700));
            }
        } else if (!heroTyped) {
            heroTyped = true;
            const tw = $('#typewriter');
            if (tw) type(tw, tw.getAttribute('aria-label') || 'Eu, você e o Senhor!');
        }
    };

    renderTimeline();
    renderGallery();
    renderLetters();
    renderReasons();
    tick();
    setInterval(tick, 1000);

    initStars();
    initHearts();
    initCursor();
    initParallax();
    initMusic();
    initUi();
    initReveals();
    initPreloader();
})();
