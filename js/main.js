// ============================================
// ইসলামিক জ্ঞানভাণ্ডার - সম্পূর্ণ জাভাস্ক্রিপ্ট
// লাইভ কাউন্টার + ভিজিটর + ডার্ক মোড + অ্যাডমিন
// ============================================

// ===== AOS INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 50
    });
});

// ============================================
// VISITOR COUNTER (লাইভ ভিজিটর কাউন্ট)
// ============================================
function getVisitorCount() {
    let count = localStorage.getItem('totalVisitors');
    if (!count) {
        count = 1247; // Starting count
        localStorage.setItem('totalVisitors', count);
    }
    return parseInt(count);
}

function incrementVisitorCount() {
    const lastVisit = sessionStorage.getItem('countedVisit');
    if (!lastVisit) {
        let count = getVisitorCount();
        count++;
        localStorage.setItem('totalVisitors', count);
        sessionStorage.setItem('countedVisit', 'true');
        return count;
    }
    return getVisitorCount();
}

// ===== DOM ELEMENTS =====
let navMenu, hamburger, darkModeToggle, searchBtn, searchOverlay, searchClose;
let searchInput, searchResults, scrollTopBtn, categoryGrid, pdfGrid;
let filterButtons, uploadForm, fileUploadArea, pdfFileInput, fileInfo;
let navLinks, sections;
let adminTrigger, adminModal, adminModalClose, adminLoginForm;
let adminPasswordInput, togglePasswordBtn, loginError, uploadSection;

function initDOMElements() {
    navMenu = document.getElementById('navMenu');
    hamburger = document.getElementById('hamburger');
    darkModeToggle = document.getElementById('darkModeToggle');
    searchBtn = document.getElementById('searchBtn');
    searchOverlay = document.getElementById('searchOverlay');
    searchClose = document.getElementById('searchClose');
    searchInput = document.getElementById('searchInput');
    searchResults = document.getElementById('searchResults');
    scrollTopBtn = document.getElementById('scrollTop');
    categoryGrid = document.getElementById('categoryGrid');
    pdfGrid = document.getElementById('pdfGrid');
    filterButtons = document.getElementById('filterButtons');
    uploadForm = document.getElementById('uploadForm');
    fileUploadArea = document.getElementById('fileUploadArea');
    pdfFileInput = document.getElementById('pdfFile');
    fileInfo = document.getElementById('fileInfo');
    navLinks = document.querySelectorAll('.nav-link');
    sections = document.querySelectorAll('.section');
    adminTrigger = document.getElementById('adminTrigger');
    adminModal = document.getElementById('adminModal');
    adminModalClose = document.getElementById('adminModalClose');
    adminLoginForm = document.getElementById('adminLoginForm');
    adminPasswordInput = document.getElementById('adminPassword');
    togglePasswordBtn = document.getElementById('togglePassword');
    loginError = document.getElementById('loginError');
    uploadSection = document.getElementById('upload');
}

