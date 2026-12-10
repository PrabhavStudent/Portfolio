(() => {
    const EMAIL = 'chaudharyprabhav01@gmail.com';
    const PHONE = '+919719201111';

    // Subtle floating crimson particles
    function initParticles() {
        const container = document.getElementById('particles');
        if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        for (let i = 0; i < 28; i++) {
            const dot = document.createElement('span');
            dot.className = 'particle';
            dot.style.left = `${Math.random() * 100}%`;
            dot.style.animationDelay = `${Math.random() * 14}s`;
            dot.style.animationDuration = `${12 + Math.random() * 10}s`;
            container.appendChild(dot);
        }
    }

    // Scroll progress & sticky header
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const navLinksAll = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function onScroll() {
        const y = window.scrollY;
        if (navbar) {
            navbar.classList.toggle('scrolled', y > 40);
        }
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
            scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        }

        let currentId = '';
        sections.forEach(sec => {
            if (y >= sec.offsetTop - 150) {
                currentId = sec.id;
            }
        });
        navLinksAll.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Reveal sections on scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Role rotator
    const roles = [
        'AI/ML & Full-Stack Systems Engineer',
        'Explainable AI & Healthcare ML Engineer',
        'Federated Learning & PyTorch Builder',
        'FastAPI, React & Cloud Engineer'
    ];
    const typedRoleEl = document.getElementById('typedRole');
    let roleIdx = 0;
    if (typedRoleEl) {
        setInterval(() => {
            roleIdx = (roleIdx + 1) % roles.length;
            typedRoleEl.style.opacity = '0';
            setTimeout(() => {
                typedRoleEl.textContent = roles[roleIdx];
                typedRoleEl.style.opacity = '1';
            }, 220);
        }, 3800);
        typedRoleEl.style.transition = 'opacity 0.22s ease';
    }

    // Toast helper & clipboard copy
    const toastEl = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    async function copyText(val) {
        try {
            await navigator.clipboard.writeText(val);
            showToast(`Copied: ${val}`);
        } catch {
            showToast(val);
        }
    }

    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
    });

    // Project category filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const cats = card.getAttribute('data-category') || '';
                const show = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden-card', !show);
            });
        });
    });

    // Quick Direct Dispatch Form (Gmail + Mailto)
    const quickForm = document.getElementById('quickMailForm');
    const sendMailtoBtn = document.getElementById('sendMailtoBtn');

    function getDraftFields() {
        const subject = (document.getElementById('msgSubject')?.value || '').trim() || 'Connecting from your Portfolio';
        const body = (document.getElementById('msgBody')?.value || '').trim() || 'Hi Prabhav,';
        return { subject, body };
    }

    if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const { subject, body } = getDraftFields();
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            showToast('Opening Gmail compose...');
        });
    }

    if (sendMailtoBtn) {
        sendMailtoBtn.addEventListener('click', () => {
            const { subject, body } = getDraftFields();
            window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }

    // Command Palette (Ctrl+K / Cmd+K)
    const cmdModal = document.getElementById('cmdModal');
    const cmdTrigger = document.getElementById('cmdTrigger');
    const cmdInput = document.getElementById('cmdInput');
    const cmdList = document.getElementById('cmdList');

    function closeCmd() {
        if (cmdModal) cmdModal.hidden = true;
    }

    const commands = [
        { label: 'Compose Direct Gmail to Prabhav', hint: 'Gmail', action: () => window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`, '_blank', 'noopener,noreferrer') },
        { label: 'Open Default Mail App (mailto:)', hint: EMAIL, action: () => { window.location.href = `mailto:${EMAIL}`; } },
        { label: 'Copy Email Address', hint: 'Clipboard', action: () => copyText(EMAIL) },
        { label: 'Call Mobile Directly (+91 9719201111)', hint: 'tel:', action: () => { window.location.href = `tel:${PHONE}`; } },
        { label: 'Message on WhatsApp', hint: 'WhatsApp', action: () => window.open('https://wa.me/919719201111', '_blank', 'noopener,noreferrer') },
        { label: 'Copy Mobile Number', hint: 'Clipboard', action: () => copyText(PHONE) },
        { label: 'Jump to Research & Projects', hint: '#projects', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Jump to Verified Certifications', hint: '#certifications', action: () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Open GitHub (PrabhavStudent)', hint: 'External', action: () => window.open('https://github.com/PrabhavStudent', '_blank', 'noopener,noreferrer') },
        { label: 'Open LinkedIn (prabhav-nirwal)', hint: 'External', action: () => window.open('https://www.linkedin.com/in/prabhav-nirwal/', '_blank', 'noopener,noreferrer') },
        { label: 'Open LeetCode (code_master_31)', hint: 'External', action: () => window.open('https://leetcode.com/u/code_master_31/', '_blank', 'noopener,noreferrer') },
        { label: 'Open CareerPath AI Live App', hint: 'Netlify', action: () => window.open('https://careerpath-ai-official.netlify.app', '_blank', 'noopener,noreferrer') }
    ];

    function renderCommands(query = '') {
        if (!cmdList) return;
        const q = query.trim().toLowerCase();
        const matches = commands.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
        cmdList.innerHTML = '';
        matches.forEach(item => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cmd-item';
            btn.innerHTML = `<span>${item.label}</span><span>${item.hint}</span>`;
            btn.addEventListener('click', () => {
                closeCmd();
                item.action();
            });
            li.appendChild(btn);
            cmdList.appendChild(li);
        });
    }

    function openCmd() {
        if (!cmdModal) return;
        cmdModal.hidden = false;
        renderCommands('');
        if (cmdInput) {
            cmdInput.value = '';
            setTimeout(() => cmdInput.focus(), 20);
        }
    }

    if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
    if (cmdInput) cmdInput.addEventListener('input', (e) => renderCommands(e.target.value));
    if (cmdModal) {
        cmdModal.addEventListener('click', (e) => {
            if (e.target === cmdModal) closeCmd();
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdModal && !cmdModal.hidden) closeCmd();
            else openCmd();
        } else if (e.key === 'Escape') {
            closeCmd();
        }
    });

    initParticles();
})();
