// Navigation and page switching
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navigationLinks.forEach(link => {
    link.addEventListener('click', function() {
        const targetPage = this.getAttribute('data-nav-link');
        
        // Remove active class from all links and pages
        navigationLinks.forEach(navLink => navLink.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));
        
        // Add active class to clicked link and corresponding page
        this.classList.add('active');
        const activePage = document.querySelector(`[data-page="${targetPage}"]`);
        if (activePage) {
            activePage.classList.add('active');
            
            // Animate skill bars when skills page is shown
            if (targetPage === 'skills') {
                animateSkillBars();
            }
        }
        
        // Scroll to top of main content
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Category card navigation - takes you to detail page
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show the detail page for this category
        const detailPage = document.querySelector(`[data-page="${category}"]`);
        if (detailPage) {
            detailPage.classList.add('active');
        }
        
        // Update navbar to show Projects as active
        navigationLinks.forEach(navLink => navLink.classList.remove('active'));
        const projectsNav = document.querySelector('[data-nav-link="projects"]');
        if (projectsNav) {
            projectsNav.classList.add('active');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Back to projects button
const backButtons = document.querySelectorAll('[data-back-to-projects]');

backButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Hide all detail pages
        const detailPages = document.querySelectorAll('.project-detail');
        detailPages.forEach(page => page.classList.remove('active'));
        
        // Show main projects page
        const projectsPage = document.querySelector('[data-page="projects"]');
        if (projectsPage) {
            projectsPage.classList.add('active');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Back to technical drawings button (for subcategories)
const backToTechnicalDrawingsButtons = document.querySelectorAll('[data-back-to-technical-drawings]');

backToTechnicalDrawingsButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Hide all detail pages
        const detailPages = document.querySelectorAll('.project-detail');
        detailPages.forEach(page => page.classList.remove('active'));
        
        // Show technical drawings main page
        const technicalDrawingsPage = document.querySelector('[data-page="technical-drawings"]');
        if (technicalDrawingsPage) {
            technicalDrawingsPage.classList.add('active');
        }
        
        // Update navbar to show Projects as active
        navigationLinks.forEach(navLink => navLink.classList.remove('active'));
        const projectsNav = document.querySelector('[data-nav-link="projects"]');
        if (projectsNav) {
            projectsNav.classList.add('active');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Back to CAD drawings button (for subcategories)
const backToCADDrawingsButtons = document.querySelectorAll('[data-back-to-cad-drawings]');

backToCADDrawingsButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Hide all detail pages
        const detailPages = document.querySelectorAll('.project-detail');
        detailPages.forEach(page => page.classList.remove('active'));
        
        // Show CAD drawings main page
        const cadDrawingsPage = document.querySelector('[data-page="cad-drawings"]');
        if (cadDrawingsPage) {
            cadDrawingsPage.classList.add('active');
        }
        
        // Update navbar to show Projects as active
        navigationLinks.forEach(navLink => navLink.classList.remove('active'));
        const projectsNav = document.querySelector('[data-nav-link="projects"]');
        if (projectsNav) {
            projectsNav.classList.add('active');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Sidebar toggle for mobile
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
const sidebarInfoMore = document.querySelector('.sidebar-info_more');

if (sidebarBtn && sidebarInfoMore) {
    sidebarBtn.addEventListener('click', function() {
        sidebarInfoMore.classList.toggle('active');
        
        // Change button icon
        const icon = this.querySelector('i');
        if (sidebarInfoMore.classList.contains('active')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
}

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress-fill');
    
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        
        // Small delay before animation
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 100);
    });
}

// Initial animation on page load
window.addEventListener('load', () => {
    // Animate sidebar entrance
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.style.opacity = '0';
        sidebar.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            sidebar.style.transition = 'all 0.6s ease';
            sidebar.style.opacity = '1';
            sidebar.style.transform = 'translateX(0)';
        }, 100);
    }
    
    // Animate main content entrance
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            mainContent.style.transition = 'all 0.6s ease';
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }, 200);
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        try {
            // Get form data
            const formData = {
                name: this.fullname ? this.fullname.value : '',
                email: this.email ? this.email.value : '',
                message: this.message ? this.message.value : ''
            };
            
            // Basic validation
            if (!formData.name || !formData.email || !formData.message) {
                showFormMessage('Please fill in all fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            if (!submitButton) return;
            
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            try {
                // Using Web3Forms - sends emails silently in the background
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: 'a706e5b2-8ecb-4cd8-a674-f6bcb5b551b6',
                        subject: 'Portfolio Contact Form Message',
                        from_name: formData.name,
                        from_email: formData.email,
                        message: `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
                        to_email: 'nicholas.wal0528@gmail.com'
                    })
                });
                
                const data = await response.json();
                
                if (response.ok && data.success) {
                    showFormMessage('Thank you! Your message has been sent successfully.', 'success');
                    contactForm.reset();
                } else {
                    throw new Error(data.message || 'Failed to send message');
                }
            } catch (error) {
                console.error('Email sending error:', error);
                showFormMessage('Sorry, there was an error sending your message. Please contact me directly at nicholas.wal0528@gmail.com', 'error');
            } finally {
                // Restore button state
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                }
            }
        } catch (error) {
            console.error('Form error:', error);
            showFormMessage('An error occurred. Please try again.', 'error');
        }
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service items, project items, and timeline items
document.querySelectorAll('.service-item, .project-item, .timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease';
    fadeInObserver.observe(item);
});

// Smooth scroll behavior for any internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effect sound feedback (visual only, no actual sound)
document.querySelectorAll('.navbar-link, .social-link, .service-item, .project-item').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reset sidebar on larger screens
        if (window.innerWidth > 1250 && sidebarInfoMore) {
            sidebarInfoMore.classList.remove('active');
            const icon = sidebarBtn?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    }, 250);
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close sidebar on mobile if open
        if (sidebarInfoMore && sidebarInfoMore.classList.contains('active')) {
            sidebarInfoMore.classList.remove('active');
            const icon = sidebarBtn?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    }
});

// Prevent form placeholder issues
document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--accent-primary)';
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.style.borderColor = 'var(--border-color)';
        }
    });
});

// Custom content blocks: run after DOM is ready so we always find the elements
function initCustomContentBlocks() {
    function setCustomBlockImage(block, dataUrl) {
        var slot = block.querySelector('.custom-content-image-slot');
        var placeholder = block.querySelector('.custom-content-placeholder');
        if (!slot) return;
        slot.innerHTML = '';
        var img = document.createElement('img');
        img.src = dataUrl;
        img.alt = 'Your drawing or image';
        img.className = 'custom-content-uploaded-img';
        img.onerror = function() {
            slot.innerHTML = '<p class="custom-content-error">Image could not be displayed. Try a different format (e.g. JPG, PNG).</p>';
        };
        slot.appendChild(img);
        if (placeholder) placeholder.style.display = 'none';
    }

    function clearCustomBlockImage(block) {
        var slot = block.querySelector('.custom-content-image-slot');
        var placeholder = block.querySelector('.custom-content-placeholder');
        if (slot) slot.innerHTML = '';
        if (placeholder) placeholder.style.display = '';
    }

    // Attach change listener directly to each file input (no delegation)
    var fileInputs = document.querySelectorAll('input.custom-content-file-input');
    for (var i = 0; i < fileInputs.length; i++) {
        fileInputs[i].addEventListener('change', function() {
            var input = this;
            var file = input.files && input.files[0];
            if (!file) return;
            var block = input.closest('.custom-content-block');
            if (!block) return;
            var sectionId = block.getAttribute('data-custom-section');
            var slot = block.querySelector('.custom-content-image-slot');
            if (!slot) return;
            var reader = new FileReader();
            reader.onload = function() {
                setCustomBlockImage(block, reader.result);
                try { localStorage.setItem('customContent-' + sectionId, reader.result); } catch (err) {}
                block.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            };
            reader.readAsDataURL(file);
            input.value = '';
        });
    }

    // Project creator: clone an existing .project-item template in the same article
    function getProjectListForBlock(block) {
        var article = block.closest('article');
        if (!article) return null;
        return article.querySelector('ul.project-list');
    }

    function cloneProjectTemplate(projectList) {
        var template = projectList.querySelector('li.project-item');
        if (!template) return null;
        var clone = template.cloneNode(true);
        clone.classList.add('custom-created-project');
        return clone;
    }

    function setProjectCloneContent(projectItem, dataUrl, title, overlayText) {
        var img = projectItem.querySelector('.project-img img');
        if (img) {
            img.src = dataUrl;
            img.setAttribute('src', dataUrl);
            img.alt = title || 'Project image';
        }
        var titleEl = projectItem.querySelector('.project-title');
        if (titleEl) titleEl.textContent = title || 'New Project';
        var overlayP = projectItem.querySelector('.project-img-overlay p');
        if (overlayP) overlayP.textContent = overlayText || 'Click to edit this description in the code later.';
    }

    function loadCreatedProjects(sectionId, projectList) {
        try {
            var raw = localStorage.getItem('customProjects-' + sectionId);
            if (!raw) return;
            var items = JSON.parse(raw);
            if (!Array.isArray(items) || items.length === 0) return;
            for (var idx = 0; idx < items.length; idx++) {
                var item = items[idx];
                if (!item || !item.dataUrl) continue;
                var clone = cloneProjectTemplate(projectList);
                if (!clone) return;
                setProjectCloneContent(clone, item.dataUrl, item.title, item.overlayText);
                projectList.appendChild(clone);
            }
        } catch (err) {}
    }

    function saveCreatedProject(sectionId, newItem) {
        try {
            var raw = localStorage.getItem('customProjects-' + sectionId);
            var items = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(items)) items = [];
            items.push(newItem);
            localStorage.setItem('customProjects-' + sectionId, JSON.stringify(items));
        } catch (err) {}
    }

    function removeLastCreatedProject(sectionId, projectList) {
        // Remove from DOM
        var created = projectList.querySelectorAll('li.project-item.custom-created-project');
        if (!created || created.length === 0) return;
        created[created.length - 1].remove();
        // Remove from storage
        try {
            var raw = localStorage.getItem('customProjects-' + sectionId);
            if (!raw) return;
            var items = JSON.parse(raw);
            if (!Array.isArray(items) || items.length === 0) return;
            items.pop();
            localStorage.setItem('customProjects-' + sectionId, JSON.stringify(items));
        } catch (err) {}
    }

    // Hide project buttons on pages without a project list
    var allBlocks = document.querySelectorAll('.custom-content-block');
    for (var b = 0; b < allBlocks.length; b++) {
        var block = allBlocks[b];
        var sectionId = block.getAttribute('data-custom-section');
        if (!sectionId) continue;
        var projectList = getProjectListForBlock(block);
        var createProjectLabel = block.querySelector('.custom-project-create-btn');
        var removeProjectBtn = block.querySelector('.custom-project-remove-btn');
        if (!projectList) {
            if (createProjectLabel) createProjectLabel.style.display = 'none';
            if (removeProjectBtn) removeProjectBtn.style.display = 'none';
        } else {
            loadCreatedProjects(sectionId, projectList);
        }
    }

    // Create project from a file input (each block has its own)
    var projectInputs = document.querySelectorAll('input.custom-project-file-input');
    for (var p = 0; p < projectInputs.length; p++) {
        projectInputs[p].addEventListener('change', function() {
            var input = this;
            var file = input.files && input.files[0];
            if (!file) return;
            var block = input.closest('.custom-content-block');
            if (!block) return;
            var sectionId = block.getAttribute('data-custom-section');
            var projectList = getProjectListForBlock(block);
            if (!projectList) return;

            var title = window.prompt('Project title?', 'New Project') || 'New Project';
            var overlayText = window.prompt('Short description (hover text)?', 'Add a short description here.') || 'Add a short description here.';

            var reader = new FileReader();
            reader.onload = function() {
                var clone = cloneProjectTemplate(projectList);
                if (!clone) return;
                setProjectCloneContent(clone, reader.result, title, overlayText);
                projectList.appendChild(clone);
                saveCreatedProject(sectionId, { dataUrl: reader.result, title: title, overlayText: overlayText });
                clone.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            };
            reader.readAsDataURL(file);
            input.value = '';
        });
    }

    // Remove last created project per section
    var removeProjectBtns = document.querySelectorAll('.custom-project-remove-btn');
    for (var rp = 0; rp < removeProjectBtns.length; rp++) {
        removeProjectBtns[rp].addEventListener('click', function() {
            var block = this.closest('.custom-content-block');
            if (!block) return;
            var sectionId = block.getAttribute('data-custom-section');
            var projectList = getProjectListForBlock(block);
            if (!projectList) return;
            removeLastCreatedProject(sectionId, projectList);
        });
    }

    // Remove buttons
    var removeBtns = document.querySelectorAll('.custom-content-remove-btn');
    for (var j = 0; j < removeBtns.length; j++) {
        removeBtns[j].addEventListener('click', function() {
            var block = this.closest('.custom-content-block');
            if (!block) return;
            var sectionId = block.getAttribute('data-custom-section');
            clearCustomBlockImage(block);
            try { localStorage.removeItem('customContent-' + sectionId); } catch (err) {}
        });
    }

    // Restore from localStorage on load
    var blocks = document.querySelectorAll('.custom-content-block');
    for (var k = 0; k < blocks.length; k++) {
        var block = blocks[k];
        var sectionId = block.getAttribute('data-custom-section');
        if (!sectionId) continue;
        try {
            var saved = localStorage.getItem('customContent-' + sectionId);
            if (saved) setCustomBlockImage(block, saved);
        } catch (err) {}
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomContentBlocks);
} else {
    initCustomContentBlocks();
}
