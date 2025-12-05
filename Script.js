
// DATA AWAL

let dataBarang = [
    { id: 1, nama: "Tas", kegunaan: "menyimpan barang", jumlah: 1 },
    { id: 2, nama: "buku", kegunaan: "mencatat pelajaran", jumlah: 8 },
    { id: 3, nama: "pulpen", kegunaan: "menulis pelajaran di buku", jumlah: 2 },
    { id: 4, nama: "seragam", kegunaan: "untuk dipakai ketika berkegiatan", jumlah: 7 }
];

// Tampilkan Tabel
function tampilkanTabel() {
    let tbody = document.querySelector("#barangTable tbody");
    tbody.innerHTML = "";

        dataBarang.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.nama}</td>
                <td>${item.kegunaan}</td>
                <td>${item.jumlah}</td>
            </tr>
        `;
    });
}

tampilkanTabel();



    

    

