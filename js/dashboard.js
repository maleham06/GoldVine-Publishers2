// GoldVine Publishers - Dashboard Functionality

let currentFilter = 'all';
let currentSearch = '';
let cart = [];
let currentBookId = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = getCurrentUser();
    if (!user) {
        showToast('Please login to access the bookstore', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }
    
    // Display user name
    const userNameDisplay = document.getElementById('userNameDisplay');
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (userNameDisplay) userNameDisplay.innerHTML = `<i class="fas fa-user"></i> ${user.name.split(' ')[0]}`;
    if (welcomeMessage) welcomeMessage.innerHTML = `Welcome back, ${user.name}! <i class="fas fa-smile-wink" style="color: var(--gold);"></i>`;
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('goldvine_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartUI();
        } catch(e) {}
    }
    
    // Render books
    renderBooks();
    
    // Setup search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearch = e.target.value.toLowerCase();
            renderBooks();
        });
    }
});

// Render books based on filter and search
function renderBooks() {
    const primaryGrid = document.getElementById('primary-grid');
    const secondaryGrid = document.getElementById('secondary-grid');
    
    if (!primaryGrid) return;
    
    primaryGrid.innerHTML = '';
    secondaryGrid.innerHTML = '';
    
    const allBooks = getAllBooks();
    let filteredBooks = allBooks.filter(book => {
        const matchesFilter = currentFilter === 'all' || book.level === currentFilter;
        const matchesSearch = currentSearch === '' || 
            book.title.toLowerCase().includes(currentSearch) ||
            book.subject.toLowerCase().includes(currentSearch) ||
            book.class.toLowerCase().includes(currentSearch);
        return matchesFilter && matchesSearch;
    });
    
    filteredBooks.forEach(book => {
        const bookCard = createBookCard(book);
        if (book.level === 'primary') {
            primaryGrid.innerHTML += bookCard;
        } else {
            secondaryGrid.innerHTML += bookCard;
        }
    });
}

// Create book card HTML
function createBookCard(book) {
    return `
        <div class="book-card" onclick="openBookModal(${book.id})">
            <div class="book-thumb">
                <i class="fas fa-book-open"></i>
            </div>
            <h4>${escapeHtml(book.title)}</h4>
            <p style="font-size: 0.8rem; color: var(--text-light);">${book.class} | ${book.subject}</p>
            <div class="price">${book.price.toLocaleString()} UGX</div>
            <button class="btn-gold-sm" onclick="event.stopPropagation(); addToCart(${book.id})">
                <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `;
}

// Filter books
function filterBooks(filter) {
    currentFilter = filter;
    renderBooks();
    
    // Update active menu item
    document.querySelectorAll('.sidebar-menu li').forEach(li => {
        li.classList.remove('active');
    });
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// Open book detail modal
function openBookModal(bookId) {
    const book = getAllBooks().find(b => b.id === bookId);
    if (!book) return;
    
    currentBookId = book.id;
    
    document.getElementById('modalTitle').innerText = book.title;
    document.getElementById('modalAuthor').innerHTML = `<strong>${escapeHtml(book.author)}</strong>`;
    document.getElementById('modalClass').innerHTML = `<strong>${book.class}</strong>`;
    document.getElementById('modalSubject').innerHTML = `<strong>${book.subject}</strong>`;
    document.getElementById('modalDescription').innerHTML = book.description;
    document.getElementById('modalPrice').innerHTML = `${book.price.toLocaleString()} UGX`;
    
    const addBtn = document.getElementById('modalAddBtn');
    addBtn.onclick = () => {
        addToCart(book.id);
        closeBookModal();
    };
    
    document.getElementById('bookModal').style.display = 'flex';
}

// Close book modal
function closeBookModal() {
    document.getElementById('bookModal').style.display = 'none';
}

// Add to cart
function addToCart(bookId) {
    const book = getAllBooks().find(b => b.id === bookId);
    if (book) {
        cart.push(book);
        updateCartUI();
        showToast(`Added: ${book.title}`, 'success');
    }
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    showToast('Item removed from cart', 'info');
}

// Update cart UI
function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const cartItems = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartTotal');
    
    if (badge) badge.innerText = cart.length;
    
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-center" style="color: var(--text-light); padding: 2rem;">Your cart is empty</p>';
        } else {
            let total = 0;
            cartItems.innerHTML = cart.map((item, idx) => {
                total += item.price;
                return `
                    <div class="cart-item">
                        <div>
                            <strong>${escapeHtml(item.title)}</strong><br>
                            <small>${item.price.toLocaleString()} UGX</small>
                        </div>
                        <i class="fas fa-trash" style="color: var(--danger); cursor: pointer;" onclick="removeFromCart(${idx})"></i>
                    </div>
                `;
            }).join('');
            if (cartTotal) cartTotal.innerText = total.toLocaleString();
        }
    }
    
    localStorage.setItem('goldvine_cart', JSON.stringify(cart));
}

