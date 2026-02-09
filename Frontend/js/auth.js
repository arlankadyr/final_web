// Authentication utilities
function getToken() {
    return localStorage.getItem('aitu_token');
}

function getUser() {
    const userStr = localStorage.getItem('aitu_user');
    return userStr ? JSON.parse(userStr) : null;
}

function isLoggedIn() {
    return !!getToken();
}

function logout() {
    localStorage.removeItem('aitu_token');
    localStorage.removeItem('aitu_user');
    window.location.href = 'index.html';
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

function requireAdmin() {
    const user = getUser();
    if (!user || user.role !== 'admin') {
        alert('Admin access required');
        window.location.href = 'index.html';
    }
}

// Update navbar based on auth state
function updateNavbar() {
    const user = getUser();
    const navbarNav = document.querySelector('#navbarNav .navbar-nav');

    if (!navbarNav) return;

    if (isLoggedIn()) {
        // Remove register link, add dashboard and logout
        const registerLink = navbarNav.querySelector('a[href="register.html"]')?.parentElement;
        if (registerLink) registerLink.remove();

        // Add dashboard link if not exists
        if (!navbarNav.querySelector('a[href="dashboard.html"]')) {
            const dashboardLi = document.createElement('li');
            dashboardLi.className = 'nav-item';
            dashboardLi.innerHTML = '<a class="nav-link" href="dashboard.html">Dashboard</a>';
            navbarNav.appendChild(dashboardLi);

            if (user && user.role === 'admin') {
                const adminLi = document.createElement('li');
                adminLi.className = 'nav-item';
                adminLi.innerHTML = '<a class="nav-link" href="admin.html">Admin</a>';
                navbarNav.appendChild(adminLi);
            }

            const logoutLi = document.createElement('li');
            logoutLi.className = 'nav-item';
            logoutLi.innerHTML = '<a class="nav-link text-warning" href="#" onclick="logout(); return false;">Logout</a>';
            navbarNav.appendChild(logoutLi);
        }
    }
}

// Run on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavbar);
} else {
    updateNavbar();
}