// ===== DATA STORE =====
const defaultPDFs = [
    { id: 1, title: 'পবিত্র কুরআনুল কারীম - বাংলা অনুবাদ', category: 'quran', categoryName: 'কুরআন', author: 'ইসলামিক ফাউন্ডেশন', icon: '📖', size: '১৫.২ MB', file: 'pdfs/quran-bangla.pdf' },
    { id: 2, title: 'সহীহ বুখারী - সম্পূর্ণ সংকলন', category: 'hadith', categoryName: 'হাদিস', author: 'ইমাম বুখারী (রহ.)', icon: '📚', size: '২২.৫ MB', file: 'pdfs/bukhari.pdf' },
    { id: 3, title: 'দৈনন্দিন জীবনের দোয়া ও আমল', category: 'dua', categoryName: 'দোয়া', author: 'শাইখ আব্দুর রাজ্জাক', icon: '🤲', size: '৪.৮ MB', file: 'pdfs/daily-dua.pdf' },
    { id: 4, title: 'নামাজের সম্পূর্ণ দোয়া ও সূরা', category: 'dua', categoryName: 'দোয়া', author: 'মাওলানা আব্দুল হক', icon: '🕌', size: '৬.২ MB', file: 'pdfs/salah-dua.pdf' },
    { id: 5, title: 'ইসলামী মাসআলা-মাসায়েল', category: 'masala', categoryName: 'মাসআলা', author: 'মুফতি মনসূরুল হক', icon: '⚖️', size: '১২.১ MB', file: 'pdfs/masala.pdf' },
    { id: 6, title: 'রিয়াদুস সালেহীন', category: 'hadith', categoryName: 'হাদিস', author: 'ইমাম নববী (রহ.)', icon: '📙', size: '১৮.৭ MB', file: 'pdfs/riyadus-salihin.pdf' },
    { id: 7, title: 'সীরাতুন নবী (সা.)', category: 'book', categoryName: 'বই', author: 'সাইয়েদ আবুল হাসান নদভী', icon: '📗', size: '১৪.৩ MB', file: 'pdfs/seerah.pdf' },
    { id: 8, title: 'তাফসীর ইবনে কাসীর - বাংলা', category: 'quran', categoryName: 'কুরআন', author: 'ইবনে কাসীর (রহ.)', icon: '📘', size: '২৫.০ MB', file: 'pdfs/tafsir.pdf' }
];

const categories = [
    { id: 'quran', name: 'কুরআন', icon: '📖', color: '#1a6b3c' },
    { id: 'hadith', name: 'হাদিস', icon: '📚', color: '#8B4513' },
    { id: 'dua', name: 'দোয়া ও আমল', icon: '🤲', color: '#2E7D32' },
    { id: 'masala', name: 'মাসআলা', icon: '⚖️', color: '#5D4037' },
    { id: 'book', name: 'ইসলামিক বই', icon: '📕', color: '#B8860B' }
];

let pdfData = loadPDFs();
let currentPage = 1;
const ITEMS_PER_PAGE = 6;

// ===== LOCAL STORAGE =====
function loadPDFs() {
    try {
        const stored = localStorage.getItem('islamicPDFs');
        if (stored) return JSON.parse(stored);
    } catch(e) {}
    localStorage.setItem('islamicPDFs', JSON.stringify(defaultPDFs));
    return [...defaultPDFs];
}

function savePDFs() {
    try {
        localStorage.setItem('islamicPDFs', JSON.stringify(pdfData));
    } catch(e) {}
}

// ===== DARK MODE =====
function initDarkMode() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
        document.body.classList.add('dark');
        if (darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark');
        if (darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark);
    if (darkModeToggle) {
        darkModeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

// ===== RENDER CATEGORIES =====
function renderCategories() {
    if (!categoryGrid) return;
    categoryGrid.innerHTML = categories.map(cat => {
        const count = pdfData.filter(pdf => pdf.category === cat.id).length;
        return `
            <div class="category-card" data-category="${cat.id}" style="border-top: 4px solid ${cat.color};">
                <span class="category-icon">${cat.icon}</span>
                <h3 class="category-name">${cat.name}</h3>
                <p class="category-count">${count} টি পিডিএফ</p>
            </div>
        `;
    }).join('');

    categoryGrid.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            filterByCategory(this.dataset.category);
        });
    });
}

