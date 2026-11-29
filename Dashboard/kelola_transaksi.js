const dataAlamat = [
  { id_alamat: 1, id_user: 1, nama_penerima: "Ahmad Azka", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 2, id_user: 2, nama_penerima: "Alif Rizki", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 3, id_user: 3, nama_penerima: "Rina Aulia", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 4, id_user: 4, nama_penerima: "Dewi Ayu", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 5, id_user: 5, nama_penerima: "Rizka Putri", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" }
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
  {
    id_pesanan: 1,
    kode_pesanan: "BM1009",
    id_user: 1,
    id_alamat: 1,
    tanggal_pesanan: "20/9/2026 09:15",
    ongkos_kirim: 20000,
    status_pesanan: "Proses",
    batas_waktu_bayar: "21/9/2026 09:15"
  },
  {
    id_pesanan: 2,
    kode_pesanan: "BM1008",
    id_user: 2,
    id_alamat: 2,
    tanggal_pesanan: "19/9/2026 14:20",
    ongkos_kirim: 18000,
    status_pesanan: "Kontrol Kualitas",
    batas_waktu_bayar: "20/9/2026 14:20"
  },
  {
    id_pesanan: 3,
    kode_pesanan: "BM1007",
    id_user: 3,
    id_alamat: 3,
    tanggal_pesanan: "18/9/2026 11:05",
    ongkos_kirim: 22000,
    status_pesanan: "Pengemasan",
    batas_waktu_bayar: "19/9/2026 11:05"
  },
  {
    id_pesanan: 4,
    kode_pesanan: "BM1006",
    id_user: 4,
    id_alamat: 4,
    tanggal_pesanan: "17/9/2026 16:40",
    ongkos_kirim: 25000,
    status_pesanan: "Dikirim",
    batas_waktu_bayar: "18/9/2026 16:40"
  },
  {
    id_pesanan: 5,
    kode_pesanan: "BM1005",
    id_user: 5,
    id_alamat: 5,
    tanggal_pesanan: "16/9/2026 10:30",
    ongkos_kirim: 20000,
    status_pesanan: "Diterima",
    batas_waktu_bayar: "17/9/2026 10:30"
  }
];

const dataPembayaran = [
  { id_pembayaran: 1, id_pesanan: 1, metode_pembayaran: "QRIS", status_pembayaran: "Lunas", waktu_bayar: "20/9/2026 09:20" },
  { id_pembayaran: 2, id_pesanan: 2, metode_pembayaran: "QRIS", status_pembayaran: "Lunas", waktu_bayar: "19/9/2026 14:25" },
  { id_pembayaran: 3, id_pesanan: 3, metode_pembayaran: "QRIS", status_pembayaran: "Lunas", waktu_bayar: "18/9/2026 11:12" },
  { id_pembayaran: 4, id_pesanan: 4, metode_pembayaran: "QRIS", status_pembayaran: "Lunas", waktu_bayar: "17/9/2026 16:45" },
  { id_pembayaran: 5, id_pesanan: 5, metode_pembayaran: "QRIS", status_pembayaran: "Lunas", waktu_bayar: "16/9/2026 10:35" }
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

const daftarStatus = [
  "Proses",
  "Kontrol Kualitas",
  "Pengemasan",
  "Dikirim",
  "Diterima"
];

function gabungDataTransaksi() {
  const statusSimpan = JSON.parse(localStorage.getItem("bagmade_transaksi_status") || "{}");

  return dataPesanan.map((pesanan) => {
    const alamat = dataAlamat.find((a) => a.id_alamat === pesanan.id_alamat);
    const pembayaran = dataPembayaran.find((p) => p.id_pesanan === pesanan.id_pesanan);

    const rincian = dataDetailPesanan
      .filter((d) => d.id_pesanan === pesanan.id_pesanan)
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
    const total_tagihan = total_harga + pesanan.ongkos_kirim;

    return {
      ...pesanan,
      status_pesanan: statusSimpan[pesanan.kode_pesanan] || pesanan.status_pesanan,
      nama_penerima: alamat ? alamat.nama_penerima : "-",
      alamat_lengkap: alamat ? alamat.alamat_lengkap : "-",
      metode_pembayaran: pembayaran ? pembayaran.metode_pembayaran : "QRIS",
      status_pembayaran: pembayaran ? pembayaran.status_pembayaran : "Menunggu",
      total_harga,
      total_tagihan,
      detail_items: rincian
    };
  });
}

function simpanStatusTransaksi() {
  const mapStatus = {};
  transaksiData.forEach((trx) => {
    mapStatus[trx.kode_pesanan] = trx.status_pesanan;
  });
  localStorage.setItem("bagmade_transaksi_status", JSON.stringify(mapStatus));
}

let transaksiData = gabungDataTransaksi();
let statusAktif = "Semua";
let kataKunci = "";
let toastTimer = null;

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function ambilClassStatus(status) {
  if (status === "Proses") return "statusProses";
  if (status === "Kontrol Kualitas") return "statusKontrol";
  if (status === "Pengemasan") return "statusPengemasan";
  if (status === "Dikirim") return "statusDikirim";
  return "statusDiterima";
}

function tampilkanToast(pesan) {
  const toast = document.getElementById("toastNotif");
  const toastText = document.getElementById("toastText");
  toastText.textContent = pesan;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function renderTable() {
  const tbody = document.getElementById("isiTabelTransaksi");

  const hasilFilter = transaksiData.filter((trx) => {
    const cocokStatus =
      statusAktif === "Semua" || trx.status_pesanan === statusAktif;
    const cocokProduk = trx.detail_items.some((item) =>
      item.nama_produk.toLowerCase().includes(kataKunci)
    );
    const cocokCari =
      trx.kode_pesanan.toLowerCase().includes(kataKunci) ||
      trx.nama_penerima.toLowerCase().includes(kataKunci) ||
      trx.alamat_lengkap.toLowerCase().includes(kataKunci) ||
      trx.status_pesanan.toLowerCase().includes(kataKunci) ||
      trx.metode_pembayaran.toLowerCase().includes(kataKunci) ||
      cocokProduk;

    return cocokStatus && cocokCari;
  });

  if (hasilFilter.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="dataKosong">Data transaksi tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = hasilFilter
    .map((trx) => {
      const produkUtama = trx.detail_items[0];
      const sisaProduk = trx.detail_items.length - 1;
      const classStatus = ambilClassStatus(trx.status_pesanan);
      const classBayar = trx.status_pembayaran === "Lunas" ? "bayarLunas" : "bayarMenunggu";

      const teksKet =
        sisaProduk > 0
          ? `+${sisaProduk} produk lainnya`
          : `Lihat rincian`;

      const opsiStatus = daftarStatus
        .map(
          (st) =>
            `<option value="${st}" ${trx.status_pesanan === st ? "selected" : ""}>${st}</option>`
        )
        .join("");

      const infoBayarBawah =
        trx.status_pembayaran === "Lunas"
          ? trx.metode_pembayaran
          : `Batas: ${trx.batas_waktu_bayar}`;

      return `
        <tr>
          <td class="idBeli">
            #${trx.kode_pesanan}
            <span class="subTeks">${trx.tanggal_pesanan}</span>
          </td>
          <td class="namaPembeli">${trx.nama_penerima}</td>
          <td class="kolomAlamat">${trx.alamat_lengkap}</td>
          <td>
            <a href="../Ringkasan_dashboard/detail_pembelian.html?id=${trx.kode_pesanan}" class="linkProduk" title="Klik untuk melihat detail pesanan">
              <img src="${produkUtama.foto_produk}" alt="${produkUtama.nama_produk}">
              <div class="infoProduk">
                <span class="namaProduk">${produkUtama.nama_produk}</span>
                <span class="ketProduk">${teksKet} &rarr;</span>
              </div>
            </a>
          </td>
          <td class="hargaTotal">
            ${formatRupiah(trx.total_tagihan)}
            <span class="subTeks">Ongkir ${formatRupiah(trx.ongkos_kirim)}</span>
          </td>
          <td class="kolomBayar">
            <span class="badgeBayar ${classBayar}">${trx.status_pembayaran}</span>
            <span class="subTeks">${infoBayarBawah}</span>
          </td>
          <td class="kolomStatus">
            <select class="selectStatus ${classStatus}" onchange="ubahStatus('${trx.kode_pesanan}', this.value)">
              ${opsiStatus}
            </select>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.ubahStatus = function (kodePesanan, statusBaru) {
  const trx = transaksiData.find((item) => item.kode_pesanan === kodePesanan);
  if (!trx) return;

  trx.status_pesanan = statusBaru;
  simpanStatusTransaksi();
  renderTable();
  tampilkanToast(`Status #${kodePesanan} diubah menjadi ${statusBaru}`);
};

document.querySelectorAll(".buttonFilter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".buttonFilter").forEach((b) => b.classList.remove("aktif"));
    button.classList.add("aktif");
    statusAktif = button.dataset.status;
    renderTable();
  });
});

document.getElementById("inputCari").addEventListener("input", (e) => {
  kataKunci = e.target.value.toLowerCase().trim();
  renderTable();
});

document.addEventListener("DOMContentLoaded", renderTable);