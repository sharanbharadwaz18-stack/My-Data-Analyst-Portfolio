/* ==========================================================================
   Data Analyst Portfolio - Core JavaScript (app.js)
   Top Navbar Navigation Layout
   ========================================================================== */

// --- Portfolio Data Store ---
const portfolioData = {
    profile: {
        name: "Gudimella Sharan Bharadwaz",
        role: "Aspiring Data Analyst | B.Tech Data Science",
        college: "B.Tech in Data Science & Engineering",
        gradYear: "2027",
        badge: "Enthusiastic Data Analyst | B.Tech Data Science",
        bio: "Enthusiastic Data Analyst with a strong background in Data Science, specializing in Python, SQL, Power BI, and Exploratory Data Analysis. Skilled at transforming raw multi-dimensional datasets into high-impact interactive dashboards, customer behavior insights, and data-driven recommendations.",
        email: "sharanbharadwaz18@gmail.com",
        location: "Tirupati, India",
        linkedin: "https://www.linkedin.com/in/gudimella-sharan-bharadwaz-71788634a/",
        github: "https://github.com/sharanbharadwaz18-stack",
        stats: {
            projects: "3",
            rowsAnalyzed: "75k+",
            modelAccuracy: "95%"
        }
    },

    skills: [
        { name: "SQL (Database Querying)", category: "languages", icon: "database", level: 92, desc: "Complex Queries, Joins, Aggregations, Subqueries & Filtering" },
        { name: "Python for Data Analysis", category: "languages", icon: "code-2", level: 90, desc: "Data Processing, Scripting, Automation & Analytics Pipelines" },
        { name: "Power BI", category: "viz", icon: "bar-chart-3", level: 92, desc: "Interactive Sports & Business Dashboards, DAX, Data Modeling" },
        { name: "Microsoft Excel", category: "viz", icon: "table", level: 88, desc: "Advanced Pivot Tables, VLOOKUP/XLOOKUP, Conditional Formatting" },
        { name: "Pandas", category: "libraries", icon: "file-spreadsheet", level: 92, desc: "Data Cleaning, Transformation, Merging & GroupBy Operations" },
        { name: "NumPy", category: "libraries", icon: "binary", level: 85, desc: "Vectorized Operations, Numerical Computing & Multi-dimensional Arrays" },
        { name: "Matplotlib & Seaborn", category: "libraries", icon: "pie-chart", level: 88, desc: "Statistical Visualizations, Heatmaps, Trend Line Charts & Histograms" },
        { name: "Exploratory Data Analysis (EDA)", category: "concepts", icon: "search", level: 94, desc: "Data Quality Audits, Outlier Detection & Pattern Recognition" },
        { name: "Business Intelligence & Storytelling", category: "concepts", icon: "presentation", level: 90, desc: "Converting Complex Trends into Executive Decision Dashboards" }
    ],

    projects: [
        {
            id: "project-1",
            title: "IPL 2026 Performance & Match Analytics Dashboard",
            category: "powerbi",
            categoryLabel: "Power BI & Analytics",
            shortDesc: "Designed a comprehensive Power BI interactive dashboard evaluating IPL team performances, player strike rates, boundary percentages, and match-winning factors.",
            impact: "Uncovered key player impact metrics and death-over scoring efficiency across matches",
            tech: ["Power BI", "DAX", "Excel", "Data Modeling"],
            github: "https://github.com/sharanbharadwaz18-stack/IPL-2026-Analysis-Dashboard",
            demo: "#",
            fullDetails: {
                problem: "Cricket analysts and sports enthusiasts require quick interactive visual breakdowns of IPL player statistics, match venue advantages, and team run rate dynamics.",
                approach: "Extracted and structured multi-season IPL match datasets. Formulated DAX measures for strike rate variations, bowling economy, and boundary percentages across powerplays.",
                keyInsights: [
                    "Highlighted that teams chasing targets under 170 runs at specific venues had a 68% win probability.",
                    "Built custom drill-through pages for individual player head-to-head performance analysis.",
                    "Optimized Power BI data model for instant filtering by Team, Season, and Player Role."
                ]
            }
        },
        {
            id: "project-2",
            title: "Customer Shopping Behaviour & Purchase Analysis",
            category: "python",
            categoryLabel: "Python & EDA",
            shortDesc: "End-to-end Python EDA on consumer shopping trends, purchase frequency, payment preference distribution, and category revenue drivers.",
            impact: "Identified top 20% high-value customer demographics and cross-selling segments",
            tech: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib"],
            github: "https://github.com/sharanbharadwaz18-stack/Customer_Shopping_Behaviour_Analysis",
            demo: "#",
            fullDetails: {
                problem: "Retail managers needed actionable insights into what factors drive customer purchase value, subscription retention, and seasonal spending variance.",
                approach: "Utilized Pandas for data cleaning, handling missing values, and binning customer ages. Created correlation heatmaps and violin plots in Seaborn.",
                keyInsights: [
                    "Customers utilizing promo codes exhibited a 34% higher average order value (AOV).",
                    "Clothing and Electronics emerged as the primary revenue contributors during holiday quarters.",
                    "Provided strategic discount bundling recommendations for low-frequency shoppers."
                ]
            }
        },
        {
            id: "project-3",
            title: "YouTube Content Trends & Engagement Analysis",
            category: "sql",
            categoryLabel: "SQL & Analytics",
            shortDesc: "Analyzed YouTube video metrics, engagement rates (likes, comments per view), and viral video characteristics across diverse categories.",
            impact: "Identified optimal video duration and title tag patterns for 2.5x higher engagement",
            tech: ["SQL", "Python", "Pandas", "Matplotlib", "Data Visualization"],
            github: "https://github.com/sharanbharadwaz18-stack/YouTube-Data-Analysis",
            demo: "#",
            fullDetails: {
                problem: "Content creators struggle to pinpoint exact data drivers behind video virality, viewer retention, and subscriber conversion rates.",
                approach: "Executed analytical SQL queries with GROUP BY and aggregate functions to segment videos by category, publish time, and tag frequency.",
                keyInsights: [
                    "Videos with 8–12 minute durations achieved the highest like-to-view engagement ratio.",
                    "Entertainment and Tech categories demonstrated the strongest comment engagement velocity within the first 24 hours.",
                    "Formulated actionable content publishing recommendations based on historical view trajectories."
                ]
            }
        }
    ],

    education: [
        {
            degree: "B.Tech in Data Science & Engineering",
            institution: "Tirupati, India",
            period: "2023 - 2027 (Present - 4th Year)",
            details: "Specializing in Data Science & Analytics. Core Coursework: Database Management Systems (DBMS), Data Analysis using Python, Data Visualization, Exploratory Data Analysis, Probability & Statistics."
        },
        {
            degree: "Intermediate (Senior Secondary / 12th Grade)",
            institution: "Viswasai Educational Society",
            period: "Passed Out: 2023",
            details: "Focused on Mathematics, Physics, and Chemistry (MPC). Secured Marks: 873 / 1000."
        },
        {
            degree: "High School (10th Grade / SSC)",
            institution: "Sri G.V.S. Sankhariah Memorial English Medium High School",
            period: "Passed Out: 2021",
            details: "Graduated with perfect academic distinction. Grade Points: 10 / 10 GPA."
        }
    ],

    certifications: [
        { title: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera", icon: "award" }
    ]
};

// --- Multi-Page View Hash Routing Engine ---
function handleRouting() {
    let hash = window.location.hash.replace('#', '').toLowerCase();
    if (!hash || hash === 'hero') hash = 'home';

    const validPages = ['home', 'skills', 'projects', 'education', 'contact'];
    const activePage = validPages.includes(hash) ? hash : 'home';

    // Hide all page views and show target view
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });

    const targetView = document.getElementById(`page-${activePage}`);
    if (targetView) {
        targetView.classList.add('active');
    }

    // Update active state in Navigation Links
    document.querySelectorAll('#main-nav-links .nav-item').forEach(link => {
        const linkPage = link.getAttribute('data-page') || link.getAttribute('href').replace('#', '');
        if (linkPage === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Re-initialize Lucide icons if any view rendered new elements
    if (window.lucide) {
        lucide.createIcons();
    }

    // Smooth scroll to top when changing page view
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- DOM Content Loaded ---
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons();
    }

    initBackgroundCanvas();
    renderProfileInfo();
    renderSkills('all');
    renderProjects('all');
    renderEducation();
    setupEventListeners();

    // Initial page route handling
    handleRouting();
});

