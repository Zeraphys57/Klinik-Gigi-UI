document.addEventListener("DOMContentLoaded", function() {
    // Logika untuk Toggle Menu Sidebar
    const menuToggle = document.getElementById("menu-toggle");
    const wrapper = document.getElementById("wrapper");

    if (menuToggle) {
        menuToggle.addEventListener("click", function() {
            // Menambah/menghapus kelas 'toggled' untuk animasi sidebar
            wrapper.classList.toggle("toggled");
        });
    }

    // --- Logika untuk Menandai Item Sidebar yang Aktif ---
    // Dapatkan nama file saat ini dari URL, contoh: "dashboard.php"
    const currentPath = window.location.pathname.split("/").pop();
    const sidebarLinks = document.querySelectorAll("#sidebar-wrapper .list-group-item");

    sidebarLinks.forEach(link => {
        const linkHref = link.getAttribute('href');

        // Hapus dulu semua kelas 'active' agar bersih
        link.classList.remove('active');

        //Jika href link sama persis dengan nama file di URL
        if (linkHref === currentPath) {
            link.classList.add('active');
        }

        // Kasus khusus untuk dashboard.
        // Jika kita di halaman index.php atau dashboard.php, tandai link dashboard sebagai aktif.
        if ((currentPath === 'index.php' || currentPath === 'dashboard.php') && linkHref === 'dashboard.php') {
             link.classList.add('active');
        }
        
        // Jika URL kosong (misal: http://localhost/proyek/), tandai juga link dashboard.
        if (currentPath === '' && linkHref === 'dashboard.php') {
            link.classList.add('active');
        }
    });
});