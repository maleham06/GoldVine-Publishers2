// GoldVine Publishers - Support Functionality

document.addEventListener('DOMContentLoaded', function() {
    const supportForm = document.getElementById('supportForm');
    if (supportForm) {
        supportForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('supportName').value;
            const contact = document.getElementById('supportContact').value;
            const type = document.getElementById('supportType').value;
            const message = document.getElementById('supportMessage').value;
            
            if (!name || !contact || !type || !message) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            // Store support ticket in localStorage
            const tickets = JSON.parse(localStorage.getItem('goldvine_tickets') || '[]');
            const ticket = {
                id: Date.now(),
                name,
                contact,
                type,
                message,
                date: new Date().toLocaleString(),
                status: 'pending'
            };
            tickets.push(ticket);
            localStorage.setItem('goldvine_tickets', JSON.stringify(tickets));
            
            showToast('Message sent! We will respond within 24 hours.', 'success');
            supportForm.reset();
        });
    }
});