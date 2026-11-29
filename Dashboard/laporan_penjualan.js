const dataUsers = [
  { id_user: 1, nama_lengkap: "Ahmad Azka" },
  { id_user: 2, nama_lengkap: "Alif Rizki" },
  { id_user: 3, nama_lengkap: "Rina Aulia" },
  { id_user: 4, nama_lengkap: "Dewi Ayu" },
  { id_user: 5, nama_lengkap: "Rizka Putri" }
];

const dataProduk = [
  { id_produk: 1, nama_produk: "Tas Tangan Wanita Kulit Asli Model Elegan", foto_produk: "../Ringkasan_dashboard/4-5-2.jpg" },
  { id_produk: 2, nama_produk: "Tas Rajut Selempang Mini Handmade", foto_produk: "../Ringkasan_dashboard/pngtree-pink-handmade-knitted-bag-png-image_6812788.png" },
  { id_produk: 3, nama_produk: "Tas Rajut Buatan Tangan Mesin Mode", foto_produk: "../Ringkasan_dashboard/pngtree-pink-handmade-knitted-bag-png-image_6812788.png" },
  { id_produk: 4, nama_produk: "Tas Rajut Selempang Mini Handmade", foto_produk: "../Ringkasan_dashboard/WhatsApp_Image_2024-10-15_at_14.42.13_a42a75ca_1736217235-removebg-preview.png" },
  { id_produk: 5, nama_produk: "Tas Tangan Desain Produk Tas Elegan", foto_produk: "../Ringkasan_dashboard/png-transparent-handbag-messenger-bag-tote-bag-leather-women-s-handbags-zipper-white-luggage-bags-thumbnail-removebg-preview.png" },
  { id_produk: 6, nama_produk: "Tas Rajut Pesta Motif Strawberry", foto_produk: "../Ringkasan_dashboard/strawberry-stitch-removebg-preview.png" }
];

const dataPesanan = [
  { id_pesanan: 1, kode_pesanan: "BM1009", id_user: 1, ongkos_kirim: 20000 },
  { id_pesanan: 2, kode_pesanan: "BM1008", id_user: 2, ongkos_kirim: 18000 },
  { id_pesanan: 3, kode_pesanan: "BM1007", id_user: 3, ongkos_kirim: 22000 },
  { id_pesanan: 4, kode_pesanan: "BM1006", id_user: 4, ongkos_kirim: 25000 },
  { id_pesanan: 5, kode_pesanan: "BM1005", id_user: 5, ongkos_kirim: 20000 }
];

const dataDetailPesanan = [
  { id_detail_pesanan: 1, id_pesanan: 1, id_produk: 1, jumlah: 1, harga_satuan: 649000 },
  { id_detail_pesanan: 2, id_pesanan: 1, id_produk: 2, jumlah: 2, harga_satuan: 324500 },
  { id_detail_pesanan: 3, id_pesanan: 2, id_produk: 3, jumlah: 2, harga_satuan: 499000 },
  { id_detail_pesanan: 4, id_pesanan: 2, id_produk: 4, jumlah: 1, harga_satuan: 400000 },
  { id_detail_pesanan: 5, id_pesanan: 3, id_produk: 5, jumlah: 1, harga_satuan: 1198000 },
  { id_detail_pesanan: 6, id_pesanan: 4, id_produk: 4, jumlah: 2, harga_satuan: 399000 },
  { id_detail_pesanan: 7, id_pesanan: 4, id_produk: 3, jumlah: 1, harga_satuan: 450000 },
  { id_detail_pesanan: 8, id_pesanan: 4, id_produk: 1, jumlah: 1, harga_satuan: 350000 },
  { id_detail_pesanan: 9, id_pesanan: 5, id_produk: 1, jumlah: 2, harga_satuan: 649000 },
  { id_detail_pesanan: 10, id_pesanan: 5, id_produk: 6, jumlah: 1, harga_satuan: 600000 }
];

