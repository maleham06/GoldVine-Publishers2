/**
 * GOLDVINE PUBLISHERS - CORE INTERACTIVE ENGINE
 * Handles: Auth, Dashboard, Cart, and Navigation
 */

// --- 1. MOCK DATABASE ---
const books = [
    { id: 1, title: "P1 Mathematics", price: 25000, level: "primary", author: "A. Mukasa", designer: "GoldVine Team" },
    { id: 2, title: "P7 Science", price: 30000, level: "primary", author: "J. Okello", designer: "GoldVine Team" },
    { id: 3, title: "S1 Physics (CBC)", price: 45000, level: "secondary", author: "Dr. Luta", designer: "Studio Gold" },
    { id: 4, title: "S2 Geography", price: 38000, level: "secondary", author: "M. Nanteza", designer: "Studio Gold" },
    { id: 5, title: "S3 ICT", price: 42000, level: "secondary", author: "S. Kintu", designer: "Studio Gold" }
];

let cart = [];

// --- 2. AUTHENTICATION LOGIC (Login & Register) ---

// Registration Handler
const regForm = document.getElementById('registrationForm');
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const fullName = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPass').value;
        const confirmPass = document.getElementById('regConfirmPass').value;

        if (password !== confirmPass) {
            alert("Passwords do not match!");
            return;
        }

        // Save user to LocalStorage
        const user = { name: fullName, email: email, password: password };
        localStorage.setItem('goldvine_user', JSON.stringify(user));

        alert("Account Created Successfully! Redirecting to login...");
        window.location.href = 'login.html';
    });
}

// Login Handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = document.getElementById('loginEmail').value;
        const passInput = document.getElementById('loginPass').value;

        // Retrieve stored user
        const storedUser = JSON.parse(localStorage.getItem('goldvine_user'));

        if (storedUser && emailInput === storedUser.email && passInput === storedUser.password) {
            alert(`Welcome back, ${storedUser.name}!`);
            window.location.href = 'dashboard.html';
        } else {
            alert("Invalid email or password. Please register if you don't have an account.");
        }
    });
}

// --- 3. DASHBOARD & CART LOGIC ---

function initDashboard() {
    const primaryGrid = document.getElementById('primary-grid');
    const secondaryGrid = document.getElementById('secondary-grid');

    if (!primaryGrid) return; // Exit if not on dashboard page

    primaryGrid.innerHTML = ''; 
    secondaryGrid.innerHTML = '';

    books.forEach(book => {
        const card = `
            <div class="card" onclick="showBookInfo(${book.id})">
                <div style="height:150px; background:#f0f0f0; margin-bottom:15px; border-radius:8px; display:flex; align-items:center; justify-content:center; color:#888;">
                    Book Cover Placeholder
                </div>
                <h4>${book.title}</h4>
                <p class="gold-text" style="font-weight:bold;">${book.price.toLocaleString()} UGX</p>
                <button class="btn-gold" style="margin-top:15px; width:100%;" 
                    onclick="event.stopPropagation(); addToCart(${book.id})">Add to Cart</button>
            </div>
        `;
        if (book.level === 'primary') primaryGrid.innerHTML += card;
        else secondaryGrid.innerHTML += card;
    });
}

function showSection(sect) {
    const sections = ['primary-section', 'secondary-section', 'cart-section'];
    sections.forEach(s => {
        const el = document.getElementById(s);
        if (el) el.style.display = s.startsWith(sect) ? 'block' : 'none';
    });
}

function addToCart(id) {
    const book = books.find(b => b.id === id);
    cart.push(book);
    document.getElementById('cart-count').innerText = cart.length;
    updateCartDisplay();
}

