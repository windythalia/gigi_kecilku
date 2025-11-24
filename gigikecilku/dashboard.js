// Data Gigi Susu (Berdasarkan notasi universal: A-J dan K-T)
// Namun, kita gunakan notasi Anda (1-10 atas kanan ke kiri, 1-10 bawah kiri ke kanan)
const toothData = [
    { id: 10, name: 'Geraham Kedua Atas Kiri', status: 'untouched', jaw: 'top' },
    { id: 9, name: 'Geraham Pertama Atas Kiri', status: 'untouched', jaw: 'top' },
    // ... data lengkap 20 gigi akan dimasukkan di sini
    { id: 1, name: 'Gigi Seri Tengah Atas Kanan', status: 'untouched', jaw: 'top' },
    { id: 1, name: 'Gigi Seri Tengah Atas Kiri', status: 'untouched', jaw: 'top' },
    // ...
    { id: 1, name: 'Gigi Seri Tengah Bawah Kanan', status: 'untouched', jaw: 'bottom' },
    { id: 10, name: 'Geraham Kedua Bawah Kanan', status: 'untouched', jaw: 'bottom' },
    // Untuk demo, kita akan simulasikan 20 gigi dengan data sederhana
];

// Simulasi data 20 gigi berdasarkan urutan Anda
const teeth = [
    { id: '10R', name: 'Geraham Kedua Atas Kanan', status: 'untouched', label: 10, jaw: 'top' },
    { id: '9R', name: 'Geraham Pertama Atas Kanan', status: 'untouched', label: 9, jaw: 'top' },
    { id: '8R', name: 'Taring Atas Kanan', status: 'untouched', label: 8, jaw: 'top' },
    { id: '7R', name: 'Gigi Seri Samping Atas Kanan', status: 'grown', label: 7, jaw: 'top' },
    { id: '6R', name: 'Gigi Seri Tengah Atas Kanan', status: 'grown', label: 6, jaw: 'top' },
    
    { id: '5L', name: 'Gigi Seri Tengah Atas Kiri', status: 'grown', label: 5, jaw: 'top' },
    { id: '4L', name: 'Gigi Seri Samping Atas Kiri', status: 'untouched', label: 4, jaw: 'top' },
    { id: '3L', name: 'Taring Atas Kiri', status: 'untouched', label: 3, jaw: 'top' },
    { id: '2L', name: 'Geraham Pertama Atas Kiri', status: 'untouched', label: 2, jaw: 'top' },
    { id: '1L', name: 'Geraham Kedua Atas Kiri', status: 'untouched', label: 1, jaw: 'top' },
    
    // Rahang Bawah
    { id: '10RB', name: 'Geraham Kedua Bawah Kanan', status: 'untouched', label: 10, jaw: 'bottom' },
    { id: '9RB', name: 'Geraham Pertama Bawah Kanan', status: 'untouched', label: 9, jaw: 'bottom' },
    { id: '8RB', name: 'Taring Bawah Kanan', status: 'untouched', label: 8, jaw: 'bottom' },
    { id: '7RB', name: 'Gigi Seri Samping Bawah Kanan', status: 'untouched', label: 7, jaw: 'bottom' },
    { id: '6RB', name: 'Gigi Seri Tengah Bawah Kanan', status: 'grown', label: 6, jaw: 'bottom' },
    
    { id: '5LB', name: 'Gigi Seri Tengah Bawah Kiri', status: 'untouched', label: 5, jaw: 'bottom' },
    { id: '4LB', name: 'Gigi Seri Samping Bawah Kiri', status: 'grown', label: 4, jaw: 'bottom' },
    { id: '3LB', name: 'Taring Bawah Kiri', status: 'untouched', label: 3, jaw: 'bottom' },
    { id: '2LB', name: 'Geraham Pertama Bawah Kiri', status: 'untouched', label: 2, jaw: 'bottom' },
    { id: '1LB', name: 'Geraham Kedua Bawah Kiri', status: 'untouched', label: 1, jaw: 'bottom' },
];

let selectedToothId = null;

