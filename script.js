// ---------- بيانات المنتجات (قابلة للتعديل بسهولة) ----------
const products = [
    {
        id: "turkish",
        title: "بن تركي أصلي",
        short: "تقليدي وخامه ممتازة",
        image: "turkish_coffee.jpg",
        featured: true,
        variants: [
            { name: "تركي غامق - 1 كيلو", roast: "غامق", color: "أسود لامع", weight: "1kg", price: 200 },
            { name: "تركي متوسط - 500 جرام", roast: "متوسط", color: "بني محمر", weight: "500g", price: 120 },
            { name: "تركي فاتح - 250 جرام", roast: "فاتح", color: "بني فاتح", weight: "250g", price: 70 }
        ]
    },
    {
        id: "espresso",
        title: "اسبريسو فاخر",
        short: "تركيبة للمقاهي ومحبي القهوة القوية",
        image: "espresso_coffee.jpg",
        featured: true,
        variants: [
            { name: "اسبريسو داكن - 1 كيلو", roast: "غامق", color: "أسود لامع", weight: "1kg", price: 350 },
            { name: "اسبريسو مكس - 500 جرام", roast: "متوسط", color: "بني داكن", weight: "500g", price: 190 }
        ]
    },
    {
        id: "french",
        title: "قهوة فرنساوي",
        short: "ناعمة ومناسبة للمزاج الهادي",
        image: "french_coffee.jpg",
        featured: false,
        variants: [
            { name: "فرنساوي ناعم - 500 جرام", roast: "فاتح", color: "بني فاتح", weight: "500g", price: 250 },
            { name: "فرنساوي كلاسيك - 250 جرام", roast: "متوسط", color: "بني", weight: "250g", price: 140 }
        ]
    },
    {
        id: "capsules",
        title: "كبسولات قهوة",
        short: "متوافقة مع أغلب الماكينات",
        image: "coffee_capsules.jpg",
        featured: false,
        variants: [
            { name: "كبسولات 30 حبة - اسبريسو", roast: "غامق", color: "مغلف", weight: "30pcs", price: 300 },
            { name: "كبسولات 30 حبة - فرنش", roast: "متوسط", color: "مغلف", weight: "30pcs", price: 320 }
        ]
    },
    {
        id: "colombian",
        title: "بن كولومبي",
        short: "نكهة فواحة وحمضية خفيفة",
        image: "colombian_coffee.png",
        featured: false,
        variants: [
            { name: "كولومبي سيد (Single Origin) - 1 كيلو", roast: "متوسط", color: "بني محمر", weight: "1kg", price: 420 },
            { name: "كولومبي كلاسيك - 250 جرام", roast: "فاتح", color: "بني فاتح", weight: "250g", price: 120 }
        ]
    },
    {
        id: "brazil",
        title: "بن برازيلي",
        short: "قوام سميك ونكهة شوكولاتية",
        image: "brazilian_coffee.jpg",
        featured: false,
        variants: [
            { name: "برازيلي دارك - 1 كيلو", roast: "غامق", color: "أسود", weight: "1kg", price: 380 },
            { name: "برازيلي كلاسيك - 500 جرام", roast: "متوسط", color: "بني", weight: "500g", price: 210 }
        ]
    },
    {
        id: "ethiopian",
        title: "قهوة إثيوبية (مِوكا)",
        short: "عطرية مع نكهات فواكهية",
        image: "ethiopian_coffee.jpg",
        featured: true,
        variants: [
            { name: "مِوكا يمني - 250 جرام", roast: "فاتح", color: "بني محمر", weight: "250g", price: 300 },
            { name: "إثيوبية سِيد - 500 جرام", roast: "متوسط", color: "بني", weight: "500g", price: 480 }
        ]
    },
    {
        id: "yemeni",
        title: "بن يمني أصلي",
        short: "نكهة تقليدية عريقة",
        image: "yemeni_coffee.jpeg",
        featured: false,
        variants: [
            { name: "يمني سنتي - 250 جرام", roast: "متوسط", color: "بني غامق", weight: "250g", price: 340 }
        ]
    }
];

// سلة مؤقتة
let cart = [];

// عناصر DOM الأساسية
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const roastFilter = document.getElementById('roastFilter');
const sortSelect = document.getElementById('sortSelect');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalTitle = document.getElementById('modalTitle');

