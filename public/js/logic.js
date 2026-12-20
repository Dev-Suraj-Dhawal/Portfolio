
const lazyBg = document.querySelectorAll(".lazy-bg");

const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.backgroundImage = `url(${entry.target.dataset.bg})`;
            entry.target.classList.add("fade-in");
            obs.unobserve(entry.target);
        }
    });
});

lazyBg.forEach(bg => observer.observe(bg));



let DATA = null;

async function loadData() {
    try {
        const response = await fetch('./portfolio-data.json');
        if (!response.ok) throw new Error('Failed to load data');
        DATA = await response.json();
    } catch (error) {
        console.error('Error loading data:', error);
        // Fallback inline data
        DATA = {
            name: "Suraj Dhawal",
            titles: ["Aspiring Software Developer", "Frontend Web Developer", "AI Enthusiast", "Passionate Learner"],
            email: "surajdhawal115@gmail.com",
            skills: {
                languages: [{ name: 'C', level: 80 }, { name: 'C++', level: 75 }, { name: 'Java', level: 70 }, { name: 'HTML/CSS', level: 85 }, { name: 'JavaScript', level: 78 }],
                tools: [{ name: 'Git & GitHub', level: 75 }, { name: 'Linux', level: 75 }, { name: 'Tailwind CSS', level: 70 }, { name: 'GSAP', level: 60 }],
                other: [{ name: 'Cybersecurity', level: 65 }, { name: 'AI & ML', level: 60 }, { name: 'Networking', level: 70 }]
            },
            projects: [
                {
                    id: 1,
                    title: 'IELTS Class Website',
                    icon: 'fa-solid fa-book-open',
                    tags: ['Web', 'HTML'],
                    desc: 'A dedicated website for IELTS classes and resources.',
                    thumb: 'https://placehold.co/600x400/223344/e2e8f0?text=IELTS',
                    link: 'https://github.com/Dev-Suraj-Dhawal/IELTS_Class_Website',
                    website: 'https://dev-suraj-dhawal.github.io/IELTS_Class_Website/',
                    tech: ['HTML', 'CSS']
                },
                {
                    id: 2,
                    title: 'AI Mood Quote Generator',
                    icon: 'fa-solid fa-robot',
                    tags: ['Web', 'AI', 'JavaScript'],
                    desc: 'An interactive, AI-powered motivational quote generator.',
                    thumb: 'https://placehold.co/600x400/445566/e2e8f0?text=AI+Quote+Generator',
                    link: 'https://github.com/Dev-Suraj-Dhawal/AI-Mood-Quote-Generator',
                    website: 'https://ai-mood-quote-generator.vercel.app/',
                    tech: ['JavaScript', 'HTML', 'CSS', 'AI']
                },
                {
                    id: 3,
                    title: 'Audio Visualizer',
                    icon: 'fa-solid fa-music',
                    tags: ['Web', 'JavaScript'],
                    desc: 'A glowing, animated real-time audio visualizer.',
                    thumb: 'https://placehold.co/600x400/556677/e2e8f0?text=Audio+Visualizer',
                    link: 'https://github.com/Dev-Suraj-Dhawal/audio-visualizer',
                    website: 'https://audio-visualizer-ruby.vercel.app/',
                    tech: ['JavaScript', 'HTML', 'CSS']
                },
                {
                    id: 4,
                    title: 'EMI WEB APP',
                    icon: 'fa-solid fa-calculator',
                    tags: ['Web', 'Tool', 'JavaScript'],
                    desc: 'A simple and clean EMI calculator web app.',
                    thumb: 'https://placehold.co/600x400/667788/e2e8f0?text=EMI+Web+App',
                    link: 'https://github.com/Dev-Suraj-Dhawal/EMI_WEB_APP',
                    website: 'https://emi-web-app-pied.vercel.app/',
                    tech: ['JavaScript', 'HTML', 'CSS']
                }
            ],
            experience: [
                {
                    title: 'Intern',
                    company: 'Nepal Telecom',
                    from: 'Jan 2024',
                    to: 'Apr 2024',
                    location: 'Lumbini, Nepal',
                    bullets: [
                        'Customer Relationship Management (CRM)',
                        'Computer Networking',
                        'On-site internship tasks and teamwork'
                    ]
                },
                {
                    title: 'Java Programming Intern',
                    company: 'Z1 Technology & Trade Pvt. Ltd.',
                    from: 'Sep 2024',
                    to: 'Mar 2025',
                    location: 'Bhairahawa, Nepal',
                    bullets: [
                        'Worked on software development projects focusing on Java programming and related technologies',
                        'Gained hands-on experience in real-world application development under the supervision of the technical team',
                        'Collaborated with professionals to strengthen backend logic, debugging, and code optimization skills'
                    ]
                }
            ],

            education: [{ school: 'Rupandehi Lilaram Neupane Secondary School', degree: 'Diploma in Computer Engineering (DCOM)', from: 'Feb 2020', to: 'Jan 2024', grade: '73.48%' }, { school: 'Little Paradise English Medium School', degree: 'SEE', grade: 'A' }],
            certs: [{ title: 'Google Cloud Skills Boost', issuer: 'Google', date: 'Jun 2024' }, { title: 'NET Aspire Introduction', issuer: 'STYAVA.DEV', date: 'Aug 2024' }, { title: 'Generative AI', issuer: 'Various', date: '2024' }]
        };
    }
}

