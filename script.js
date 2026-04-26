// Navbar specific event bounds
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const backToTopBtn = document.getElementById('backToTop');

    // Core scroll event for features
    window.addEventListener('scroll', () => {
        let current = '';

        // Shrink nav & bg effect
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
            navbar.style.background = 'rgba(6, 25, 46, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(10, 37, 64, 0.8)';
        }

        // ScrollSpy logic to mark active navigation tab
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // generous offset approx navbar height
            if (scrollY >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // Toggle Back To Top Button
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    // Dummy Search feature
    const searchInput = document.getElementById('site-search');
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            if (searchInput.value.trim() !== '') {
                // Future integration to index & search sections
                alert(`Search query logged: "${searchInput.value}".\nFull text search integration coming soon.`);
            } else {
                searchInput.focus();
            }
        });

        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') searchBtn.click();
        });
    }

    // Milestone logic
    const milestonesData = {
        'proposal': {
            title: 'Project Proposal',
            date: '10th September 2025',
            marks: '6%',
            description: `<strong>Purpose</strong><ul><li>Defines the research problem, objectives, and scope</li><li>Introduces the proposed solution and methodology</li><li>Identifies team members, roles, and supervisors</li><li>Sets the foundation for all subsequent assessments</li></ul><strong>Key Components</strong><ul><li>Problem statement and research gap</li><li>Proposed system architecture and sub-systems</li><li>Literature review summary</li><li>Technology stack and tools</li><li>Timeline and milestone plan</li></ul>`,
            fileLink: 'Proposal Presentation1.pptx'
        },
        'pp1': {
            title: 'Progress Presentation-1',
            date: '25th of September 2025',
            marks: '15%',
            description: `<strong>What the panel expects</strong><ul><li>Demonstrate you are in the middle of the problem-solving process</li><li>Show 50% of the product is completed</li><li>Evidence of progress: what is done, percentage complete, what remains</li><li>Live demo or prototype evidence if available</li><li>Knowledge of the overall project and your individual component</li></ul>`,
            fileLink: 'PP1_Robotic_Waiter.pptx'
        },
        'pp2': {
            title: 'Progress Presentation-2',
            date: '11th of March 2026',
            marks: '18%',
            description: `<strong>System maturity requirements</strong><ul><li>All four components fully integrated</li><li>Major functionalities completed and tested</li><li>Performance tested — no major runtime errors</li><li>Risks identified and mitigated</li><li>Standards and best practices applied</li></ul><strong>Research maturity requirements</strong><ul><li>Clear evaluation metrics defined and linked to objectives</li><li>Baseline comparison presented with quantitative evidence</li><li>Data-backed claims and justified conclusions</li><li>Limitations acknowledged honestly</li></ul>`,
            fileLink: 'Progress_Presentation_II_Robotic_Waiter.pptx'
        },
        'final': {
            title: 'Final Assessment',
            date: '5th of May 2026',
            marks: '10%',
            description: `<strong>What the panel expects</strong><ul><li>100% completed product — both software and hardware per proposal specification</li><li>System tested thoroughly (unit-wise, module-wise) with accuracy rate presented</li><li>Final product appearance and performance presented as a commercially viable product</li><li>Live demo showing how the identified problem is solved — no video substitution allowed</li><li>Each member must participate in the presentation and/or demonstration</li><li>Marks allocated per member based on individual performance against the marking rubric</li></ul>`,
            pendingPresentation: true
        },
        'viva': {
            title: 'Viva etc.',
            date: '5th of May 2026',
            marks: '10%',
            description: `<strong>Viva requirements</strong><ul><li>Each member interviewed individually — approximately 9–10 minutes each</li><li>Questions cover: project domain, your component, literature survey, methodology</li><li>General and specific knowledge gained during the project will be tested</li></ul>`
        }
    };

    const dropdown = document.getElementById('milestone-dropdown');
    const contentBox = document.getElementById('milestone-content');

    function updateMilestone(key) {
        const data = milestonesData[key];
        if (!data) return;

        let fileAddition = '';
        if (data.fileLink) {
            fileAddition = `
            <div style="margin-top: 1.5rem;">
                <a href="${data.fileLink}" class="btn-primary" target="_blank" download style="display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
                    📊 Download Presentation
                </a>
            </div>`;
        } else if (data.pendingPresentation) {
            fileAddition = `
            <div style="margin-top: 1.5rem;">
                <span style="display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; background: rgba(255,165,0,0.15); border: 1px solid rgba(255,165,0,0.4); border-radius: 8px; color: #ffaa00; font-weight: 600; font-size: 0.9rem;">
                    🕐 Presentation Pending
                </span>
            </div>`;
        }

        contentBox.innerHTML = `
            <h3>${data.title}</h3>
            <div class="milestone-meta">
                <span class="meta-tag date-tag">📅 Date: <b>${data.date}</b></span>
                <span class="meta-tag marks-tag">⭐ Marks: <b>${data.marks}</b></span>
            </div>
            <div class="milestone-desc">${data.description}</div>
            ${fileAddition}
        `;
    }

    if (dropdown) {
        // Initialize
        updateMilestone(dropdown.value);

        // Listen for changes
        dropdown.addEventListener('change', (e) => {
            updateMilestone(e.target.value);
        });
    }

    // Domain Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    if (tabBtns.length > 0 && tabPanels.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active from all buttons and panels
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanels.forEach(p => p.classList.remove('active'));

                // Add active to clicked button and target panel
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }
});