// ===== توليد بطاقات المنتجات مع رسالة "لا توجد نتائج" =====
function renderProducts(list, targetGrid = productsGrid) {
    targetGrid.innerHTML = "";
    if (!list || list.length === 0) {
        const empty = document.createElement('div');
        empty.style.textAlign = 'center';
        empty.style.padding = '30px';
        empty.style.background = 'var(--card-bg)';
        empty.style.borderRadius = '12px';
        empty.style.boxShadow = '0 8px 20px var(--shadow)';
        empty.innerHTML = `<strong>لا توجد نتائج للبحث</strong><div style="color:var(--muted);margin-top:8px">جرّب كلمات أُخرى مثل "تركي" أو "غامق" أو "500"</div>`;
        targetGrid.appendChild(empty);
        return;
    }

    list.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${prod.image}" alt="${prod.title}" onerror="this.src='https://via.placeholder.com/400x300?text=Coffee'"/>
            <div style="display:flex;justify-content:space-between;align-items:center">
                <h3>${prod.title}</h3>
                ${prod.featured ? '<span class="badge">مميز</span>' : ''}
            </div>
            <div style="color:var(--muted);font-size:0.95rem">${prod.short}</div>
            <div class="meta">
                <div class="price">ابتداءً من ${prod.variants[0].price} ج</div>
                <div class="p-actions">
                    <button class="detail-btn" onclick='openDetails("${prod.id}")'>تفاصيل</button>
                    <button class="btn" onclick='addToCart("${prod.id}")'>أضف للعربة</button>
                </div>
            </div>
        `;
        targetGrid.appendChild(card);
    });
}

// ===== فتح مودال التفاصيل =====
function openDetails(prodId) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    modalTitle.textContent = prod.title;
    let html = `<p style="color:var(--muted)">${prod.short}</p>`;
    html += '<div class="variants">';
    prod.variants.forEach((v, idx) => {
        html += `
            <div class="variant">
                <h5>${v.name}</h5>
                <p>تحميص: <strong>${v.roast}</strong></p>
                <p>لون: <strong>${v.color}</strong></p>
                <p>وزن: <strong>${v.weight}</strong></p>
                <p style="margin-top:6px;font-weight:800">${v.price} ج</p>
                <div style="margin-top:8px;display:flex;gap:8px">
                    <button class="btn" onclick='addVariantToCart("${prod.id}", ${idx})'>أضف للعربة</button>
                    <button class="detail-btn" onclick='copyVariantInfo(${JSON.stringify({ prodId: prod.id, idx: idx })})'>انسخ</button>
                </div>
            </div>
        `;
    });
    html += '</div>';
    modalContent.innerHTML = html;
    modalBackdrop.style.display = 'flex';
    modalBackdrop.setAttribute('aria-hidden', 'false');
}

document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', function (e) {
    if (e.target === modalBackdrop) closeModal();
});
function closeModal() {
    modalBackdrop.style.display = 'none';
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalContent.innerHTML = '';
}

// ===== العربة (إضافة وتحديث) =====
function addToCart(prodId) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    const variant = prod.variants[0];
    cart.push({ prodId, title: prod.title, variant });
    updateCartUI();
    showMiniCart();
}

function addVariantToCart(prodId, variantIdx) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    const variant = prod.variants[variantIdx];
    cart.push({ prodId, title: prod.title, variant });
    updateCartUI();
    showMiniCart();
}

function copyVariantInfo(obj) {
    const product = products.find(p => p.id === obj.prodId);
    const v = product.variants[obj.idx];
    const text = `${product.title} - ${v.name} - ${v.weight} - ${v.price} ج`;
    navigator.clipboard?.writeText(text).then(() => {
        alert('تم نسخ مواصفات الفاريانت للحافظة');
    }).catch(() => {
        alert('نسخة احتياطية: ' + text);
    });
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.length;
    const miniCartTot = document.getElementById('miniCartTotal');
    const miniCartPrice = document.getElementById('miniCartPrice');
    miniCartTot.textContent = cart.length;
    const total = cart.reduce((s, it) => s + (it.variant.price || 0), 0);
    miniCartPrice.textContent = total;
}

function showMiniCart() {
    const mini = document.getElementById('miniCart');
    mini.style.display = 'flex';
    setTimeout(() => {
        mini.style.display = 'none';
    }, 2200);
}

document.getElementById('openCartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('العربة فارغة حالياً');
        return;
    }
    
    // 1. Group items for a cleaner message
    const groupedCart = cart.reduce((acc, item) => {
        const key = `${item.title} - ${item.variant.name}`;
        if (!acc[key]) {
            acc[key] = { ...item, count: 0 };
        }
        acc[key].count++;
        return acc;
    }, {});

    let messageBody = "أهلاً بن الصاوي، أود شراء المنتجات التالية:\n\n";
    let total = 0;
    
    Object.values(groupedCart).forEach(item => {
        const itemTotal = item.count * item.variant.price;
        messageBody += `* ${item.count} قطعة من: ${item.title} (${item.variant.name}) - السعر: ${itemTotal} ج\n`;
        total += itemTotal;
    });

    messageBody += `\n*المجموع الكلي:* ${total} ج`;

    const isConfirmed = confirm(messageBody + "\n\nاضغط 'موافق' لإرسال الطلب عبر واتساب.");

    if (isConfirmed) {
        const phoneNumber = '201026794767'; // الرقم من الفوتر
        const encodedMessage = encodeURIComponent(messageBody);
        const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappLink, '_blank');
        
        // Clear cart after successful checkout attempt
        cart = [];
        updateCartUI();
    }
});

// ===== بحث ذكي + فلتر + فرز =====
function applyFilters() {
    let list = [...products];

    // البحث النصي الذكي
    const q = (searchInput.value || '').trim().toLowerCase();
    if (q) {
        list = list.filter(p => {
            if (p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) return true;
            for (const v of p.variants) {
                if ((v.name || '').toString().toLowerCase().includes(q)) return true;
                if ((v.roast || '').toString().toLowerCase().includes(q)) return true;
                if ((v.color || '').toString().toLowerCase().includes(q)) return true;
                if ((v.weight || '').toString().toLowerCase().includes(q)) return true;
                if ((v.price || '').toString().toLowerCase().includes(q)) return true;
            }
            return false;
        });
    }

    // فلتر التحميص
    const roast = roastFilter.value;
    if (roast) {
        list = list.filter(p => p.variants.some(v => (v.roast || '').toLowerCase() === roast.toLowerCase()));
    }

    // فرز
    const sort = sortSelect.value;
    if (sort === 'price-asc') {
        list.sort((a, b) => (a.variants[0].price || 0) - (b.variants[0].price || 0));
    } else if (sort === 'price-desc') {
        list.sort((a, b) => (b.variants[0].price || 0) - (a.variants[0].price || 0));
    }

    renderProducts(list);
}

// Events: تفاعل فوري أثناء الكتابة + Enter يفتح أول نتيجة
if (searchInput && roastFilter && sortSelect) {
    searchInput.addEventListener('input', () => { applyFilters(); });
    roastFilter.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const q = (searchInput.value || '').trim().toLowerCase();
            if (!q) return;
            const found = products.find(p => {
                if (p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) return true;
                for (const v of p.variants) {
                    if ((v.name || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.roast || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.color || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.weight || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.price || '').toString().toLowerCase().includes(q)) return true;
                }
                return false;
            });
            if (found) {
                openDetails(found.id);
            } else {
                alert('لم يتم العثور على منتجات مطابقة لبحثك.');
            }
        }
    });
}

// initial render
if (productsGrid) {
    // Render all products on the products.html page
    renderProducts(products);
} else {
    // Render only the first 6 featured products on the index.html page
    const homeProductsGrid = document.getElementById('productsGrid');
    if (homeProductsGrid) {
        const featuredProducts = products.filter(p => p.featured).slice(0, 6);
        renderProducts(featuredProducts, homeProductsGrid);
    }
}
updateCartUI();



// ===== فتح مودال التفاصيل =====
function openDetails(prodId) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    modalTitle.textContent = prod.title;
    let html = `<p style="color:var(--muted)">${prod.short}</p>`;
    html += '<div class="variants">';
    prod.variants.forEach((v, idx) => {
        html += `
            <div class="variant">
                <h5>${v.name}</h5>
                <p>تحميص: <strong>${v.roast}</strong></p>
                <p>لون: <strong>${v.color}</strong></p>
                <p>وزن: <strong>${v.weight}</strong></p>
                <p style="margin-top:6px;font-weight:800">${v.price} ج</p>
                <div style="margin-top:8px;display:flex;gap:8px">
                    <button class="btn" onclick='addVariantToCart("${prod.id}", ${idx})'>أضف للعربة</button>
                    <button class="detail-btn" onclick='copyVariantInfo(${JSON.stringify({ prodId: prod.id, idx: idx })})'>انسخ</button>
                </div>
            </div>
        `;
    });
    html += '</div>';
    modalContent.innerHTML = html;
    modalBackdrop.style.display = 'flex';
    modalBackdrop.setAttribute('aria-hidden', 'false');
}

document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', function (e) {
    if (e.target === modalBackdrop) closeModal();
});
function closeModal() {
    modalBackdrop.style.display = 'none';
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalContent.innerHTML = '';
}

// ===== العربة (إضافة وتحديث) =====
function addToCart(prodId) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    const variant = prod.variants[0];
    cart.push({ prodId, title: prod.title, variant });
    updateCartUI();
    showMiniCart();
}

function addVariantToCart(prodId, variantIdx) {
    const prod = products.find(p => p.id === prodId);
    if (!prod) return;
    const variant = prod.variants[variantIdx];
    cart.push({ prodId, title: prod.title, variant });
    updateCartUI();
    showMiniCart();
}

function copyVariantInfo(obj) {
    const product = products.find(p => p.id === obj.prodId);
    const v = product.variants[obj.idx];
    const text = `${product.title} - ${v.name} - ${v.weight} - ${v.price} ج`;
    navigator.clipboard?.writeText(text).then(() => {
        alert('تم نسخ مواصفات الفاريانت للحافظة');
    }).catch(() => {
        alert('نسخة احتياطية: ' + text);
    });
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.length;
    const miniCartTot = document.getElementById('miniCartTotal');
    const miniCartPrice = document.getElementById('miniCartPrice');
    miniCartTot.textContent = cart.length;
    const total = cart.reduce((s, it) => s + (it.variant.price || 0), 0);
    miniCartPrice.textContent = total;
}

function showMiniCart() {
    const mini = document.getElementById('miniCart');
    mini.style.display = 'flex';
    setTimeout(() => {
        mini.style.display = 'none';
    }, 2200);
}

document.getElementById('openCartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('العربة فارغة حالياً');
        return;
    }
    
    // 1. Group items for a cleaner message
    const groupedCart = cart.reduce((acc, item) => {
        const key = `${item.title} - ${item.variant.name}`;
        if (!acc[key]) {
            acc[key] = { ...item, count: 0 };
        }
        acc[key].count++;
        return acc;
    }, {});

    let messageBody = "أهلاً بن الصاوي، أود شراء المنتجات التالية:\n\n";
    let total = 0;
    
    Object.values(groupedCart).forEach(item => {
        const itemTotal = item.count * item.variant.price;
        messageBody += `* ${item.count} قطعة من: ${item.title} (${item.variant.name}) - السعر: ${itemTotal} ج\n`;
        total += itemTotal;
    });

    messageBody += `\n*المجموع الكلي:* ${total} ج`;

    const isConfirmed = confirm(messageBody + "\n\nاضغط 'موافق' لإرسال الطلب عبر واتساب.");

    if (isConfirmed) {
        const phoneNumber = '201026794767'; // الرقم من الفوتر
        const encodedMessage = encodeURIComponent(messageBody);
        const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappLink, '_blank');
        
        // Clear cart after successful checkout attempt
        cart = [];
        updateCartUI();
    }
});

// ===== بحث ذكي + فلتر + فرز =====
function applyFilters() {
    let list = [...products];

    // البحث النصي الذكي
    const q = (searchInput.value || '').trim().toLowerCase();
    if (q) {
        list = list.filter(p => {
            if (p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) return true;
            for (const v of p.variants) {
                if ((v.name || '').toString().toLowerCase().includes(q)) return true;
                if ((v.roast || '').toString().toLowerCase().includes(q)) return true;
                if ((v.color || '').toString().toLowerCase().includes(q)) return true;
                if ((v.weight || '').toString().toLowerCase().includes(q)) return true;
                if ((v.price || '').toString().toLowerCase().includes(q)) return true;
            }
            return false;
        });
    }

    // فلتر التحميص
    const roast = roastFilter.value;
    if (roast) {
        list = list.filter(p => p.variants.some(v => (v.roast || '').toLowerCase() === roast.toLowerCase()));
    }

    // فرز
    const sort = sortSelect.value;
    if (sort === 'price-asc') {
        list.sort((a, b) => (a.variants[0].price || 0) - (b.variants[0].price || 0));
    } else if (sort === 'price-desc') {
        list.sort((a, b) => (b.variants[0].price || 0) - (a.variants[0].price || 0));
    }

    renderProducts(list);
}

// Events: تفاعل فوري أثناء الكتابة + Enter يفتح أول نتيجة
if (searchInput && roastFilter && sortSelect) {
    searchInput.addEventListener('input', () => { applyFilters(); });
    roastFilter.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const q = (searchInput.value || '').trim().toLowerCase();
            if (!q) return;
            const found = products.find(p => {
                if (p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) return true;
                for (const v of p.variants) {
                    if ((v.name || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.roast || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.color || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.weight || '').toString().toLowerCase().includes(q)) return true;
                    if ((v.price || '').toString().toLowerCase().includes(q)) return true;
                }
                return false;
            });
            if (found) {
                openDetails(found.id);
            } else {
                alert('لم يتم العثور على منتجات مطابقة لبحثك.');
            }
        }
    });
}

// initial render
if (productsGrid) {
    // Render all products on the products.html page
    renderProducts(products);
} else {
    // Render only the first 6 featured products on the index.html page
    const homeProductsGrid = document.getElementById('productsGrid');
    if (homeProductsGrid) {
        const featuredProducts = products.filter(p => p.featured).slice(0, 6);
        renderProducts(featuredProducts, homeProductsGrid);
    }
}
updateCartUI();

// أدوات مساعدة
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}



// غلق المودال بالـ ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== Theme Toggle =====
const themeBtn = document.getElementById('themeToggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

// Check saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}
