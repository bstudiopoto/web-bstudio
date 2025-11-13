// Cek jika browser mendukung Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Daftarkan Service Worker
        navigator.serviceWorker.register('/sw.js')
            .then(reg => {
                console.log('Service Worker terdaftar!', reg.scope);
            })
            .catch(err => {
                console.log('Pendaftaran Service Worker gagal:', err);
            });
    });
}

// Logika sederhana untuk status koneksi
function updateOnlineStatus() {
    const statusElement = document.querySelector('.status');
    if (navigator.onLine) {
        statusElement.textContent = 'Status Koneksi: Online';
        statusElement.style.color = 'green';
    } else {
        statusElement.textContent = 'Status Koneksi: Offline (dari Cache)';
        statusElement.style.color = 'red';
    }
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();