

/**
 * Menampilkan notifikasi toast yang modern.
 * @param {string} text - Pesan yang ingin ditampilkan.
 * @param {string} type - Tipe notifikasi ('success' untuk hijau, 'error' untuk merah).
 */
function showNotification(text, type) {
    let backgroundColor;

    if (type === 'success') {
        // Warna hijau untuk notifikasi sukses
        backgroundColor = "linear-gradient(to right, #00b09b, #96c93d)";
    } else if (type === 'error') {
        // Warna merah untuk notifikasi error
        backgroundColor = "linear-gradient(to right, #ff5f6d, #ffc371)";
    } else {
        // Warna default
        backgroundColor = "#333";
    }

    Toastify({
        text: text,
        duration: 3000, // Notifikasi hilang setelah 3 detik
        close: true,
        gravity: "top", // Posisi di atas
        position: "right", // Muncul di kanan
        stopOnFocus: true, // Berhenti jika kursor di atasnya
        style: {
            background: backgroundColor,
            borderRadius: "8px"
        },
        onClick: function(){} // Callback saat diklik
    }).showToast();
}
