// GoldVine Publishers - Admin Dashboard

// Check admin authentication
if (!sessionStorage.getItem('admin_logged_in') && window.location.pathname.includes('admin-dashboard.html')) {
    window.location.href = 'admin-login.html';
}

// Tab switching
document.querySelectorAll('.admin-menu li').forEach(item => {
    item.addEventListener('click', function() {
        const tabId = this.dataset.tab;
        
        document.querySelectorAll('.admin-menu li').forEach(li => li.classList.remove('active'));
        this.classList.add('active');
        
        document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
        const targetTab = document.getElementById(`${tabId}-tab`);
        if (targetTab) targetTab.classList.add('active');
        
        // Refresh data when switching tabs
        if (tabId === 'manage-books') renderProductsList();
        if (tabId === 'transactions') renderTransactionsList();
        if (tabId === 'orders') renderCustomerOrders();
        if (tabId === 'dashboard') updateStats();
    });
});

// Add book form
const addBookForm = document.getElementById('addBookForm');
if (addBookForm) {
    addBookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookData = {
            title: document.getElementById('bookTitle').value,
            subject: document.getElementById('bookSubject').value,
            class: document.getElementById('bookClass').value,
            level: document.getElementById('bookLevel').value,
            price: document.getElementById('bookPrice').value,
            author: document.getElementById('bookAuthor').value,
            description: document.getElementById('bookDescription').value
        };
        
        if (!bookData.title || !bookData.subject || !bookData.class || !bookData.price) {
            showToast('Please fill in all required fields', 'error');
            return;
        }
        
        addBook(bookData);
        showToast('Book added successfully!', 'success');
        addBookForm.reset();
        
        // Refresh products list if visible
        if (document.getElementById('manage-books-tab') && document.getElementById('manage-books-tab').classList.contains('active')) {
            renderProductsList();
        }
        updateStats();
    });
}

// Render products list
function renderProductsList() {
    const container = document.getElementById('productsList');
    if (!container) return;
    
    const allBooks = getAllBooks();
    if (allBooks.length === 0) {
        container.innerHTML = '<div class="empty-state">No products found.</div>';
        return;
    }
    
    container.innerHTML = allBooks.map(book => `
        <div class="product-item">
            <div>
                <strong>${escapeHtml(book.title)}</strong><br>
                <small>${book.class} | ${book.subject} | ${book.price.toLocaleString()} UGX</small>
            </div>
            <div>
                <i class="fas fa-trash delete-btn" onclick="deleteBookItem(${book.id})"></i>
            </div>
        </div>
    `).join('');
}

// Delete book
function deleteBookItem(bookId) {
    if (confirm('Remove this book permanently?')) {
        deleteBook(bookId);
        renderProductsList();
        updateStats();
        showToast('Book deleted successfully', 'info');
    }
}

// Render transactions list
function renderTransactionsList() {
    const container = document.getElementById('transactionsList');
    if (!container) return;
    
    const allTransactions = getAllTransactions();
    if (allTransactions.length === 0) {
        container.innerHTML = '<div class="empty-state">No transactions yet.</div>';
        return;
    }
    
    container.innerHTML = allTransactions.map(t => `
        <div class="transaction-item">
            <div>
                <strong>${escapeHtml(t.customerName)}</strong><br>
                <small>${t.date}</small><br>
                Amount: ${t.amount.toLocaleString()} UGX<br>
                Reference: ${t.reference}<br>
                Method: ${t.method === 'momo' ? 'Mobile Money' : 'Card Payment'}
            </div>
        </div>
    `).join('');
}

// Render customer orders
function renderCustomerOrders() {
    const container = document.getElementById('customerOrdersList');
    if (!container) return;
    
    const allTransactions = getAllTransactions();
    if (allTransactions.length === 0) {
        container.innerHTML = '<div class="empty-state">No customer orders yet.</div>';
        return;
    }
    
    container.innerHTML = allTransactions.map(order => `
        <div class="order-item">
            <div>
                <strong>${escapeHtml(order.customerName)}</strong><br>
                <small>${order.date}</small><br>
                Total: ${order.amount.toLocaleString()} UGX<br>
                Reference: ${order.reference}
            </div>
            <div class="contact-buttons">
                <a href="https://wa.me/256700660194?text=Order%20${order.reference}" class="whatsapp-btn-small" target="_blank">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
                <a href="tel:+256700660194" class="call-btn-small">
                    <i class="fas fa-phone"></i> Call
                </a>
            </div>
        </div>
    `).join('');
}

// Update statistics
function updateStats() {
    const allBooks = getAllBooks();
    const allTransactions = getAllTransactions();
    const totalRevenue = allTransactions.reduce((sum, t) => sum + t.amount, 0);
    
    const statRevenue = document.getElementById('statRevenue');
    const statOrders = document.getElementById('statOrders');
    const statProducts = document.getElementById('statProducts');
    const financeTotal = document.getElementById('financeTotal');
    const financeCount = document.getElementById('financeCount');
    const recentActivity = document.getElementById('recentActivity');
    
    if (statRevenue) statRevenue.innerText = totalRevenue.toLocaleString() + ' UGX';
    if (statOrders) statOrders.innerText = allTransactions.length;
    if (statProducts) statProducts.innerText = allBooks.length;
    if (financeTotal) financeTotal.innerText = totalRevenue.toLocaleString() + ' UGX';
    if (financeCount) financeCount.innerText = allTransactions.length;
    
    if (recentActivity) {
        if (allTransactions.length === 0) {
            recentActivity.innerHTML = '<div class="empty-state">No recent activity.</div>';
        } else {
            recentActivity.innerHTML = allTransactions.slice(0, 5).map(t => `
                <div style="padding: 0.75rem; border-bottom: 1px solid #eee;">
                    ${escapeHtml(t.customerName)} - ${t.amount.toLocaleString()} UGX<br>
                    <small>${t.date}</small>
                </div>
            `).join('');
        }
    }
}

// Make functions global
window.deleteBookItem = deleteBookItem;

// Initialize
renderProductsList();
renderTransactionsList();
renderCustomerOrders();
updateStats();