// Toggle cart panel
function toggleCart() {
    const panel = document.getElementById('cartPanel');
    if (panel) panel.classList.toggle('open');
}

// Proceed to payment
function proceedToPayment() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    showPaymentModal(total, cart);
}

// Show payment modal
function showPaymentModal(totalAmount, cartItems) {
    const modal = document.getElementById('paymentModal');
    const orderSummary = document.getElementById('orderSummary');
    const paymentAmount = document.getElementById('paymentAmount');
    
    // Show order summary
    if (orderSummary) {
        orderSummary.innerHTML = `
            <div style="background: #f5f5f5; padding: 0.75rem; border-radius: 0.75rem; margin: 1rem 0; max-height: 150px; overflow-y: auto;">
                ${cartItems.map(item => `<div style="display: flex; justify-content: space-between; padding: 4px 0;"><span>${escapeHtml(item.title)}</span><span>${item.price.toLocaleString()} UGX</span></div>`).join('')}
            </div>
        `;
    }
    if (paymentAmount) paymentAmount.innerText = totalAmount.toLocaleString() + ' UGX';
    
    modal.style.display = 'flex';
    
    // Setup payment method switching
    let currentMethod = 'momo';
    document.querySelectorAll('.method-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.method-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentMethod = this.dataset.method;
            const momoSection = document.getElementById('momoSection');
            const cardSection = document.getElementById('cardSection');
            if (momoSection) momoSection.classList.toggle('active', currentMethod === 'momo');
            if (cardSection) cardSection.classList.toggle('active', currentMethod === 'card');
        });
    });
    
    // Setup confirm button
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    if (confirmBtn) {
        confirmBtn.onclick = async () => {
            confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            confirmBtn.disabled = true;
            
            let paymentDetails = {};
            if (currentMethod === 'momo') {
                const phoneInput = document.getElementById('phoneNumber');
                const networkSelect = document.getElementById('network');
                paymentDetails.phone = phoneInput ? phoneInput.value : '';
                paymentDetails.network = networkSelect ? networkSelect.value : 'MTN';
            } else {
                const cardNumberInput = document.getElementById('cardNumber');
                const expiryInput = document.getElementById('expiry');
                const cvvInput = document.getElementById('cvv');
                paymentDetails.cardNumber = cardNumberInput ? cardNumberInput.value : '';
                paymentDetails.expiry = expiryInput ? expiryInput.value : '';
                paymentDetails.cvv = cvvInput ? cvvInput.value : '';
            }
            
            try {
                const user = getCurrentUser();
                const transaction = await processPayment(totalAmount, user?.name || 'Guest', currentMethod, paymentDetails);
                showToast(`Payment Successful! Reference: ${transaction.reference}`, 'success');
                cart = [];
                updateCartUI();
                closePaymentModal();
                if (document.getElementById('cartPanel')) toggleCart();
            } catch (error) {
                showToast(`Payment failed: ${error}`, 'error');
            } finally {
                confirmBtn.innerHTML = '<i class="fas fa-lock"></i> Pay Now';
                confirmBtn.disabled = false;
            }
        };
    }
}

// Close payment modal
function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) modal.style.display = 'none';
    // Reset form fields
    const phoneInput = document.getElementById('phoneNumber');
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiry');
    const cvvInput = document.getElementById('cvv');
    if (phoneInput) phoneInput.value = '';
    if (cardNumberInput) cardNumberInput.value = '';
    if (expiryInput) expiryInput.value = '';
    if (cvvInput) cvvInput.value = '';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const bookModal = document.getElementById('bookModal');
    const paymentModal = document.getElementById('paymentModal');
    if (event.target === bookModal) closeBookModal();
    if (event.target === paymentModal) closePaymentModal();
}

// Make functions global
window.filterBooks = filterBooks;
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.openBookModal = openBookModal;
window.closeBookModal = closeBookModal;
window.proceedToPayment = proceedToPayment;
window.closePaymentModal = closePaymentModal;