window.addEventListener('hashchange', handleRouting);

// --- Background Particle Canvas ---
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(width / 25, 45);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - dist / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#3b82f6';
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// --- Render Profile Info Across Page ---
function renderProfileInfo() {
    const p = portfolioData.profile;

    document.title = `${p.name} | Data Analyst Portfolio`;
    setElementText('hero-badge', p.badge);
    setElementText('hero-bio', p.bio);
    setElementText('stat-projects', p.stats.projects);
    setElementText('stat-sql', p.stats.rowsAnalyzed);
    setElementText('stat-accuracy', p.stats.accuracy);
    setElementText('contact-email', p.email);
    setElementText('contact-location', p.location);
    setElementText('contact-degree', p.college);
    setElementText('footer-name', p.name);

    // Social Links
    const linkLinkedin = document.getElementById('link-linkedin');
    if (linkLinkedin) linkLinkedin.href = p.linkedin;
    const linkGithub = document.getElementById('link-github');
    if (linkGithub) linkGithub.href = p.github;
    const linkEmail = document.getElementById('link-email');
    if (linkEmail) linkEmail.href = `mailto:${p.email}`;
    const contactEmailEl = document.getElementById('contact-email');
    if (contactEmailEl) contactEmailEl.href = `mailto:${p.email}`;
    const btnLinkedinContact = document.getElementById('btn-linkedin-contact');
    if (btnLinkedinContact) btnLinkedinContact.href = p.linkedin;
    const btnGithubContact = document.getElementById('btn-github-contact');
    if (btnGithubContact) btnGithubContact.href = p.github;

    // Customizer drawer prefill
    setInputValue('edit-name', p.name);
    setInputValue('edit-role', p.role);
    setInputValue('edit-college', p.college);
    setInputValue('edit-grad-year', p.gradYear);
    setInputValue('edit-bio', p.bio);
    setInputValue('edit-email', p.email);
    setInputValue('edit-linkedin', p.linkedin);
    setInputValue('edit-github', p.github);
}

