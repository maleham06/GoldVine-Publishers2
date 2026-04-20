// GoldVine Publishers - Admin Authentication

const ADMIN_PASSWORD = 'GoldVine2026';

document.addEventListener('DOMContentLoaded', function() {
    const adminForm = document.getElementById('adminLoginForm');
    if (adminForm) {
        adminForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('adminPassword').value;
            
            if (password === ADMIN_PASSWORD) {
                sessionStorage.setItem('admin_logged_in', 'true');
                showToast('Access granted! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1000);
            } else {
                showToast('Incorrect password. Access denied.', 'error');
                document.getElementById('adminPassword').value = '';
            }
        });
    }
});