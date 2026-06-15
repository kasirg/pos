// ==========================================
// 1. FUNGSI PROTEKSI WAKTU & SESSION MANUAL
// ==========================================
function proteksiHalaman() {
    const session = localStorage.getItem('pos_session');
    if (!session) {
        window.location.href = 'login.html';
        return null;
    }

    const sessionData = JSON.parse(session);
    if (new Date().getTime() > sessionData.expiry) {
        alert('Sesi Anda telah berakhir. Silakan login kembali.');
        localStorage.removeItem('pos_session');
        window.location.href = 'login.html';
        return null;
    }
    return sessionData;
}

const userAktif = proteksiHalaman();

function logout() {
    localStorage.removeItem('pos_session');
    window.location.href = 'login.html';
}


// ==========================================
// 2. RENDER MENU SIDEBAR & MOBILE HEADER (Kasir STYLE)
// ==========================================
function renderNavbar(currentPage) {
    // Cari container utama di berkas HTML (ganti element navbar-container lama menjadi struktur baru)
    const container = document.getElementById('navbar-container');
    if (!container) return;

    // Suntikkan struktur Mobile Header dan Sidebar Kasir sekaligus
    container.innerHTML = `
    <!-- MOBILE HEADER ANDROID STYLE -->
    <div class="mobile-header shadow-sm">
        <button class="btn btn-outline-secondary btn-sm" id="btnToggleSidebar">☰ Menu</button>
        <span class="fw-bold" style="color: var(--theme-color, #00BFA6);">Kasir POS</span>
        <div style="width: 40px;"></div>
    </div>

    <!-- SIDEBAR NATIVE ANDROID STYLE -->
    <aside class="app-sidebar" id="sidebarContainer">
        <div class="sidebar-brand d-flex align-items-center justify-content-between">
            <span>KASIR<span class="text-secondary fw-normal">POS</span></span>
            <button class="btn-close d-lg-none" id="btnCloseSidebar"></button>
        </div>
        
        <!-- Informasi Profil Pengguna Aktif -->
        <div class="px-4 py-2 border-bottom bg-light">
            <p class="mb-0 small fw-bold text-dark text-truncate">${userAktif ? userAktif.name : 'User'}</p>
            <p class="mb-0 text-muted" style="font-size: 11px;">Akses: <span class="badge bg-secondary text-uppercase">${userAktif ? userAktif.role : 'Kasir'}</span></p>
        </div>

        <!-- Menu Navigasi -->
        <nav class="sidebar-menu">
            <a href="dashboard.html" class="nav-item-majoo ${currentPage === 'dashboard' ? 'active' : ''}">
                <span>📊</span> Dashboard Ringkasan
            </a>
             
            <a href="laporan.html" class="nav-item-majoo ${currentPage === 'laporan' ? 'active' : ''}">
                <span>📋</span> Laporan Buku Kas
            </a>
            <div class="border-top my-3 mx-3"></div>
            <a href="#" class="nav-item-majoo text-danger" id="sidebarLogout">
                <span>🚪</span> Keluar Aplikasi
            </a>
        </nav>
    </aside>
    `;

    // ==========================================
    // 3. OTOMATISASI EVENT LISTENER RESPONSIVE
    // ==========================================
    const sidebar = document.getElementById('sidebarContainer');
    const btnToggle = document.getElementById('btnToggleSidebar');
    const btnClose = document.getElementById('btnCloseSidebar');
    const btnLogout = document.getElementById('sidebarLogout');

    if (btnToggle && sidebar) {
        btnToggle.addEventListener('click', () => sidebar.classList.add('show'));
    }
    if (btnClose && sidebar) {
        btnClose.addEventListener('click', () => sidebar.classList.remove('show'));
    }
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}