document.addEventListener('DOMContentLoaded', async function () {
    await loadData();
    // new circular skill cirular one updated on 28/10/2025.
    // --- CIRCULAR SKILL RENDER FUNCTION (Final Pro Version) ---
    // --- CIRCULAR SKILL RENDER FUNCTION (Always Active + Floating Version) ---
    const renderList = (arr, containerId) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
    <div class="flex flex-wrap justify-center gap-6">
      ${arr
                .map(
                    (it) => `
          <div class="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center 
                      transition-all duration-300 transform scale-110 group">

              <!-- Circular Progress -->
              <svg class="absolute inset-0" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.1)" stroke-width="8" fill="none"></circle>
                  <circle cx="50" cy="50" r="45"
                      stroke="url(#grad-${(it.name || 'skill').replace(/\s+/g, '')})"
                      stroke-width="8" fill="none"
                      stroke-dasharray="283"
                      stroke-dashoffset="283"
                      stroke-linecap="round"
                      class="skill-ring"
                      data-level="${it.level}">
                  </circle>
                  <defs>
                      <linearGradient id="grad-${(it.name || 'skill').replace(/\s+/g, '')}" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#8b5cf6" />
                          <stop offset="100%" stop-color="#c084fc" />
                      </linearGradient>
                  </defs>
              </svg>

              <!-- Center Logo & Text -->
              <div class="z-10 flex flex-col items-center text-center drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">
                  <img src="${it.icon}" 
                      alt="${it.name}" 
                      loading="eager"
                      class="w-8 h-8 sm:w-10 sm:h-10 object-contain transform scale-110 animate-float">
                  <span class="text-xs sm:text-sm mt-1 text-violet-300">${it.name}</span>
              </div>
          </div>
      `
                )
                .join("")}
    </div>
  `;
    };

    const renderProjects = (tag = 'all') => {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;

        const filtered = (tag === 'all')
            ? DATA.projects
            : DATA.projects.filter(p => p.tags.some(t => t.toLowerCase() === tag));

        grid.innerHTML = filtered.map(p => {
            const techList = Array.isArray(p.tech) ? p.tech : [];
            const visibleTech = techList.slice(0, 3);
            const extraTechCount = techList.length - visibleTech.length;
            const primaryTag = Array.isArray(p.tags) && p.tags.length ? p.tags[0] : 'Project';

            return `
        <article class="doom-card group relative flex flex-col h-full rounded-2xl p-[1.5px] overflow-hidden bg-gradient-to-b from-cyan-400/25 via-slate-700/50 to-violet-400/25 transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_34px_-12px_rgba(3,8,22,0.85)] hover:shadow-[0_16px_40px_-10px_rgba(6,182,212,0.28)]"
                 style="--x: 50%; --y: 50%;">
            <!-- 21st.dev Cursor-Tracking Astronomic Aurora Outer Bezel -->
            <div class="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                 style="background: radial-gradient(300px circle at var(--x) var(--y), rgba(6, 182, 212, 0.9), rgba(167, 139, 250, 0.45) 42%, transparent 72%);"></div>

            <!-- Inner Midnight-Navy Shell (elevated from site #071026) -->
            <div class="relative z-10 flex flex-col h-full w-full rounded-[15px] bg-[#0B1734]/95 backdrop-blur-md overflow-hidden">
                <!-- Subtle Astronomic Starfield Texture -->
                <div class="pointer-events-none absolute inset-0 opacity-35 group-hover:opacity-65 transition-opacity duration-500"
                     style="background-image: radial-gradient(1px 1px at 18% 22%, rgba(103, 232, 249, 0.6) 50%, transparent 100%), radial-gradient(1px 1px at 78% 16%, rgba(196, 181, 253, 0.55) 50%, transparent 100%), radial-gradient(1.5px 1.5px at 88% 64%, rgba(6, 182, 212, 0.5) 50%, transparent 100%), radial-gradient(1px 1px at 32% 84%, rgba(226, 232, 240, 0.4) 50%, transparent 100%);"></div>

                <!-- Rotating Orbital Rings -->
                <div class="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full border border-dashed border-cyan-400/20 group-hover:border-cyan-400/40 animate-[spin_28s_linear_infinite] transition-colors">
                    <span class="absolute top-2 left-5 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
                </div>
                <div class="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full border border-violet-400/15"></div>

                <!-- 21st.dev Cursor-Tracking Inner Nebula Spotlight -->
                <div class="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                     style="background: radial-gradient(340px circle at var(--x) var(--y), rgba(6, 182, 212, 0.14), rgba(167, 139, 250, 0.06) 45%, transparent 65%);"></div>

                <!-- Card Header: Octagon Emblem + Title & Category -->
                <div class="relative z-10 p-3.5 sm:p-4 pb-0 flex items-center gap-3.5">
                    <!-- Octagon Outer Cyan-Violet Border -->
                    <div class="relative shrink-0 w-14 h-14 sm:w-16 sm:h-16 p-[1.5px] bg-gradient-to-br from-cyan-400/70 via-slate-500/50 to-violet-400/55 group-hover:from-cyan-300 group-hover:to-violet-400 transition-all duration-300 shadow-[0_0_16px_rgba(6,182,212,0.2)]"
                         style="clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);">
                        <!-- Octagon Inner Deep-Navy Well -->
                        <div class="w-full h-full bg-[#060E21] flex items-center justify-center overflow-hidden"
                             style="clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);">
                            ${p.thumb
                                ? `<img src="${p.thumb}" alt="${p.title}" loading="lazy" class="w-full h-full object-contain p-1.5 group-hover:scale-105 transition-transform duration-300"/>`
                                : `<i class="${p.icon} text-xl sm:text-2xl text-cyan-400 group-hover:text-cyan-300 transition-colors"></i>`
                            }
                        </div>
                    </div>

                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2 mb-1">
                            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                                <i class="${p.icon} text-[9px]"></i>
                                ${primaryTag}
                            </span>
                        </div>
                        <h4 class="text-sm sm:text-base font-bold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
                            ${p.title}
                        </h4>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="relative z-10 p-3.5 sm:p-4 pt-3 flex flex-col flex-1">
                    <p class="text-xs text-slate-300/85 leading-snug line-clamp-2">
                        ${p.desc}
                    </p>

                    <!-- Tech Stack Pills -->
                    ${visibleTech.length
                        ? `<div class="mt-2.5 flex flex-wrap gap-1">
                            ${visibleTech.map(t => `<span class="px-1.5 py-0.5 text-[10px] font-medium rounded bg-white/5 border border-white/10 text-slate-200">${t}</span>`).join('')}
                            ${extraTechCount > 0 ? `<span class="px-1.5 py-0.5 text-[10px] font-medium rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">+${extraTechCount}</span>` : ''}
                           </div>`
                        : ''
                    }

                    <!-- Action Footer -->
                    <div class="mt-auto pt-2.5 mt-3 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap">
                        <div class="flex items-center gap-1.5">
                            ${p.website
                                ? `<a href="${p.website}" target="_blank" rel="noopener noreferrer"
                                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gradient-to-r from-[#06b6d4] to-[#a78bfa] text-slate-950 font-bold text-xs hover:brightness-110 shadow-[0_0_12px_rgba(6,182,212,0.28)] transition">
                                      <span>Live Demo</span>
                                      <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                                   </a>`
                                : ''
                            }
                            ${p.link
                                ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository for ${p.title}"
                                      class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200 text-xs hover:border-cyan-400/40 hover:text-cyan-300 transition">
                                      <i class="fa-brands fa-github"></i>
                                      <span class="hidden sm:inline">Code</span>
                                   </a>`
                                : ''
                            }
                        </div>

                        <button data-id="${p.id}"
                            class="openProj inline-flex items-center gap-1 px-2 py-1 rounded-md border border-white/10 text-slate-300 text-xs hover:text-cyan-300 hover:border-cyan-400/45 hover:bg-cyan-500/10 transition cursor-pointer">
                            <span>Details</span>
                        </button>
                    </div>
                </div>
            </div>
        </article>
            `;
        }).join('');
    };

    const renderExperience = () => {
        const timelineEl = document.getElementById('timelineList');
        if (!timelineEl) return;
        timelineEl.innerHTML = DATA.experience.map(ex => `
                    <div class="relative pl-6">
                        <div class="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#a78bfa]"></div>
                        <div class="font-semibold text-wrap">${ex.title} — ${ex.company}</div>
                        <div class="text-sm text-slate-400 text-wrap">${ex.from} — ${ex.to} • ${ex.location}</div>
                        <ul class="mt-2 text-sm text-slate-300 list-disc list-inside">${ex.bullets.map(b => `<li class="text-wrap">${b}</li>`).join('')}</ul>
                    </div>
                `).join('');
    };

    const renderEducation = () => {
        const edEl = document.getElementById('educationList');
        if (!edEl) return;
        edEl.innerHTML = DATA.education.map(ed => `
                    <div class="mb-4">
                        <div class="font-semibold text-wrap">${ed.degree}</div>
                        <div class="text-sm text-slate-400 text-wrap">${ed.school}${ed.from ? ` • ${ed.from} — ${ed.to}` : ''}${ed.grade ? `<br/>Grade: ${ed.grade}` : ''}</div>
                    </div>
                `).join('');
    };


    // Education and Certification 
    // const renderCerts = () => {
    //     const certSlides = document.getElementById('certSlides');
    //     if (!certSlides) return;
    //     certSlides.innerHTML = DATA.certs.map(c => `
    //                 <div class="swiper-slide glass p-4 rounded-lg">
    //                     <div class="font-semibold text-wrap">${c.title}</div>
    //                     <div class="text-sm text-slate-400 text-wrap">${c.issuer} • ${c.date}</div>
    //                 </div>
    //             `).join('');
    //     try {
    //         new Swiper('.myCertsSwiper', {
    //             slidesPerView: 1,
    //             spaceBetween: 12,
    //             autoplay: {
    //                 delay: 5000,
    //                 disableOnInteraction: false
    //             },
    //             breakpoints: { 640: { slidesPerView: 2 } }
    //         });
    //     } catch (e) { console.warn('Swiper init failed', e); }
    // };

    // --- INITIALIZE APP CONTENT ---
    const initApp = () => {
        document.getElementById('emailText').textContent = DATA.email;

        // Title rotator
        let titleIndex = 0;
        const titleEl = document.getElementById('rotTitle');
        setInterval(() => {
            titleIndex = (titleIndex + 1) % DATA.titles.length;
            if (titleEl) titleEl.textContent = DATA.titles[titleIndex];
        }, 3000);

        // Skills
        renderList(DATA.skills.languages, 'langList');
        renderList(DATA.skills.tools, 'toolsList');
        renderList(DATA.skills.other, 'otherList');

        // Projects
        const filtersEl = document.getElementById('projectFilters');
        const allTags = ['All', ...new Set(DATA.projects.flatMap(p => p.tags))];
        if (filtersEl) {
            filtersEl.innerHTML = allTags.map((tag, idx) => `
                <button data-tag="${tag.toLowerCase()}"
                    class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer border ${idx === 0
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.22)]'
                        : 'bg-[#0B1734]/85 border-white/10 text-slate-300 hover:border-cyan-400/35 hover:text-white'}">
                    ${tag}
                </button>`).join('');
        }
        renderProjects('all');

        // Experience Timeline
        renderExperience();

        // Education
        renderEducation();

        // Certs Swiper
        renderCerts();
    };

    // --- INITIALIZE ANIMATIONS ---
    const initAnimations = () => {
        // Hero Canvas Particles
        const canvas = document.getElementById('heroCanvas');
        const ctx = canvas ? canvas.getContext('2d') : null;
        if (!ctx) return;

        // Adaptive low-end / reduced-motion detection
        const isLowEnd = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return;

        let mouse = { x: null, y: null, radiusSq: 10000 };
        window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

        let particles = [], rafId = null, visible = true;
        const count = (isLowEnd || window.innerWidth < 640) ? 18 : 38;
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = document.getElementById('hero').offsetHeight;
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                r: Math.random() * 2 + 0.8
            }));
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        const drawParticles = () => {
            if (!visible || document.hidden) { rafId = null; return; }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                if (mouse.x !== null) {
                    const dx = mouse.x - p.x, dy = mouse.y - p.y;
                    if (dx * dx + dy * dy < mouse.radiusSq) { p.x -= dx / 20; p.y -= dy / 20; }
                }
                p.x = (p.x + p.vx + canvas.width) % canvas.width;
                p.y = (p.y + p.vy + canvas.height) % canvas.height;
                ctx.beginPath();
                ctx.fillStyle = 'rgba(120,90,255,0.9)';
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i], b = particles[j];
                    const dSq = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
                    if (dSq < 12100) {
                        const d = Math.sqrt(dSq);
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(6,182,212,${0.12 - d / 900})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }
            rafId = requestAnimationFrame(drawParticles);
        };
        const kickHero = () => { if (visible && !document.hidden && !rafId) rafId = requestAnimationFrame(drawParticles); };
        document.addEventListener('visibilitychange', kickHero);
        new IntersectionObserver(([e]) => { visible = e.isIntersecting; kickHero(); }).observe(canvas);
        kickHero();

        if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            // Animate circular skill rings dynamically
            const animateSkills = () => {
                document.querySelectorAll('.skill-ring').forEach(ring => {
                    const level = ring.dataset.level;
                    const circumference = 283;
                    const offset = circumference - (circumference * level) / 100;

                    gsap.fromTo(
                        ring,
                        { strokeDashoffset: circumference },
                        {
                            strokeDashoffset: offset,
                            duration: 1.5,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: ring,
                                start: 'top 85%',
                                toggleActions: 'play none none reverse', // ensures scroll triggers animation
                                // markers: true // optional: to debug
                            }
                        }
                    );
                });

                // Refresh ScrollTrigger to detect new elements
                ScrollTrigger.refresh();
            };

            // Call this after your renderList has completed
            animateSkills();

            // Smooth fade-in for sections
            gsap.from('main section', {
                opacity: 0,
                y: 30,
                stagger: 0.15,
                duration: 0.9,
                scrollTrigger: { trigger: 'main', start: 'top 80%' }
            });
        }
    };

    //  Footer Styles 

    // Footer Particle/Nebula Canvas (viewport-aware & low-end optimized)
    const canvas = document.getElementById('footerCanvas');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ctx = canvas.getContext('2d');
        const lowEnd = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
        const count = (lowEnd || window.innerWidth < 640) ? 16 : 34;
        let particles = [], w = 0, h = 0, rafId = null, inView = false;

        const initCanvas = () => {
            w = canvas.width = canvas.offsetWidth;
            h = canvas.height = canvas.offsetHeight;
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + 1,
                dx: (Math.random() - 0.5) * 0.3, dy: (Math.random() - 0.5) * 0.3,
                alpha: Math.random() * 0.5 + 0.2,
                color: `hsla(${Math.random() * 360}, 70%, 60%, 0.6)`
            }));
        };
        const draw = () => {
            if (!inView || document.hidden) { rafId = null; return; }
            ctx.clearRect(0, 0, w, h);
            for (const p of particles) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
                p.x += p.dx; p.y += p.dy;
                if (p.x < 0 || p.x > w) p.dx *= -1;
                if (p.y < 0 || p.y > h) p.dy *= -1;
            }
            rafId = requestAnimationFrame(draw);
        };
        const kick = () => { if (inView && !document.hidden && !rafId) rafId = requestAnimationFrame(draw); };
        initCanvas();
        window.addEventListener('resize', initCanvas, { passive: true });
        document.addEventListener('visibilitychange', kick);
        new IntersectionObserver(([e]) => { inView = e.isIntersecting; kick(); }).observe(canvas);
    }


    // ... (All code above initEventListeners remains the same) ...



    // --- EVENT LISTENERS ---

    const initEventListeners = () => {

        // Single-page navigation: Show only clicked section, hide others

        const navLinks = document.querySelectorAll('a[href^="#"]');

        navLinks.forEach(link => {

            link.addEventListener('click', (e) => {



                // ⭐ FIX APPLIED HERE: Do not prevent default for the project modal link.

                if (link.id === 'modalLink' && link.getAttribute('href') !== '#') {

                    return; // Let the browser handle the navigation to the GitHub/Website URL

                }



                e.preventDefault();

                const targetId = link.getAttribute('href').substring(1);

                const targetSection = document.getElementById(targetId);

                if (targetSection) {

                    // Hide all sections

                    document.querySelectorAll('main section').forEach(section => {

                        section.classList.remove('active');

                    });

                    // Show target section

                    targetSection.classList.add('active');

                    // Smooth scroll to section

                    targetSection.scrollIntoView({ behavior: 'smooth' });

                }

            });

        });



        // Mobile Menu

        const mobileMenu = document.getElementById('mobileMenu');

        document.getElementById('mobileMenuBtn').addEventListener('click', () => mobileMenu.classList.remove('hidden'));

        document.getElementById('closeMobileMenuBtn').addEventListener('click', () => mobileMenu.classList.add('hidden'));



        // Project Filtering

        document.getElementById('projectFilters').addEventListener('click', e => {
            const btn = e.target.closest('button[data-tag]');
            if (!btn) return;
            document.querySelectorAll('#projectFilters button').forEach(b => {
                b.className = 'px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer border bg-[#0B1734]/85 border-white/10 text-slate-300 hover:border-cyan-400/35 hover:text-white';
            });
            btn.className = 'px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer border bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.22)]';
            renderProjects(btn.dataset.tag);
        });

        // 21st.dev Cursor-Tracking Spotlight Glow on Doomsday Cards
        document.getElementById('projectsGrid').addEventListener('mousemove', e => {
            const card = e.target.closest('.doom-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });

        // Doctor Doom Mask Profile Vault Toggle
        const doomVault = document.getElementById('doomProfileVault');
        const doomVaultBtn = document.getElementById('doomVaultBtn');
        const doomMaskTrigger = document.getElementById('doomMaskTrigger');
        const doomVaultLabel = document.getElementById('doomVaultLabel');
        const doomVaultIcon = document.getElementById('doomVaultIcon');
        const doomShockwave = document.getElementById('doomShockwave');
        const doomEyes = doomMaskTrigger ? doomMaskTrigger.querySelectorAll('.doom-eye-bloom') : [];

        // Subtle Synthesized Metallic Unlatch + Low Hum (Web Audio API)
        const playDoomSfx = (opening) => {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx) return;
                const ctx = new AudioCtx();
                const now = ctx.currentTime;

                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(opening ? 130 : 210, now);
                osc.frequency.exponentialRampToValueAtTime(opening ? 48 : 92, now + 0.38);

                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.45);
                osc.onended = () => ctx.close();
            } catch (_) {
                // Ignore audio errors if blocked
            }
        };

        const toggleDoomVault = () => {
            if (!doomVault || !doomVaultBtn) return;
            const isOpen = doomVault.getAttribute('data-open') === 'true';
            const nextState = !isOpen;
            doomVault.setAttribute('data-open', String(nextState));
            doomVaultBtn.setAttribute('aria-expanded', String(nextState));
            playDoomSfx(nextState);

            doomVault.classList.remove('is-shaking');
            void doomVault.offsetWidth;
            doomVault.classList.add('is-shaking');

            if (doomShockwave) {
                doomShockwave.classList.remove('is-bursting');
                void doomShockwave.offsetWidth;
                doomShockwave.classList.add('is-bursting');
            }
            if (doomVaultLabel) {
                doomVaultLabel.textContent = nextState ? 'Seal Mask' : 'Reveal Profile';
            }
            if (doomVaultIcon) {
                doomVaultIcon.className = nextState
                    ? 'fa-solid fa-shield-halved text-emerald-300 text-sm'
                    : 'fa-solid fa-mask text-emerald-300 text-sm';
            }
        };

        doomVaultBtn?.addEventListener('click', toggleDoomVault);
        doomMaskTrigger?.addEventListener('click', toggleDoomVault);

        // Real-Time 3D Perspective Tilt, Eye-Tracking & Specular Glare on Doom Mask
        doomMaskTrigger?.addEventListener('mousemove', e => {
            const rect = doomMaskTrigger.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - py) * 18;
            const ry = (px - 0.5) * 18;
            const ex = (px - 0.5) * 8;
            const ey = (py - 0.5) * 6;
            doomMaskTrigger.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
            doomMaskTrigger.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
            doomMaskTrigger.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
            doomMaskTrigger.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
            doomEyes.forEach(eye => {
                eye.style.setProperty('--ex', `${ex.toFixed(1)}px`);
                eye.style.setProperty('--ey', `${ey.toFixed(1)}px`);
            });
        });

        doomMaskTrigger?.addEventListener('mouseleave', () => {
            doomMaskTrigger.style.setProperty('--rx', '0deg');
            doomMaskTrigger.style.setProperty('--ry', '0deg');
            doomMaskTrigger.style.setProperty('--gx', '50%');
            doomMaskTrigger.style.setProperty('--gy', '50%');
            doomEyes.forEach(eye => {
                eye.style.setProperty('--ex', '0px');
                eye.style.setProperty('--ey', '0px');
            });
        });



        // Project Modal

        const modal = document.getElementById('projModal');

        document.getElementById('projectsGrid').addEventListener('click', e => {

            const btn = e.target.closest('.openProj');

            if (btn) {

                const p = DATA.projects.find(x => String(x.id) === btn.dataset.id);

                if (p) {

                    document.getElementById('modalTitle').textContent = p.title;

                    document.getElementById('modalDesc').textContent = p.desc;

                    document.getElementById('modalTech').innerHTML = (p.tech || []).map(t => `<span class="px-2 py-1 rounded-md border border-white/10 text-sm">${t}</span>`).join('');

                    // Inside your if (p) block

                    // ... other code ...



                    const linkElement = document.getElementById('modalLink');
                    const rawUrl = p.website || p.link || '#';
                    let safeUrl = '#';
                    try {
                        const parsed = new URL(rawUrl, window.location.origin);
                        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') safeUrl = parsed.href;
                    } catch (_) {
                        safeUrl = '#';
                    }
                    linkElement.href = safeUrl;
                    linkElement.setAttribute('target', '_blank');
                    linkElement.setAttribute('rel', 'noopener noreferrer');

                    modal.classList.remove('hidden');

                    modal.style.display = 'flex';

                }

            }

        });

        const closeModal = () => {

            modal.classList.add('hidden');

            modal.style.display = 'none';

        };

        document.getElementById('closeModal').addEventListener('click', closeModal);

        modal.addEventListener('click', e => {

            if (e.target === modal) closeModal();

        });

        document.addEventListener('keydown', e => {

            if (e.key === 'Escape') closeModal();

        });



        // Contact Form & Copy Email

        document.getElementById('copyEmail').addEventListener('click', e => {

            navigator.clipboard.writeText(DATA.email).then(() => {

                e.target.textContent = 'Copied!';

                setTimeout(() => {

                    e.target.textContent = 'Copy Email';

                }, 2000);

            });

        });



        // FIXED: Contact Form submission to your local server

        // document.getElementById('contactForm').addEventListener('submit', async e => {

        //Contact Form - Works in development and production added a form validation 

        const contactForm = document.getElementById('contactForm');

        if (contactForm) {
            const inputs = {
                name: document.getElementById('inputName'),
                email: document.getElementById('inputEmail'),
                message: document.getElementById('inputMessage')
            };
            const errors = {
                name: document.getElementById('errName'),
                email: document.getElementById('errEmail'),
                message: document.getElementById('errMessage')
            };

            const msgEl = document.getElementById('formMsg');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn ? submitBtn.textContent : 'Send';

            // --- HELPER FUNCTIONS FOR DYNAMIC UI ---
            const showError = (field, msg) => {
                errors[field].textContent = msg;
                errors[field].classList.remove('hidden');
                // Changes border and focus ring to red
                inputs[field].classList.remove('border-white/10', 'focus:ring-cyan-400');
                inputs[field].classList.add('border-red-400', 'focus:ring-red-400');
            };

            const clearError = (field) => {
                errors[field].textContent = '';
                errors[field].classList.add('hidden');
                // Reverts back to standard styling
                inputs[field].classList.remove('border-red-400', 'focus:ring-red-400');
                inputs[field].classList.add('border-white/10', 'focus:ring-cyan-400');
            };

            // --- REAL-TIME VALIDATORS ---
            const validateName = () => {
                const val = inputs.name.value;
                // Check for numbers dynamically while typing
                if (/\d/.test(val)) {
                    showError('name', 'Numbers not allowed. E.g., Suraj Dhawal');
                    return false;
                } else if (val.length > 0 && !/^[a-zA-Z\s-]+$/.test(val)) {
                    showError('name', 'Special characters not allowed. E.g., Suraj Dhawal');
                    return false;
                }
                clearError('name');
                return true;
            };

            const validateEmail = () => {
                const val = inputs.email.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                // Only show invalid format error if they have typed something
                if (val.length > 0 && !emailRegex.test(val)) {
                    showError('email', 'Please enter a valid format. E.g., hello@example.com');
                    return false;
                }
                clearError('email');
                return true;
            };

            const validateMessage = () => {
                const val = inputs.message.value.trim();
                if (val.length > 0 && val.length < 10) {
                    showError('message', `Too short! Keep typing... (${val.length}/10 chars)`);
                    return false;
                }
                clearError('message');
                return true;
            };

            // --- ATTACH "MOUSE ACTIVE" / TYPING EVENTS ---
            // 'input' fires every time a keystroke happens
            inputs.name.addEventListener('input', validateName);
            inputs.email.addEventListener('input', validateEmail);
            inputs.message.addEventListener('input', validateMessage);

            // 'blur' fires when the user clicks away from the input
            inputs.name.addEventListener('blur', () => {
                if (!inputs.name.value.trim()) showError('name', 'Name is required.');
            });
            inputs.email.addEventListener('blur', () => {
                if (!inputs.email.value.trim()) showError('email', 'Email is required.');
            });
            inputs.message.addEventListener('blur', () => {
                if (!inputs.message.value.trim()) showError('message', 'Message is required.');
            });

            // --- FINAL SUBMIT CHECK ---
            contactForm.addEventListener('submit', async e => {
                e.preventDefault();

                // Run all checks one last time
                const isNameValid = validateName() && inputs.name.value.trim() !== '';
                const isEmailValid = validateEmail() && inputs.email.value.trim() !== '';
                const isMessageValid = validateMessage() && inputs.message.value.trim() !== '';

                // Catch empty fields on submit
                if (!isNameValid) showError('name', 'Please provide a valid name. E.g., Suraj Dhawal');
                if (!isEmailValid) showError('email', 'Please provide a valid email. E.g., hello@example.com');
                if (!isMessageValid) showError('message', 'Message must be at least 10 characters.');

                if (!isNameValid || !isEmailValid || !isMessageValid) {
                    msgEl.textContent = 'Please fill all the required field.';
                    msgEl.className = 'text-sm text-red-400 mt-2';
                    return;
                }

                // --- PREPARE FOR SUBMISSION ---
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                }
                msgEl.textContent = 'Sending...';
                msgEl.className = 'text-sm text-slate-300 mt-2';

                try {
                    const sanitizedPayload = {
                        name: inputs.name.value.trim(),
                        email: inputs.email.value.trim(),
                        message: inputs.message.value.trim()
                    };

                    const response = await fetch('/save', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify(sanitizedPayload),
                    });

                    const result = await response.json();

                    if (response.ok) {
                        msgEl.textContent = `✅ Thanks, ${sanitizedPayload.name}! ${result.message || 'Your message has been sent.'}`;
                        msgEl.className = 'text-sm text-green-400 mt-2';
                        contactForm.reset();
                    } else {
                        throw new Error(result.message || 'Server error');
                    }
                } catch (error) {
                    console.error('Form error:', error);
                    msgEl.textContent = '❌ Failed to send. Please try again or email directly.';
                    msgEl.className = 'text-sm text-red-400 mt-2';
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                    }
                    setTimeout(() => {
                        msgEl.textContent = '';
                        msgEl.className = 'text-sm min-h-[20px]';
                    }, 6000);
                }
            });
        }
    };

    // --- RUN EVERYTHING ---

    initApp();

    initAnimations();

    initEventListeners();

});