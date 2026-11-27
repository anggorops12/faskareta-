
/* =========================
   PINDAH HALAMAN
========================= */

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }
}


/* =========================
   PENYIMPANAN DATA
========================= */

let transaksi = JSON.parse(localStorage.getItem("faskareta_transaksi")) || [];
let inventaris = JSON.parse(localStorage.getItem("faskareta_inventaris")) || [];

function simpanData() {
    localStorage.setItem("faskareta_transaksi", JSON.stringify(transaksi));
    localStorage.setItem("faskareta_inventaris", JSON.stringify(inventaris));
}


/* =========================
   FORMAT RUPIAH
========================= */

function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
}


/* =========================
   DASHBOARD KEUANGAN
========================= */

function tampilkanDashboard() {

    let totalMasuk = 0;
    let totalKeluar = 0;

    transaksi.forEach(function(data) {
        if (data.jenis === "masuk") {
            totalMasuk += data.jumlah;
        } else {
            totalKeluar += data.jumlah;
        }
    });

    let saldo = totalMasuk - totalKeluar;

    document.getElementById("saldo-dashboard").textContent = formatRupiah(saldo);
    document.getElementById("masuk-dashboard").textContent = formatRupiah(totalMasuk);
    document.getElementById("keluar-dashboard").textContent = formatRupiah(totalKeluar);

    tampilkanRiwayat();
}


/* =========================
   SIMPAN TRANSAKSI
========================= */

document.getElementById("form-keuangan").addEventListener("submit", function(event) {

    event.preventDefault();

    const jenis = document.getElementById("jenis").value;
    const jumlah = Number(document.getElementById("jumlah").value);
    const keterangan = document.getElementById("keterangan").value.trim();

    if (!Number.isFinite(jumlah) || jumlah <= 0) {
        alert("Jumlah uang harus lebih dari 0.");
        return;
    }

    // Menghitung saldo saat ini
    let saldoSaatIni = 0;

    transaksi.forEach(function(data) {
        if (data.jenis === "masuk") {
            saldoSaatIni += data.jumlah;
        } else {
            saldoSaatIni -= data.jumlah;
        }
    });

    // Mencegah pengeluaran melebihi saldo
    if (jenis === "keluar" && jumlah > saldoSaatIni) {
        alert("Saldo kas tidak mencukupi!");
        return;
    }

    const dataBaru = {
        id: Date.now(),
        jenis: jenis,
        jumlah: jumlah,
        keterangan: keterangan,
        tanggal: new Date().toLocaleString("id-ID")
    };

    transaksi.unshift(dataBaru);

    simpanData();
    tampilkanDashboard();

    this.reset();

    alert("Transaksi berhasil disimpan!");
});


/* =========================
   TAMPILKAN RIWAYAT
========================= */

function tampilkanRiwayat() {

    const riwayat = document.getElementById("riwayat-transaksi");
    const aktivitas = document.getElementById("aktivitas-dashboard");

    if (transaksi.length === 0) {
        riwayat.innerHTML = "<p>Belum ada transaksi.</p>";
        aktivitas.innerHTML = "<p>Belum ada transaksi.</p>";
        return;
    }

    let htmlRiwayat = "";
    let htmlAktivitas = "";

    transaksi.forEach(function(data, index) {

        const label = data.jenis === "masuk" ? "Uang Masuk" : "Uang Keluar";
        const tanda = data.jenis === "masuk" ? "+" : "-";

        const item = `
            <div class="data-item">
                <div>
                    <strong>${label}</strong>
                    <p>${data.keterangan}</p>
                    <small>${data.tanggal}</small>
                </div>
                <strong>${tanda} ${formatRupiah(data.jumlah)}</strong>
            </div>
        `;

        htmlRiwayat += item;

        if (index < 5) {
            htmlAktivitas += item;
        }
    });

    riwayat.innerHTML = htmlRiwayat;
    aktivitas.innerHTML = htmlAktivitas;
}


/* =========================
   SIMPAN INVENTARIS
========================= */

document.getElementById("form-inventaris").addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama-barang").value.trim();
    const jumlah = Number(document.getElementById("jumlah-barang").value);
    const kondisi = document.getElementById("kondisi-barang").value;

    if (!nama || !Number.isFinite(jumlah) || jumlah <= 0) {
        alert("Silakan isi nama dan jumlah barang dengan benar.");
        return;
    }

    const barangBaru = {
        id: Date.now(),
        nama: nama,
        jumlah: jumlah,
        kondisi: kondisi
    };

    inventaris.push(barangBaru);

    simpanData();
    tampilkanInventaris();

    this.reset();

    alert("Barang berhasil disimpan!");
});


/* =========================
   TAMPILKAN INVENTARIS
========================= */

function tampilkanInventaris() {

    const daftar = document.getElementById("daftar-inventaris");

    if (inventaris.length === 0) {
        daftar.innerHTML = "<p>Belum ada barang.</p>";
        return;
    }

    let html = "";

    inventaris.forEach(function(data) {

        html += `
            <div class="data-item">
                <div>
                    <strong>${data.nama}</strong>
                    <p>Jumlah: ${data.jumlah}</p>
                    <small>Kondisi: ${data.kondisi}</small>
                </div>
            </div>
        `;
    });

    daftar.innerHTML = html;
}


/* =========================
   JALANKAN SAAT WEBSITE DIBUKA
========================= */

tampilkanDashboard();
tampilkanInventaris();
