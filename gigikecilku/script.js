/**
 * Fungsi untuk memvalidasi formulir login.
 * Dipanggil saat formulir disubmit di login.html.
 */
function validateForm(event) {
    // 1. Ambil nilai dari input
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Ambil elemen pesan error
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    let isValid = true;

    // Reset pesan error
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    
    // 2. Validasi Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === "") {
        emailError.textContent = "Alamat email tidak boleh kosong.";
        emailError.style.display = 'block';
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Format email tidak valid.";
        emailError.style.display = 'block';
        isValid = false;
    }

    // 3. Validasi Kata Sandi (Minimal 6 karakter)
    if (password.length < 6) {
        passwordError.textContent = "Kata Sandi minimal 6 karakter.";
        passwordError.style.display = 'block';
        isValid = false;
    }
    
    // 4. Jika validasi GAGAL, hentikan pengiriman formulir.
    if (!isValid) {
        return false; 
    }

    // 5. Jika validasi BERHASIL:
    // Di lingkungan nyata, Anda akan mengirim data ke server di sini.
    alert("Login Berhasil! Mengirim data ke server...");
    
    // Kembalikan FALSE untuk demo agar halaman tidak me-refresh.
    // Ganti menjadi return true; jika sudah terhubung ke backend.
    return false;

    // ... (Baris kode validasi di atas)

// 4. Jika validasi GAGAL
if (!isValid) {
    return false; 
}

// 5. Jika validasi BERHASIL:
// Ubah logika di sini untuk mengarahkan pengguna ke Dashboard.
{
    // Hentikan pengiriman formulir POST standar
    event.preventDefault(); 
    
    // Arahkan ke halaman dashboard.html
    window.location.href = "dashboard.html";
    
    return false; // Tetap kembalikan false agar fungsi onsubmit tidak memicu pengiriman form ganda
}
}