// --- Render Skills Grid ---
function renderSkills(category = 'all') {
    const container = document.getElementById('skills-container');
    if (!container) return;

    const filtered = category === 'all'
        ? portfolioData.skills
        : portfolioData.skills.filter(s => s.category === category);

    container.innerHTML = filtered.map(skill => `
        <div class="glass-card skill-card">
            <div>
                <div class="skill-header">
                    <div class="skill-icon-box">
                        <i data-lucide="${skill.icon}"></i>
                    </div>
                    <div>
                        <div class="skill-name">${skill.name}</div>
                    </div>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-dim);">${skill.desc}</p>
            </div>
            <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-dim); margin-top: 1rem;">
                    <span>Proficiency</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="skill-level-bar">
                    <div class="skill-level-fill" style="width: ${skill.level}%"></div>
                </div>
            </div>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

// --- Render Projects Grid ---
function renderProjects(filter = 'all') {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const filtered = filter === 'all'
        ? portfolioData.projects
        : portfolioData.projects.filter(p => p.category === filter);

    container.innerHTML = filtered.map(proj => `
        <div class="glass-card project-card">
            <div class="project-img-placeholder">
                <span class="project-category-badge">${proj.categoryLabel}</span>
                <i data-lucide="bar-chart-2" style="width: 48px; height: 48px; color: rgba(59, 130, 246, 0.4);"></i>
            </div>
            <div class="project-body">
                <h3 class="project-title">${proj.title}</h3>
                <p class="project-desc">${proj.shortDesc}</p>
                <div class="project-impact">
                    <i data-lucide="trending-up" style="vertical-align: middle; width: 16px; height: 16px; margin-right: 4px;"></i>
                    ${proj.impact}
                </div>
                <div class="project-tech-tags">
                    ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                </div>
                <div class="project-footer">
                    <button class="btn btn-outline btn-sm btn-open-modal" data-id="${proj.id}">
                        <i data-lucide="eye"></i> View Case Study
                    </button>
                    <a href="${proj.github}" target="_blank" class="social-icon" style="padding: 0.4rem 0.6rem;" title="GitHub Code">
                        <i data-lucide="github" style="width: 16px; height: 16px;"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

// --- Render Education Timeline & Certifications ---
function renderEducation() {
    const eduContainer = document.getElementById('education-timeline');
    if (eduContainer) {
        eduContainer.innerHTML = portfolioData.education.map(item => `
            <div class="timeline-item">
                <div class="timeline-date">${item.period}</div>
                <h3 class="timeline-title">${item.degree}</h3>
                <div class="timeline-sub">${item.institution}</div>
                <p style="font-size: 0.875rem; color: var(--text-dim);">${item.details}</p>
            </div>
        `).join('');
    }

    const certContainer = document.getElementById('certifications-list');
    if (certContainer) {
        certContainer.innerHTML = portfolioData.certifications.map(cert => `
            <div class="glass-card cert-card">
                <div class="cert-badge">
                    <i data-lucide="${cert.icon}"></i>
                </div>
                <div>
                    <div class="cert-title">${cert.title}</div>
                    <div class="cert-issuer">${cert.issuer}</div>
                </div>
            </div>
        `).join('');
    }

    if (window.lucide) lucide.createIcons();
}

// --- Setup Page Event Listeners ---
function setupEventListeners() {
    // Skill Filter Tabs
    const skillTabs = document.getElementById('skill-category-tabs');
    if (skillTabs) {
        skillTabs.addEventListener('click', (e) => {
            if (e.target.classList.contains('skill-tab')) {
                skillTabs.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');
                renderSkills(e.target.getAttribute('data-category'));
            }
        });
    }

    // Project Filter Buttons
    const projectFilters = document.getElementById('project-filters');
    if (projectFilters) {
        projectFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                projectFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                renderProjects(e.target.getAttribute('data-filter'));
            }
        });
    }

    // Project Case Study Modal Logic
    const projectsContainer = document.getElementById('projects-container');
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (projectsContainer) {
        projectsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-open-modal');
            if (btn) {
                const projId = btn.getAttribute('data-id');
                const project = portfolioData.projects.find(p => p.id === projId);

                if (project && modal && modalBody) {
                    modalBody.innerHTML = `
                        <span class="section-tag">${project.categoryLabel}</span>
                        <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem 0;">${project.title}</h2>
                        
                        <div style="background: rgba(59, 130, 246, 0.1); border-left: 3px solid var(--primary); padding: 0.75rem 1rem; border-radius: var(--radius-sm); margin-bottom: 1.5rem; color: #60a5fa; font-weight: 600;">
                            🚀 Impact: ${project.impact}
                        </div>

                        <h4 style="color: var(--secondary); margin-bottom: 0.5rem;">Business Problem</h4>
                        <p style="color: var(--text-dim); margin-bottom: 1.25rem;">${project.fullDetails.problem}</p>

                        <h4 style="color: var(--secondary); margin-bottom: 0.5rem;">Analytical Approach</h4>
                        <p style="color: var(--text-dim); margin-bottom: 1.25rem;">${project.fullDetails.approach}</p>

                        <h4 style="color: var(--secondary); margin-bottom: 0.5rem;">Key Data Insights</h4>
                        <ul style="color: var(--text-dim); padding-left: 1.2rem; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
                            ${project.fullDetails.keyInsights.map(ins => `<li>${ins}</li>`).join('')}
                        </ul>

                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem;">
                            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                        </div>

                        <div style="display: flex; gap: 1rem;">
                            <a href="${project.github}" target="_blank" class="btn btn-primary btn-sm"><i data-lucide="github"></i> View GitHub Repo</a>
                            <button class="btn btn-outline btn-sm" onclick="document.getElementById('project-modal').classList.remove('active')">Close</button>
                        </div>
                    `;
                    modal.classList.add('active');
                    if (window.lucide) lucide.createIcons();
                }
            }
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    // Customizer Drawer Logic
    const drawer = document.getElementById('customizer-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const btnSaveCustomizer = document.getElementById('btn-save-customizer');
    const btnOpenCustomizer = document.getElementById('btn-open-customizer');

    if (btnOpenCustomizer && drawer) btnOpenCustomizer.addEventListener('click', () => drawer.classList.add('open'));
    if (closeDrawerBtn && drawer) closeDrawerBtn.addEventListener('click', () => drawer.classList.remove('open'));

    if (btnSaveCustomizer) {
        btnSaveCustomizer.addEventListener('click', () => {
            portfolioData.profile.name = getInputValue('edit-name') || portfolioData.profile.name;
            portfolioData.profile.role = getInputValue('edit-role') || portfolioData.profile.role;
            portfolioData.profile.college = getInputValue('edit-college') || portfolioData.profile.college;
            portfolioData.profile.gradYear = getInputValue('edit-grad-year') || portfolioData.profile.gradYear;
            portfolioData.profile.bio = getInputValue('edit-bio') || portfolioData.profile.bio;
            portfolioData.profile.email = getInputValue('edit-email') || portfolioData.profile.email;
            portfolioData.profile.linkedin = getInputValue('edit-linkedin') || portfolioData.profile.linkedin;
            portfolioData.profile.github = getInputValue('edit-github') || portfolioData.profile.github;

            renderProfileInfo();
            if (drawer) drawer.classList.remove('open');
            alert('Your portfolio information has been updated!');
        });
    }
}

// --- Helpers ---
function setElementText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function setInputValue(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
}

function getInputValue(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}