const dataPembayaran = [
  {
    id_pembayaran: 1,
    id_pesanan: 1,
    metode_pembayaran: "QRIS",
    kode_referensi: "PAY-260920-001",
    status_pembayaran: "Lunas",
    waktu_bayar: "2026-09-20 09:20"
  },
  {
    id_pembayaran: 2,
    id_pesanan: 2,
    metode_pembayaran: "QRIS",
    kode_referensi: "PAY-260919-002",
    status_pembayaran: "Lunas",
    waktu_bayar: "2026-09-19 14:25"
  },
  {
    id_pembayaran: 3,
    id_pesanan: 3,
    metode_pembayaran: "QRIS",
    kode_referensi: "PAY-260918-003",
    status_pembayaran: "Lunas",
    waktu_bayar: "2026-09-18 11:12"
  },
  {
    id_pembayaran: 4,
    id_pesanan: 4,
    metode_pembayaran: "QRIS",
    kode_referensi: "PAY-260917-004",
    status_pembayaran: "Lunas",
    waktu_bayar: "2026-09-17 16:45"
  },
  {
    id_pembayaran: 5,
    id_pesanan: 5,
    metode_pembayaran: "QRIS",
    kode_referensi: "PAY-260916-005",
    status_pembayaran: "Lunas",
    waktu_bayar: "2026-09-16 10:35"
  }
];

function gabungDataLaporan() {
  return dataPembayaran.map((bayar) => {
    const pesanan = dataPesanan.find((p) => p.id_pesanan === bayar.id_pesanan);
    const user = pesanan ? dataUsers.find((u) => u.id_user === pesanan.id_user) : null;

    const rincian = dataDetailPesanan
      .filter((d) => d.id_pesanan === bayar.id_pesanan)
      .map((d) => {
        const produk = dataProduk.find((p) => p.id_produk === d.id_produk);
        const subtotal = d.jumlah * d.harga_satuan;
        return {
          ...d,
          subtotal,
          nama_produk: produk ? produk.nama_produk : "Produk tidak ditemukan",
          foto_produk: produk ? produk.foto_produk : ""
        };
      });

    const total_harga = rincian.reduce((sum, item) => sum + item.subtotal, 0);
    const ongkos_kirim = pesanan ? pesanan.ongkos_kirim : 0;
    const jumlah_bayar = total_harga + ongkos_kirim;
    const total_qty = rincian.reduce((sum, item) => sum + item.jumlah, 0);

    return {
      ...bayar,
      kode_pesanan: pesanan ? pesanan.kode_pesanan : "-",
      nama_lengkap: user ? user.nama_lengkap : "-",
      tanggal_iso: bayar.waktu_bayar.slice(0, 10),
      jam_bayar: bayar.waktu_bayar.slice(11, 16),
      jumlah_bayar,
      total_qty,
      detail_items: rincian
    };
  });
}

const laporanData = gabungDataLaporan();

let kataKunci = "";
let toastTimer = null;

const inputCari = document.getElementById("inputCari");
const tanggalMulai = document.getElementById("tanggalMulai");
const tanggalAkhir = document.getElementById("tanggalAkhir");
const buttonResetFilter = document.getElementById("buttonResetFilter");
const buttonEksporData = document.getElementById("buttonEksporData");

const modalEkspor = document.getElementById("modalEkspor");
const buttonCloseEkspor = document.getElementById("buttonCloseEkspor");
const buttonBatalEkspor = document.getElementById("buttonBatalEkspor");
const buttonSimpanPdf = document.getElementById("buttonSimpanPdf");

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function formatTanggalIndo(tanggalISO) {
  if (!tanggalISO) return "-";
  const [tahun, bulan, hari] = tanggalISO.split("-");
  return `${parseInt(hari, 10)}/${parseInt(bulan, 10)}/${tahun}`;
}