function updateCartDisplay() {
    const list = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!list) return;

    let total = 0;
    list.innerHTML = cart.length === 0 ? '<p>Your cart is empty.</p>' : '';
    
    cart.forEach((item, index) => {
        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #eee;">
                <span>${item.title}</span>
                <strong>${item.price.toLocaleString()} UGX</strong>
            </div>
        `;
        total += item.price;
    });
    totalEl.innerText = total.toLocaleString();
}

function showBookInfo(id) {
    const book = books.find(b => b.id === id);
    const modal = document.getElementById('infoModal');
    if (!modal) return;

    document.getElementById('modal-title').innerText = book.title;
    document.getElementById('modal-details').innerHTML = `
        <strong>Author:</strong> ${book.author}<br>
        <strong>Designer:</strong> ${book.designer}<br><br>
        This book is a comprehensive guide tailored for the Ugandan 
        ${book.level === 'primary' ? 'Primary' : 'New Secondary CBC'} curriculum.
    `;
    modal.style.display = 'flex';
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});

// --- FULL BOOK DATABASE ---
const library = [
    // PRIMARY P1-P7
    { id: 101, title: "P1 Mathematics Learner's Book", class: "P1", subject: "Maths", level: "primary", price: 25000, author: "Mukasa John", designer: "GoldVine Art" },
    { id: 102, title: "P4 Science Simplified", class: "P4", subject: "Science", level: "primary", price: 28000, author: "Sarah Namuli", designer: "GoldVine Art" },
    { id: 103, title: "P7 SST Revision Guide", class: "P7", subject: "SST", level: "primary", price: 35000, author: "Kato Fred", designer: "GoldVine Art" },
    { id: 104, title: "P3 English Reader", class: "P3", subject: "English", level: "primary", price: 22000, author: "Jane Atwine", designer: "GoldVine Art" },
    { id: 104, title: "P1 English Reader", class: "P1", subject: "English", level: "prmary", Price: 26000, author: "Hamzah Male", designer: "Hamzah"}
    
    // SECONDARY S1-S3 (NEW CURRICULUM)
    { id: 201, title: "S1 ICT New Curriculum", class: "S1", subject: "ICT", level: "secondary", price: 45000, author: "Okello Sam", designer: "Creative Hub" },
    { id: 202, title: "S2 Physics Workbook", class: "S2", subject: "Physics", level: "secondary", price: 48000, author: "Dr. Luta James", designer: "Creative Hub" },
    { id: 203, title: "S1 Kiswahili Learner's", class: "S1", subject: "Kiswahili", level: "secondary", price: 35000, author: "Hassan Ali", designer: "Creative Hub" },
    { id: 204, title: "S3 Biology Practical Guide", class: "S3", subject: "Biology", level: "secondary", price: 50000, author: "Nanteza Mary", designer: "Creative Hub" },
    { id: 205, title: "S1 Luganda Language", class: "S1", subject: "Luganda", level: "secondary", price: 32000, author: "Lubega Paul", designer: "GoldVine Art" }
];

let shoppingCart = [];

// --- RENDER FUNCTION ---
function renderLibrary(filter = 'all', searchTerm = '') {
    const grid = document.getElementById('books-grid');
    if(!grid) return;

    grid.innerHTML = '';
    
    const filtered = library.filter(book => {
        const matchesTab = filter === 'all' || book.level === filter;
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              book.subject.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    filtered.forEach(book => {
        grid.innerHTML += `
            <div class="book-card" onclick="openBook(${book.id})">
                <div class="book-thumb">
                    <i class="fas fa-book-open fa-3x" style="color:#ddd"></i>
                </div>
                <h4>${book.title}</h4>
                <div style="font-size:0.8rem; color:var(--gold); font-weight:bold; margin-bottom:8px;">${book.class} | ${book.subject}</div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:bold;">${book.price.toLocaleString()} UGX</span>
                    <i class="fas fa-plus-circle" style="color:var(--gold)" onclick="event.stopPropagation(); addToCart(${book.id})"></i>
                </div>
            </div>
        `;
    });
}

// --- TAB SWITCHING ---
function switchTab(tab) {
    // UI Update
    document.querySelectorAll('.nav-menu li').forEach(li => li.classList.remove('active'));
    event.currentTarget.classList.add('active');

    if(tab === 'cart') {
        document.getElementById('library-view').style.display = 'none';
        document.getElementById('cart-view').style.display = 'block';
    } else {
        document.getElementById('library-view').style.display = 'block';
        document.getElementById('cart-view').style.display = 'none';
        document.getElementById('current-category').innerText = tab.charAt(0).toUpperCase() + tab.slice(1) + " Resources";
        renderLibrary(tab);
    }
}

// --- SEARCH ---
document.getElementById('bookSearch').addEventListener('input', (e) => {
    renderLibrary('all', e.target.value);
});

// --- CART LOGIC ---
function addToCart(id) {
    const book = library.find(b => b.id === id);
    shoppingCart.push(book);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-badge').innerText = shoppingCart.length;
    document.getElementById('summary-qty').innerText = shoppingCart.length;
    
    const total = shoppingCart.reduce((acc, curr) => acc + curr.price, 0);
    document.getElementById('summary-price').innerText = total.toLocaleString();

    const container = document.getElementById('cart-items-container');
    if(container) {
        container.innerHTML = shoppingCart.map((item, index) => `
            <div class="cart-item" style="background:white; padding:15px; border-radius:8px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; box-shadow:var(--shadow);">
                <div>
                    <strong>${item.title}</strong><br>
                    <small>${item.class} - ${item.price.toLocaleString()} UGX</small>
                </div>
                <i class="fas fa-trash" style="color:#ff4444; cursor:pointer;" onclick="removeFromCart(${index})"></i>
            </div>
        `).join('');
    }
}

function removeFromCart(index) {
    shoppingCart.splice(index, 1);
    updateCartUI();
}

// --- MODAL ---
function openBook(id) {
    const book = library.find(b => b.id === id);
    document.getElementById('m-title').innerText = book.title;
    document.getElementById('m-class').innerText = book.class;
    document.getElementById('m-subject').innerText = book.subject;
    document.getElementById('m-author').innerText = "Author: " + book.author;
    document.getElementById('m-designer').innerText = "Designer: " + book.designer;
    document.getElementById('m-price').innerText = book.price.toLocaleString() + " UGX";
    
    document.getElementById('m-add-btn').onclick = () => { addToCart(book.id); closeModal(); };
    document.getElementById('bookModal').style.display = 'flex';
}

function closeModal() { document.getElementById('bookModal').style.display = 'none'; }

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('goldvine_user'));
    if(user) document.getElementById('welcome-user').innerText = "Welcome, " + user.name.split(' ')[0];
    renderLibrary();
});