document.addEventListener('DOMContentLoaded', function () {
    
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!registrationForm.checkValidity()) {
                registrationForm.classList.add('was-validated');
                return;
            }

            const password = document.getElementById('password').value;
            const konfirmasiPassword = document.getElementById('konfirmasiPassword').value;

            if (password !== konfirmasiPassword) {
                alert('Konfirmasi kata sandi tidak cocok!');
                document.getElementById('konfirmasiPassword').focus();
                return;
            }

            const formData = new FormData(registrationForm);

            fetch('proses_daftar.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                alert(data); // Menampilkan pesan dari server (sukses atau error)
                if (data.toLowerCase().includes('berhasil')) {
                    window.location.href = 'login.html'; // Arahkan ke login kalo berhasil
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Terjadi kesalahan saat mencoba mendaftar.');
            });
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!loginForm.checkValidity()) {
                loginForm.classList.add('was-validated');
                return;
            }

            const formData = new FormData(loginForm);
            
            // Mengirim data ke proses_login.php, yang akan menangani redirect
            // hanya perlu menangani kasus error di sini
             fetch('proses_login.php', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                // Jika login berhasil, PHP akan mengirimkan redirect.
                // Browser akan otomatis mengikuti redirect tersebut.
                // Jika tidak ada redirect, berarti ada pesan error dari server.
                if (response.redirected) {
                    window.location.href = response.url;
                } else {
                    return response.text();
                }
            })
            .then(errorMessage => {
                if (errorMessage) {
                    alert(errorMessage);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Terjadi kesalahan saat mencoba masuk.');
            });
        });
    }
});