function tampilkanToast(pesan, isPeringatan = false) {
  const toast = document.getElementById("toastNotif");
  const toastText = document.getElementById("toastText");
  const toastIcon = document.getElementById("toastIcon");

  toastText.textContent = pesan;
  toastIcon.src = isPeringatan
    ? "https://api.iconify.design/lucide/alert-circle.svg?color=%23fbbf24"
    : "https://api.iconify.design/lucide/check-circle.svg?color=%234ade80";

  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function ambilDataTerfilter() {
  const mulai = tanggalMulai.value;
  const akhir = tanggalAkhir.value;

  return laporanData.filter((trx) => {
    const cocokMulai = !mulai || trx.tanggal_iso >= mulai;
    const cocokAkhir = !akhir || trx.tanggal_iso <= akhir;

    const cocokProduk = trx.detail_items.some((item) =>
      item.nama_produk.toLowerCase().includes(kataKunci)
    );
    const cocokCari =
      trx.kode_pesanan.toLowerCase().includes(kataKunci) ||
      trx.kode_referensi.toLowerCase().includes(kataKunci) ||
      trx.nama_lengkap.toLowerCase().includes(kataKunci) ||
      formatTanggalIndo(trx.tanggal_iso).includes(kataKunci) ||
      cocokProduk;

    return cocokMulai && cocokAkhir && cocokCari;
  });
}

function ambilTeksPeriode() {
  const mulai = tanggalMulai.value;
  const akhir = tanggalAkhir.value;

  if (mulai && akhir) {
    return `${formatTanggalIndo(mulai)} - ${formatTanggalIndo(akhir)}`;
  }
  if (mulai) {
    return `Mulai ${formatTanggalIndo(mulai)}`;
  }
  if (akhir) {
    return `Sampai ${formatTanggalIndo(akhir)}`;
  }
  return "Semua Tanggal";
}

function renderTable() {
  const tbody = document.getElementById("isiTabelLaporan");
  const hasilFilter = ambilDataTerfilter();

  if (hasilFilter.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="dataKosong">Data pembayaran tidak ditemukan pada periode ini.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = hasilFilter
    .map((trx) => {
      const produkUtama = trx.detail_items[0];
      const sisaProduk = trx.detail_items.length - 1;
      const classBayar = trx.status_pembayaran === "Lunas" ? "bayarLunas" : "bayarMenunggu";

      const teksKet =
        sisaProduk > 0
          ? `+${sisaProduk} produk lainnya`
          : `Lihat rincian`;

      return `
        <tr>
          <td class="idBeli">
            #${trx.kode_pesanan}
            <span class="subTeks kodeRef">${trx.kode_referensi}</span>
          </td>
          <td class="namaPembeli">${trx.nama_lengkap}</td>
          <td>
            <a href="../Ringkasan_dashboard/detail_pembelian.html?id=${trx.kode_pesanan}" class="linkProduk" title="Klik untuk melihat detail pesanan">
              <img src="${produkUtama.foto_produk}" alt="${produkUtama.nama_produk}">
              <div class="infoProduk">
                <span class="namaProduk">${produkUtama.nama_produk}</span>
                <span class="ketProduk">${teksKet} &rarr;</span>
              </div>
            </a>
          </td>
          <td class="kolomTanggal">
            ${formatTanggalIndo(trx.tanggal_iso)}
            <span class="subTeks">${trx.jam_bayar} WIB</span>
          </td>
          <td class="kolomBayar">
            <span class="badgeBayar ${classBayar}">${trx.status_pembayaran}</span>
            <span class="subTeks">${trx.metode_pembayaran}</span>
          </td>
          <td class="hargaTotal">
            ${formatRupiah(trx.jumlah_bayar)}
            <span class="subTeks">${trx.total_qty} pcs</span>
          </td>
        </tr>
      `;
    })
    .join("");
}

function bersihTeksPdf(teks) {
  return String(teks)
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function potongTeks(teks, batas) {
  const str = String(teks);
  return str.length > batas ? str.slice(0, batas - 3) + "..." : str;
}

function tulisTeksPdf(teks, x, y, ukuran, font, warnaRgb) {
  return `${warnaRgb} rg\nBT\n/${font} ${ukuran} Tf\n${x} ${y} Td\n(${bersihTeksPdf(teks)}) Tj\nET\n`;
}

function buatFilePdf(data) {
  const totalProduk = data.reduce((sum, trx) => sum + trx.total_qty, 0);
  const totalPendapatan = data.reduce((sum, trx) => sum + trx.jumlah_bayar, 0);
  const periode = ambilTeksPeriode();
  const sekarang = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const coklat = "0.369 0.153 0.016";
  const hitam = "0 0 0";
  const abuGelap = "0.35 0.35 0.35";
  const putih = "1 1 1";
  const hijau = "0.122 0.478 0.267";

  let konten = "";

  konten += tulisTeksPdf("LAPORAN PENJUALAN BAGMADE.ID", 40, 552, 16, "F2", coklat);
  konten += tulisTeksPdf(
    `Periode: ${periode}  |  Metode Pembayaran: QRIS  |  Dicetak: ${sekarang}`,
    40,
    534,
    9.5,
    "F1",
    abuGelap
  );
  konten += `${coklat} RG 1.5 w 40 524 m 802 524 l S\n`;

  konten += `${coklat} rg 40 488 762 24 re f\n`;
  konten += tulisTeksPdf("Kode & Referensi", 48, 497, 9.5, "F2", putih);
  konten += tulisTeksPdf("Nama Lengkap", 165, 497, 9.5, "F2", putih);
  konten += tulisTeksPdf("Produk", 270, 497, 9.5, "F2", putih);
  konten += tulisTeksPdf("Waktu Bayar", 515, 497, 9.5, "F2", putih);
  konten += tulisTeksPdf("Metode & Status", 620, 497, 9.5, "F2", putih);
  konten += tulisTeksPdf("Jumlah Bayar", 715, 497, 9.5, "F2", putih);

  let y = 488;
  const tinggiBaris = 34;

  data.forEach((trx, index) => {
    const yBawah = y - tinggiBaris;
    const produkUtama = trx.detail_items[0];
    const sisaProduk = trx.detail_items.length - 1;
    const teksTambahan =
      sisaProduk > 0
        ? `+${sisaProduk} produk lainnya`
        : `${trx.detail_items.length} jenis produk`;

    if (index % 2 === 1) {
      konten += `0.97 0.97 0.97 rg 40 ${yBawah} 762 ${tinggiBaris} re f\n`;
    }

    konten += `0.86 0.86 0.86 RG 0.5 w 40 ${yBawah} m 802 ${yBawah} l S\n`;

    const yBaris1 = y - 13;
    const yBaris2 = y - 26;

    konten += tulisTeksPdf(`#${trx.kode_pesanan}`, 48, yBaris1, 9, "F2", coklat);
    konten += tulisTeksPdf(trx.kode_referensi, 48, yBaris2, 8, "F1", abuGelap);

    konten += tulisTeksPdf(potongTeks(trx.nama_lengkap, 18), 165, yBaris1, 9, "F1", hitam);

    konten += tulisTeksPdf(potongTeks(produkUtama.nama_produk, 40), 270, yBaris1, 9, "F1", hitam);
    konten += tulisTeksPdf(teksTambahan, 270, yBaris2, 8, "F1", coklat);

    konten += tulisTeksPdf(formatTanggalIndo(trx.tanggal_iso), 515, yBaris1, 9, "F1", abuGelap);
    konten += tulisTeksPdf(`${trx.jam_bayar} WIB`, 515, yBaris2, 8, "F1", abuGelap);

    konten += tulisTeksPdf(trx.status_pembayaran, 620, yBaris1, 9, "F2", hijau);
    konten += tulisTeksPdf(trx.metode_pembayaran, 620, yBaris2, 8, "F1", abuGelap);

    konten += tulisTeksPdf(formatRupiah(trx.jumlah_bayar), 715, yBaris1, 9, "F2", hitam);
    konten += tulisTeksPdf(`${trx.total_qty} pcs`, 715, yBaris2, 8, "F1", abuGelap);

    y = yBawah;
  });

  const boxAtas = y - 16;
  const boxTinggi = 74;
  const boxBawah = boxAtas - boxTinggi;

  konten += `0.98 0.98 0.98 rg 0.85 0.85 0.85 RG 0.8 w 535 ${boxBawah} 267 ${boxTinggi} re B\n`;
  konten += tulisTeksPdf("Jumlah Transaksi", 548, boxAtas - 18, 9, "F1", abuGelap);
  konten += tulisTeksPdf(`${data.length} Transaksi`, 695, boxAtas - 18, 9, "F2", hitam);

  konten += tulisTeksPdf("Total Produk Terjual", 548, boxAtas - 34, 9, "F1", abuGelap);
  konten += tulisTeksPdf(`${totalProduk} pcs`, 695, boxAtas - 34, 9, "F2", hitam);

  konten += `0.85 0.85 0.85 RG 0.6 w 548 ${boxAtas - 44} m 790 ${boxAtas - 44} l S\n`;

  konten += tulisTeksPdf("Total Pendapatan", 548, boxAtas - 60, 10, "F2", hitam);
  konten += tulisTeksPdf(formatRupiah(totalPendapatan), 695, boxAtas - 60, 10, "F2", coklat);

  const objekPdf = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${konten.length} >>\nstream\n${konten}endstream`
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objekPdf.forEach((isi, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${isi}\nendobj\n`;
  });

  const posisiXref = pdf.length;
  pdf += `xref\n0 ${objekPdf.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objekPdf.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }

  pdf += `trailer\n<< /Size ${objekPdf.length + 1} /Root 1 0 R >>\nstartxref\n${posisiXref}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

function unduhLaporanPdf() {
  const data = ambilDataTerfilter();
  if (data.length === 0) {
    tampilkanToast("Tidak ada data yang bisa diekspor ke PDF.", true);
    return;
  }

  const filePdf = buatFilePdf(data);
  const urlPdf = URL.createObjectURL(filePdf);
  const tglFile = new Date().toISOString().slice(0, 10);

  const link = document.createElement("a");
  link.href = urlPdf;
  link.download = `Laporan_Penjualan_BagMade_${tglFile}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(urlPdf);
  }, 1000);

  tutupModalEkspor();
  tampilkanToast("File PDF laporan berhasil diunduh");
}

inputCari.addEventListener("input", (e) => {
  kataKunci = e.target.value.toLowerCase().trim();
  renderTable();
});

tanggalMulai.addEventListener("change", () => {
  if (tanggalAkhir.value && tanggalMulai.value > tanggalAkhir.value) {
    tampilkanToast("Tanggal mulai tidak boleh melebihi tanggal akhir.", true);
    tanggalMulai.value = "";
  }
  renderTable();
});

tanggalAkhir.addEventListener("change", () => {
  if (tanggalMulai.value && tanggalAkhir.value < tanggalMulai.value) {
    tampilkanToast("Tanggal akhir tidak boleh sebelum tanggal mulai.", true);
    tanggalAkhir.value = "";
  }
  renderTable();
});

buttonResetFilter.addEventListener("click", () => {
  tanggalMulai.value = "";
  tanggalAkhir.value = "";
  inputCari.value = "";
  kataKunci = "";
  renderTable();
  tampilkanToast("Filter laporan berhasil direset");
});

function bukaModalEkspor() {
  const data = ambilDataTerfilter();

  if (data.length === 0) {
    tampilkanToast("Tidak ada data yang bisa diekspor ke PDF.", true);
    return;
  }

  const totalProduk = data.reduce((sum, trx) => sum + trx.total_qty, 0);
  const totalPendapatan = data.reduce((sum, trx) => sum + trx.jumlah_bayar, 0);

  document.getElementById("eksporPeriode").textContent = ambilTeksPeriode();
  document.getElementById("eksporJumlah").textContent = `${data.length} Transaksi`;
  document.getElementById("eksporTotalProduk").textContent = `${totalProduk} pcs`;
  document.getElementById("eksporPendapatan").textContent = formatRupiah(totalPendapatan);

  modalEkspor.classList.add("show");
}

function tutupModalEkspor() {
  modalEkspor.classList.remove("show");
}

buttonEksporData.addEventListener("click", bukaModalEkspor);
buttonCloseEkspor.addEventListener("click", tutupModalEkspor);
buttonBatalEkspor.addEventListener("click", tutupModalEkspor);
buttonSimpanPdf.addEventListener("click", unduhLaporanPdf);

modalEkspor.addEventListener("click", (e) => {
  if (e.target === modalEkspor) tutupModalEkspor();
});

document.addEventListener("DOMContentLoaded", renderTable);