// Fungsi untuk me-render peta gigi
function renderToothMap() {
    const topJaw = document.getElementById('topJaw');
    const bottomJaw = document.getElementById('bottomJaw');
    topJaw.innerHTML = '';
    bottomJaw.innerHTML = '';

    const topTeeth = teeth.filter(t => t.jaw === 'top');
    const bottomTeeth = teeth.filter(t => t.jaw === 'bottom');

    // Render Gigi Atas (Kiri ke Kanan)
    // Urutan visual Anda di desain adalah dari kanan ke kiri, lalu kiri ke kanan (10 5 7 3 2 2 3 7 5 10)
    // Untuk menyederhanakan kode, kita akan render secara simetris dari tengah
    
    // Perlu diatur agar terlihat seperti di desain (simetris)
    const renderRow = (row, element, reverse = false) => {
        // Logika sederhana: render semua gigi. Penataan visual akan diatur oleh CSS
        row.forEach(tooth => {
            const toothElement = document.createElement('div');
            toothElement.className = `tooth status-${tooth.status} ${tooth.id === selectedToothId ? 'active' : ''}`;
            toothElement.textContent = tooth.label;
            toothElement.dataset.id = tooth.id;
            toothElement.addEventListener('click', () => selectTooth(tooth.id));
            element.appendChild(toothElement);
        });
    };
    
    renderRow(topTeeth.reverse(), topJaw);
    renderRow(bottomTeeth, bottomJaw);
    
    updateSummaryCards();
}

// Fungsi untuk memilih gigi
function selectTooth(id) {
    // Menghilangkan kelas 'active' dari gigi yang sebelumnya dipilih
    if (selectedToothId) {
        document.querySelector(`.tooth[data-id="${selectedToothId}"]`).classList.remove('active');
    }
    
    selectedToothId = id;
    const selectedElement = document.querySelector(`.tooth[data-id="${id}"]`);
    selectedElement.classList.add('active');

    const tooth = teeth.find(t => t.id === id);
    
    // Update Detail Box
    const detailBox = document.getElementById('tooth-detail');
    const detailName = document.getElementById('detail-name');
    const btnTumbuh = document.getElementById('btn-tumbuh');
    const btnCopot = document.getElementById('btn-copot');

    detailName.textContent = tooth.name;
    detailBox.style.display = 'block';

    // Logika Tombol Status
    if (tooth.status === 'untouched') {
        btnTumbuh.disabled = false;
        btnCopot.disabled = true;
    } else if (tooth.status === 'grown') {
        btnTumbuh.disabled = true;
        btnCopot.disabled = false;
    } else if (tooth.status === 'lost') {
        btnTumbuh.disabled = true;
        btnCopot.disabled = true;
    }
}

// Fungsi untuk mengubah status gigi menjadi "Tumbuh"
function setStatusGrown() {
    if (!selectedToothId) return;

    const tooth = teeth.find(t => t.id === selectedToothId);
    if (tooth && tooth.status === 'untouched') {
        tooth.status = 'grown';
        renderToothMap();
        selectTooth(selectedToothId); // Update tombol status
        alert(`${tooth.name} berhasil ditandai sebagai Tumbuh!`);
    }
}

// Fungsi untuk mengubah status gigi menjadi "Copot"
function setStatusLost() {
    if (!selectedToothId) return;

    const tooth = teeth.find(t => t.id === selectedToothId);
    if (tooth && tooth.status === 'grown') {
        tooth.status = 'lost';
        renderToothMap();
        selectTooth(selectedToothId); // Update tombol status
        alert(`${tooth.name} berhasil ditandai sebagai Copot!`);
        document.getElementById('tooth-detail').style.display = 'none'; // Sembunyikan setelah dicopot
        selectedToothId = null;
    }
}

// Fungsi untuk update kartu ringkasan
function updateSummaryCards() {
    const total = teeth.length;
    const grown = teeth.filter(t => t.status === 'grown').length;
    const lost = teeth.filter(t => t.status === 'lost').length;
    const untouched = total - grown - lost;

    document.querySelector('.card-blue .count').textContent = total;
    document.querySelector('.card-green .count').textContent = grown;
    document.querySelector('.card-red .count').textContent = lost;
    document.querySelector('.card-grey .count').textContent = untouched;
}

// Event Listeners untuk tombol
document.addEventListener('DOMContentLoaded', () => {
    renderToothMap();
    
    document.getElementById('btn-tumbuh').addEventListener('click', setStatusGrown);
    document.getElementById('btn-copot').addEventListener('click', setStatusLost);
});