// ===== RENDER PDFs =====
function renderPDFs(pdfs) {
    if (!pdfGrid) return;
    const start = 0;
    const end = currentPage * ITEMS_PER_PAGE;
    const visible = pdfs.slice(start, end);

    if (visible.length === 0) {
        pdfGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; padding: 60px 20px; color: var(--text-muted);">
                <i class="fas fa-folder-open" style="font-size: 4rem; display:block; margin-bottom: 15px;"></i>
                <p style="font-size: 1.2rem;">কোনো পিডিএফ পাওয়া যায়নি</p>
            </div>`;
        const loadMore = document.getElementById('loadMoreWrapper');
        if (loadMore) loadMore.style.display = 'none';
        return;
    }

    pdfGrid.innerHTML = visible.map(pdf => `
        <div class="pdf-card" data-category="${pdf.category}">
            <div class="pdf-card-header">
                <div class="pdf-card-icon">${pdf.icon}</div>
                <span class="pdf-card-category">${pdf.categoryName}</span>
            </div>
            <div class="pdf-card-body">
                <h3 class="pdf-card-title">${pdf.title}</h3>
                ${pdf.author ? `<p class="pdf-card-author"><i class="fas fa-user-edit"></i> ${pdf.author}</p>` : ''}
                <p class="pdf-card-size">📦 ${pdf.size}</p>
            </div>
            <div class="pdf-card-footer">
                <button class="btn btn-download" data-file="${pdf.file}" data-title="${pdf.title}">
                    <i class="fas fa-download"></i> ডাউনলোড
                </button>
                <button class="btn btn-view" data-file="${pdf.file}">
                    <i class="fas fa-eye"></i> দেখুন
                </button>
            </div>
        </div>
    `).join('');

    pdfGrid.querySelectorAll('.btn-download').forEach(btn => {
        btn.addEventListener('click', function() {
            downloadPDF(this.dataset.file, this.dataset.title);
        });
    });
    pdfGrid.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', function() {
            viewPDF(this.dataset.file);
        });
    });

    const loadMoreWrapper = document.getElementById('loadMoreWrapper');
    if (loadMoreWrapper) {
        loadMoreWrapper.style.display = end >= pdfs.length ? 'none' : 'block';
    }
}

// ===== FILTER BY CATEGORY =====
function filterByCategory(categoryId) {
    const libraryEl = document.getElementById('library');
    if (libraryEl) libraryEl.scrollIntoView({ behavior: 'smooth' });
    currentPage = 1;
    
    if (filterButtons) {
        filterButtons.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === categoryId) btn.classList.add('active');
        });
    }
    
    const filtered = categoryId === 'all' ? pdfData : pdfData.filter(pdf => pdf.category === categoryId);
    renderPDFs(filtered);
    setTimeout(updateAllCounters, 300);
}

window.filterByCategory = filterByCategory;

// ===== PDF ACTIONS =====
function downloadPDF(filePath, title) {
    const link = document.createElement('a');
    link.href = filePath;
    link.download = (title || 'document') + '.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('ডাউনলোড শুরু হয়েছে! 📥', 'success');
}

function viewPDF(filePath) {
    window.open(filePath, '_blank');
}

// ===== TOAST =====
function showToast(message, type) {
    type = type || 'info';
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    
    const container = document.getElementById('toastContainer');
    if (container) {
        container.appendChild(toast);
    } else {
        document.body.appendChild(toast);
    }
    
    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(function() { toast.remove(); }, 300);
    }, 3000);
}

// ===== SEARCH =====
function openSearch() {
    if (searchOverlay) {
        searchOverlay.classList.add('active');
        if (searchInput) searchInput.focus();
        document.body.style.overflow = 'hidden';
    }
}

function closeSearch() {
    if (searchOverlay) {
        searchOverlay.classList.remove('active');
        if (searchInput) searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
        document.body.style.overflow = '';
    }
}

function performSearch(query) {
    if (!searchResults) return;
    if (!query || query.trim() === '') {
        searchResults.innerHTML = '';
        return;
    }

    const q = query.toLowerCase().trim();
    const results = pdfData.filter(function(pdf) {
        return pdf.title.toLowerCase().includes(q) ||
               pdf.categoryName.toLowerCase().includes(q) ||
               (pdf.author && pdf.author.toLowerCase().includes(q));
    });

    if (results.length === 0) {
        searchResults.innerHTML = '<div style="text-align:center; color: rgba(255,255,255,0.6); padding: 40px;"><i class="fas fa-search" style="font-size: 3rem; display: block; margin-bottom: 15px;"></i><p style="font-size:1.1rem;">কোনো ফলাফল পাওয়া যায়নি</p></div>';
    } else {
        searchResults.innerHTML = results.map(function(pdf) {
            return `<div style="background: rgba(255,255,255,0.08); padding: 15px 20px; border-radius: 12px; margin-bottom: 10px; cursor: pointer; border: 1px solid rgba(255,255,255,0.1); transition: all 0.3s;" 
                        onmouseover="this.style.background='rgba(200,148,62,0.2)'" 
                        onmouseout="this.style.background='rgba(255,255,255,0.08)'"
                        data-filter="${pdf.category}">
                <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-size:1.5rem;">${pdf.icon}</span>
                    <div>
                        <div style="color:white; font-weight:500;">${pdf.title}</div>
                        <div style="color:rgba(255,255,255,0.6); font-size:0.85rem;">${pdf.categoryName}${pdf.author ? ' • ' + pdf.author : ''}</div>
                    </div>
                </div>
            </div>`;
        }).join('');
        
        searchResults.querySelectorAll('div[data-filter]').forEach(function(item) {
            item.addEventListener('click', function() {
                closeSearch();
                setTimeout(function() {
                    filterByCategory(item.dataset.filter);
                }, 300);
            });
        });
    }
}

// ===== FILE UPLOAD =====
function handleFileUpload(e) {
    e.preventDefault();
    
    const titleEl = document.getElementById('pdfTitle');
    const categoryEl = document.getElementById('pdfCategory');
    const authorEl = document.getElementById('pdfAuthor');
    const descEl = document.getElementById('pdfDescription');
    const file = pdfFileInput ? pdfFileInput.files[0] : null;
    
    const title = titleEl ? titleEl.value.trim() : '';
    const category = categoryEl ? categoryEl.value : '';
    const author = authorEl ? authorEl.value.trim() : '';
    const description = descEl ? descEl.value.trim() : '';
    
    if (!title) { showToast('দয়া করে শিরোনাম লিখুন! ⚠️', 'error'); return; }
    if (!category) { showToast('দয়া করে ক্যাটাগরি নির্বাচন করুন! ⚠️', 'error'); return; }
    if (!file) { showToast('দয়া করে পিডিএফ ফাইল নির্বাচন করুন! ⚠️', 'error'); return; }
    if (file.type !== 'application/pdf') { showToast('শুধুমাত্র পিডিএফ ফাইল! ⚠️', 'error'); return; }
    if (file.size > 10 * 1024 * 1024) { showToast('ফাইল ১০ এমবি-র বেশি! ⚠️', 'error'); return; }
    
    const fileURL = URL.createObjectURL(file);
    const catInfo = categories.find(function(c) { return c.id === category; });
    
    const newPDF = {
        id: Date.now(),
        title: title,
        category: category,
        categoryName: catInfo ? catInfo.name : category,
        author: author || 'অজানা',
        description: description,
        icon: catInfo ? catInfo.icon : '📄',
        size: formatFileSize(file.size),
        file: fileURL,
        fileName: file.name
    };
    
    pdfData.unshift(newPDF);
    savePDFs();
    
    if (uploadForm) uploadForm.reset();
    if (fileInfo) { fileInfo.classList.remove('show'); fileInfo.innerHTML = ''; }
    
    renderCategories();
    renderPDFs(pdfData);
    updateAllCounters();
    
    const libraryEl = document.getElementById('library');
    if (libraryEl) libraryEl.scrollIntoView({ behavior: 'smooth' });
    showToast('পিডিএফ সফলভাবে আপলোড হয়েছে! 🎉', 'success');
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function showFileInfo(file) {
    if (!fileInfo) return;
    if (file.type === 'application/pdf') {
        fileInfo.classList.add('show');
        fileInfo.innerHTML = '<strong>📄 ' + file.name + '</strong> (' + formatFileSize(file.size) + ') <i class="fas fa-check-circle" style="color:#1a6b3c;"></i>';
    } else {
        fileInfo.classList.add('show');
        fileInfo.innerHTML = '<span style="color:#e74c3c;"><i class="fas fa-exclamation-circle"></i> শুধুমাত্র পিডিএফ ফাইল সিলেক্ট করুন</span>';
    }
}

// ===== ADMIN AUTH =====
const ADMIN_PASSWORD = 'admin123';
let isAdminLoggedIn = false;

function initAdminStatus() {
    isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true';
    updateAdminUI();
}

function updateAdminUI() {
    if (!uploadSection || !adminTrigger) return;
    
    if (isAdminLoggedIn) {
        uploadSection.classList.remove('hidden');
        adminTrigger.innerHTML = '<i class="fas fa-user-shield" style="color: var(--gold);"></i>';
        adminTrigger.title = 'অ্যাডমিন (লগইনকৃত)';
        
        if (!document.getElementById('adminLogoutBtn')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.id = 'adminLogoutBtn';
            logoutBtn.className = 'admin-logout-btn';
            logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> লগআউট';
            logoutBtn.addEventListener('click', adminLogout);
            document.body.appendChild(logoutBtn);
            if (scrollTopBtn) scrollTopBtn.style.bottom = '140px';
        }
        
        if (!document.querySelector('.nav-link[href="#upload"]') && navMenu) {
            const li = document.createElement('li');
            li.className = 'nav-item';
            li.innerHTML = '<a href="#upload" class="nav-link"><i class="fas fa-upload"></i> আপলোড</a>';
            navMenu.appendChild(li);
        }
    } else {
        uploadSection.classList.add('hidden');
        adminTrigger.innerHTML = '<i class="fas fa-user-shield"></i>';
        adminTrigger.title = 'অ্যাডমিন';
        
        const logoutBtn = document.getElementById('adminLogoutBtn');
        if (logoutBtn) logoutBtn.remove();
        if (scrollTopBtn) scrollTopBtn.style.bottom = '30px';
        
        const uploadLink = document.querySelector('.nav-link[href="#upload"]');
        if (uploadLink && uploadLink.parentElement) uploadLink.parentElement.remove();
    }
}

function openAdminModal() {
    if (isAdminLoggedIn) {
        showToast('ইতিমধ্যে লগইন করেছেন! ✅', 'info');
        return;
    }
    if (adminModal) {
        adminModal.classList.add('active');
        if (adminPasswordInput) adminPasswordInput.focus();
        document.body.style.overflow = 'hidden';
    }
}

function closeAdminModal() {
    if (adminModal) {
        adminModal.classList.remove('active');
        if (adminLoginForm) adminLoginForm.reset();
        if (loginError) { loginError.classList.remove('show'); loginError.textContent = ''; }
        document.body.style.overflow = '';
    }
}

function adminLogin(e) {
    e.preventDefault();
    if (!adminPasswordInput) return;
    
    const password = adminPasswordInput.value.trim();
    
    if (!password) {
        showLoginError('দয়া করে পাসওয়ার্ড লিখুন!');
        return;
    }
    
    if (password === ADMIN_PASSWORD) {
        isAdminLoggedIn = true;
        sessionStorage.setItem('adminLoggedIn', 'true');
        closeAdminModal();
        updateAdminUI();
        showToast('সফলভাবে লগইন করেছেন! 🎉', 'success');
        setTimeout(function() {
            const el = document.getElementById('upload');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    } else {
        showLoginError('ভুল পাসওয়ার্ড! আবার চেষ্টা করুন ❌');
        adminPasswordInput.value = '';
        adminPasswordInput.focus();
    }
}

function adminLogout() {
    if (confirm('আপনি কি লগআউট করতে চান?')) {
        isAdminLoggedIn = false;
        sessionStorage.removeItem('adminLoggedIn');
        updateAdminUI();
        showToast('লগআউট সফল হয়েছে! 👋', 'info');
    }
}

function showLoginError(message) {
    if (!loginError) return;
    loginError.textContent = message;
    loginError.classList.add('show');
    setTimeout(function() { loginError.classList.remove('show'); }, 3000);
}

function togglePasswordVisibility() {
    if (!adminPasswordInput || !togglePasswordBtn) return;
    const isPassword = adminPasswordInput.getAttribute('type') === 'password';
    adminPasswordInput.setAttribute('type', isPassword ? 'text' : 'password');
    const icon = togglePasswordBtn.querySelector('i');
    if (icon) {
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    }
}

// ============================================
// DYNAMIC COUNTERS (লাইভ কাউন্টার)
// ============================================
function updateAllCounters() {
    const visitorCount = getVisitorCount();
    
    // Stats section counters
    const statsCounters = document.querySelectorAll('#stats .stat-value[data-count]');
    statsCounters.forEach(counter => {
        const parent = counter.closest('.stat-card');
        const descEl = parent ? parent.querySelector('.stat-desc') : null;
        const desc = descEl ? descEl.textContent.trim() : '';
        
        if (desc.includes('পিডিএফ')) {
            counter.setAttribute('data-count', pdfData.length);
            animateSingleCounter(counter, pdfData.length);
        } else if (desc.includes('ক্যাটাগরি')) {
            counter.setAttribute('data-count', categories.length);
            animateSingleCounter(counter, categories.length);
        } else if (desc.includes('পাঠক') || desc.includes('ভিজিটর')) {
            counter.setAttribute('data-count', visitorCount);
            animateSingleCounter(counter, visitorCount);
        } else if (desc.includes('রেটিং')) {
            animateSingleCounter(counter, parseFloat(counter.getAttribute('data-count') || '4.9'));
        }
    });
    
    // Hero section counters
    const heroCounters = document.querySelectorAll('.hero-stat .stat-number[data-count]');
    heroCounters.forEach(counter => {
        const parent = counter.closest('.hero-stat');
        const labelEl = parent ? parent.querySelector('.stat-label') : null;
        const label = labelEl ? labelEl.textContent.trim() : '';
        
        if (label.includes('পিডিএফ')) {
            counter.setAttribute('data-count', pdfData.length);
            counter.textContent = pdfData.length.toLocaleString('bn-IN');
        } else if (label.includes('ক্যাটাগরি')) {
            counter.setAttribute('data-count', categories.length);
            counter.textContent = categories.length.toLocaleString('bn-IN');
        } else if (label.includes('পাঠক') || label.includes('ভিজিটর')) {
            counter.setAttribute('data-count', visitorCount);
            counter.textContent = visitorCount.toLocaleString('bn-IN');
        } else {
            counter.textContent = counter.getAttribute('data-count');
        }
    });
}

function animateSingleCounter(counter, target) {
    if (!counter) return;
    
    const currentText = counter.textContent.replace(/[,+]/g, '');
    const current = parseFloat(currentText) || 0;
    
    if (isNaN(target) || target === undefined) {
        counter.textContent = '0';
        return;
    }
    
    const isDecimal = target % 1 !== 0;
    const duration = 1000;
    const startTime = performance.now();
    const diff = target - current;
    
    if (Math.abs(diff) < 0.1) {
        counter.textContent = target.toLocaleString('bn-IN');
        return;
    }
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = current + (diff * eased);
        counter.textContent = isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString('bn-IN');
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.textContent = target.toLocaleString('bn-IN');
        }
    }
    
    requestAnimationFrame(update);
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= -100 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight + 100 || document.documentElement.clientHeight + 100) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ============================================
// LIVE HIJRI DATE (হিজরি তারিখ)
// ============================================
function updateHijriDate() {
    const el = document.getElementById('hijriDate');
    if (!el) return;
    
    const now = new Date();
    const jd = Math.floor((now.getTime() / 86400000) + 2440587.5);
    const l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) + Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
    const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hijriMonth = Math.floor((24 * l3) / 709);
    const hijriDay = l3 - Math.floor((709 * hijriMonth) / 24);
    const hijriYear = 30 * n + j - 30;
    
    const hijriMonths = ['মুহাররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'];
    const monthName = hijriMonths[hijriMonth - 1] || '';
    
    el.innerHTML = `📅 ${hijriDay} ${monthName} ${hijriYear} হিজরি`;
    
    // Update every hour
    setTimeout(updateHijriDate, 3600000);
}

// ============================================
// LIVE PRAYER TIMES (নামাজের সময়)
// ============================================
function updatePrayerTime() {
    const el = document.getElementById('prayerTime');
    if (!el) return;
    
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    const prayerTimes = {
        fajr: { h: 4, m: 45 },
        sunrise: { h: 6, m: 5 },
        zuhr: { h: 12, m: 10 },
        asr: { h: 16, m: 0 },
        maghrib: { h: 18, m: 35 },
        isha: { h: 20, m: 0 }
    };
    
    function formatTime(h, m) {
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h > 12 ? h - 12 : (h === 0 ? 12 : h);
        return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
    }
    
    const prayers = [
        { name: 'ফজর', time: prayerTimes.fajr, icon: '🌅' },
        { name: 'যোহর', time: prayerTimes.zuhr, icon: '☀️' },
        { name: 'আসর', time: prayerTimes.asr, icon: '🌤️' },
        { name: 'মাগরিব', time: prayerTimes.maghrib, icon: '🌇' },
        { name: 'ইশা', time: prayerTimes.isha, icon: '🌙' }
    ];
    
    const currentMinutes = hours * 60 + minutes;
    let nextPrayer = prayers[0];
    
    for (let i = 0; i < prayers.length; i++) {
        const prayerMinutes = prayers[i].time.h * 60 + prayers[i].time.m;
        if (prayerMinutes > currentMinutes) {
            nextPrayer = prayers[i];
            break;
        }
    }
    
    let remainingMinutes = (nextPrayer.time.h * 60 + nextPrayer.time.m) - currentMinutes;
    if (remainingMinutes < 0) remainingMinutes += 24 * 60;
    
    const remHours = Math.floor(remainingMinutes / 60);
    const remMins = remainingMinutes % 60;
    const timeLeft = remHours > 0 ? `${remHours} ঘ. ${remMins} মি.` : `${remMins} মিনিট`;
    const currentTimeStr = formatTime(hours, minutes);
    
    const exactPrayer = prayers.find(p => p.time.h === hours && p.time.m === minutes);
    let statusHTML = '';
    
    if (exactPrayer) {
        statusHTML = `<span style="color: #ffd700; animation: prayerPulse 1s infinite;">🔔 ${exactPrayer.name}-এর ওয়াক্ত এখন!</span>`;
    } else {
        statusHTML = `পরবর্তী: ${nextPrayer.icon} <strong>${nextPrayer.name}</strong> (${formatTime(nextPrayer.time.h, nextPrayer.time.m)}) • ⏳ ${timeLeft}`;
    }
    
    el.innerHTML = `🕐 ${currentTimeStr} | ${statusHTML}`;
    
    // Update every 30 seconds
    setTimeout(updatePrayerTime, 30000);
}

// ===== PAGE LOADER =====
function initPageLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;
    document.body.style.overflow = 'hidden';
    
    const progressBar = document.getElementById('loaderProgress');
    let width = 0;
    const interval = setInterval(function() {
        width += Math.random() * 25;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            if (progressBar) progressBar.style.width = '100%';
            setTimeout(function() {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        }
        if (progressBar) progressBar.style.width = width + '%';
    }, 250);
}

// ===== STATS OBSERVER =====
function initStatsObserver() {
    const statsSection = document.getElementById('stats');
    updateAllCounters();
    
    if (!statsSection) return;
    
    let animated = false;
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !animated) {
                animated = true;
                updateAllCounters();
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(statsSection);
    
    // Periodic counter update
    setInterval(function() {
        if (statsSection && isElementInViewport(statsSection)) {
            updateAllCounters();
        }
    }, 5000);
}

// ===== FAQ ACCORDION =====
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = this.classList.contains('active');
            
            document.querySelectorAll('.faq-question').forEach(function(q) {
                q.classList.remove('active');
                q.nextElementSibling.style.maxHeight = null;
            });
            
            if (!isActive) {
                this.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Dark mode
    if (darkModeToggle) darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Mobile menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Close menu on link click
    if (navLinks) {
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (hamburger) hamburger.classList.remove('active');
                if (navMenu) navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Search
    if (searchBtn) searchBtn.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (searchInput) searchInput.addEventListener('input', function() { performSearch(this.value); });
    
    // Search suggestions
    document.querySelectorAll('.suggestion-tag').forEach(function(tag) {
        tag.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = this.textContent;
                performSearch(this.textContent);
            }
        });
    });
    
    // Filter buttons
    if (filterButtons) {
        filterButtons.addEventListener('click', function(e) {
            if (e.target.classList.contains('filter-btn')) {
                currentPage = 1;
                filterButtons.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
                e.target.classList.add('active');
                const filter = e.target.dataset.filter;
                const filtered = filter === 'all' ? pdfData : pdfData.filter(function(p) { return p.category === filter; });
                renderPDFs(filtered);
                setTimeout(updateAllCounters, 300);
            }
        });
    }
    
    // Sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            let sorted = [...pdfData];
            switch(this.value) {
                case 'newest': sorted.sort(function(a,b) { return b.id - a.id; }); break;
                case 'oldest': sorted.sort(function(a,b) { return a.id - b.id; }); break;
                case 'name-asc': sorted.sort(function(a,b) { return a.title.localeCompare(b.title, 'bn'); }); break;
            }
            const activeFilter = document.querySelector('.filter-btn.active');
            const filter = activeFilter ? activeFilter.dataset.filter : 'all';
            const filtered = filter === 'all' ? sorted : sorted.filter(function(p) { return p.category === filter; });
            renderPDFs(filtered);
        });
    }
    
    // Load more
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            currentPage++;
            const activeFilter = document.querySelector('.filter-btn.active');
            const filter = activeFilter ? activeFilter.dataset.filter : 'all';
            const filtered = filter === 'all' ? pdfData : pdfData.filter(function(p) { return p.category === filter; });
            renderPDFs(filtered);
        });
    }
    
    // File upload
    if (fileUploadArea && pdfFileInput) {
        fileUploadArea.addEventListener('click', function() { pdfFileInput.click(); });
        fileUploadArea.addEventListener('dragover', function(e) { e.preventDefault(); this.classList.add('drag-over'); });
        fileUploadArea.addEventListener('dragleave', function() { this.classList.remove('drag-over'); });
        fileUploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-over');
            if (e.dataTransfer.files.length > 0) {
                pdfFileInput.files = e.dataTransfer.files;
                showFileInfo(e.dataTransfer.files[0]);
            }
        });
        pdfFileInput.addEventListener('change', function() {
            if (this.files.length > 0) showFileInfo(this.files[0]);
        });
    }
    
    if (uploadForm) uploadForm.addEventListener('submit', handleFileUpload);
    
    // Admin
    if (adminTrigger) adminTrigger.addEventListener('click', openAdminModal);
    if (adminModalClose) adminModalClose.addEventListener('click', closeAdminModal);
    if (adminLoginForm) adminLoginForm.addEventListener('submit', adminLogin);
    if (togglePasswordBtn) togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
    
    if (adminModal) {
        adminModal.addEventListener('click', function(e) {
            if (e.target === adminModal) closeAdminModal();
        });
    }
    
    if (searchOverlay) {
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) closeSearch();
        });
    }
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (searchOverlay && searchOverlay.classList.contains('active')) closeSearch();
            if (adminModal && adminModal.classList.contains('active')) closeAdminModal();
        }
    });
    
    // Scroll to top
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    window.addEventListener('scroll', function() {
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
        }
    });
    
    // Newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('সাবস্ক্রাইব সফল হয়েছে! 🎉', 'success');
            this.reset();
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('আপনার বার্তা পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করবো 📩', 'success');
            this.reset();
        });
    }
}

// ===== PULSE ANIMATION FOR PRAYER =====
const prayerPulseStyle = document.createElement('style');
prayerPulseStyle.textContent = `
    @keyframes prayerPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.4; }
    }
`;
document.head.appendChild(prayerPulseStyle);

// ===== MAIN INITIALIZATION =====
function init() {
    initDOMElements();
    initDarkMode();
    initAdminStatus();
    
    // Increment visitor count for new sessions
    incrementVisitorCount();
    
    renderCategories();
    renderPDFs(pdfData);
    setupEventListeners();
    initFAQ();
    initStatsObserver();
    updateHijriDate();
    updatePrayerTime();
    initPageLoader();
    
    // Update all counters immediately
    updateAllCounters();
    
    console.log('🕌 ইসলামিক জ্ঞানভাণ্ডার - সফলভাবে লোড হয়েছে!');
    console.log('📚 মোট পিডিএফ:', pdfData.length);
    console.log('📂 মোট ক্যাটাগরি:', categories.length);
    console.log('👥 মোট ভিজিটর:', getVisitorCount());
}

// ===== START APP =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}