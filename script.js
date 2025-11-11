(function () {
    const openBtn = document.getElementById('catalog-link');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const closeBtn = document.getElementById('sidebarClose');

    if (!openBtn || !sidebar || !overlay || !closeBtn) return;

    function openSidebar(e) {
        e && e.preventDefault();
        sidebar.classList.add('open');
        overlay.classList.remove('hidden');
        sidebar.setAttribute('aria-hidden', 'false');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        // put focus inside sidebar for accessibility
        closeBtn.focus();
    }

    function closeSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.add('hidden');
        sidebar.setAttribute('aria-hidden', 'true');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        openBtn.focus();
    }

    openBtn.addEventListener('click', openSidebar);
    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSidebar(); });
    
    // Accordion: categories with subcategories
    const categoryButtons = sidebar.querySelectorAll('.category-btn');

    function closeAllCategories(exceptBtn) {
        categoryButtons.forEach(btn => {
            const sub = btn.nextElementSibling;
            if (btn === exceptBtn) return;
            btn.setAttribute('aria-expanded', 'false');
            if (sub) { sub.hidden = true; sub.classList.remove('open'); }
        });
    }

    categoryButtons.forEach(btn => {
        const sub = btn.nextElementSibling;
        btn.addEventListener('click', function () {
            const isOpen = btn.getAttribute('aria-expanded') === 'true';
            if (!isOpen) {
                // close others and open this
                closeAllCategories(btn);
                btn.setAttribute('aria-expanded', 'true');
                if (sub) { sub.hidden = false; sub.classList.add('open'); }
            } else {
                // close this
                btn.setAttribute('aria-expanded', 'false');
                if (sub) { sub.hidden = true; sub.classList.remove('open'); }
            }
        });
        // keyboard support
        btn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
    // Close the sidebar when any link inside it is clicked (so menu hides after selection)
    const sidebarLinks = sidebar.querySelectorAll('a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function () {
            // allow navigation to proceed, but close the menu UI immediately
            closeSidebar();
        });
    });
    try {
        const topbarLinks = document.querySelectorAll('.topbar nav a');
        const path = window.location.pathname.split('/').pop();
        topbarLinks.forEach(a => a.classList.remove('active'));

    if (!path || path === '' || path === 'home.html') {
            const home = document.querySelector('.topbar nav a[href="home.html"]');
            if (home) home.classList.add('active');
        } else {
            const catalog = document.getElementById('catalog-link');
            if (catalog) catalog.classList.add('active');
        }
    } catch (err) {
        // fail silently if DOM structure differs
        // console.error(err);
    }
})();
