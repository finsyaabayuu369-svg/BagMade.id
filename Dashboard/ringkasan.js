const dataUsers = [
  { id_user: 1, nama_lengkap: "Ahmad Azka", email: "ahm******@gmail.com", role: "Customer" },
  { id_user: 2, nama_lengkap: "Alif Rizki", email: "alf******@gmail.com", role: "Customer" },
  { id_user: 3, nama_lengkap: "Rina Aulia", email: "rna******@gmail.com", role: "Customer" },
  { id_user: 4, nama_lengkap: "Dewi Ayu", email: "dwi******@gmail.com", role: "Customer" },
  { id_user: 5, nama_lengkap: "Rizka Putri", email: "rzk******@gmail.com", role: "Customer" }
];

const dataAlamat = [
  { id_alamat: 1, id_user: 1, nama_penerima: "Ahmad Azka", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 2, id_user: 2, nama_penerima: "Alif Rizki", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 3, id_user: 3, nama_penerima: "Rina Aulia", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 4, id_user: 4, nama_penerima: "Dewi Ayu", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" },
  { id_alamat: 5, id_user: 5, nama_penerima: "Rizka Putri", alamat_lengkap: "Jalan Tanimbar No.22, Kelurahan Kasin, Kecamatan Klojen, Kota Malang, Jawa Timur" }
];

const dataProduk = [
  {
    id_produk: 1,
    nama_produk: "Tas Tangan Wanita Kulit Asli Model Elegan",
    deskripsi: "Kulit asli warna Mocca dengan jahitan rapi",
    harga: 649000,
    foto_produk: "../Ringkasan_dashboard/4-5-2.jpg"
  },
  {
    id_produk: 2,
    nama_produk: "Tas Rajut Selempang Mini Handmade",
    deskripsi: "Benang rajut katun warna Cream",
    harga: 324500,
    foto_produk: "../Ringkasan_dashboard/pngtree-pink-handmade-knitted-bag-png-image_6812788.png"
  },
  {
    id_produk: 3,
    nama_produk: "Tas Rajut Buatan Tangan Mesin Mode",
    deskripsi: "Rajutan halus warna Dusty Pink",
    harga: 499000,
    foto_produk: "../Ringkasan_dashboard/pngtree-pink-handmade-knitted-bag-png-image_6812788.png"
  },
  {
    id_produk: 4,
    nama_produk: "Tas Rajut Selempang Mini Handmade",
    deskripsi: "Model selempang warna Cream",
    harga: 400000,
    foto_produk: "../Ringkasan_dashboard/WhatsApp_Image_2024-10-15_at_14.42.13_a42a75ca_1736217235-removebg-preview.png"
  },
  {
    id_produk: 5,
    nama_produk: "Tas Tangan Desain Produk Tas Elegan",
    deskripsi: "Tas tangan warna Abu-abu Muda",
    harga: 1198000,
    foto_produk: "../Ringkasan_dashboard/png-transparent-handbag-messenger-bag-tote-bag-leather-women-s-handbags-zipper-white-luggage-bags-thumbnail-removebg-preview.png"
  },
  {
    id_produk: 6,
    nama_produk: "Tas Rajut Pesta Motif Strawberry",
    deskripsi: "Motif rajut strawberry warna Merah",
    harga: 600000,
    foto_produk: "../Ringkasan_dashboard/strawberry-stitch-removebg-preview.png"
  }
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
  { id_pembayaran: 1, id_pesanan: 1, metode_pembayaran: "QRIS", kode_referensi: "PAY-260920-001", status_pembayaran: "Lunas", waktu_bayar: "20/9/2026 09:20" },
  { id_pembayaran: 2, id_pesanan: 2, metode_pembayaran: "QRIS", kode_referensi: "PAY-260919-002", status_pembayaran: "Lunas", waktu_bayar: "19/9/2026 14:25" },
  { id_pembayaran: 3, id_pesanan: 3, metode_pembayaran: "QRIS", kode_referensi: "PAY-260918-003", status_pembayaran: "Lunas", waktu_bayar: "18/9/2026 11:12" },
  { id_pembayaran: 4, id_pesanan: 4, metode_pembayaran: "QRIS", kode_referensi: "PAY-260917-004", status_pembayaran: "Lunas", waktu_bayar: "17/9/2026 16:45" },
  { id_pembayaran: 5, id_pesanan: 5, metode_pembayaran: "QRIS", kode_referensi: "PAY-260916-005", status_pembayaran: "Lunas", waktu_bayar: "16/9/2026 10:35" }
];

const dataDetailPesanan = [
  { id_detail_pesanan: 1, id_pesanan: 1, id_produk: 1, jumlah: 1, harga_satuan: 649000, subtotal: 649000 },
  { id_detail_pesanan: 2, id_pesanan: 1, id_produk: 2, jumlah: 2, harga_satuan: 324500, subtotal: 649000 },
  { id_detail_pesanan: 3, id_pesanan: 2, id_produk: 3, jumlah: 2, harga_satuan: 499000, subtotal: 998000 },
  { id_detail_pesanan: 4, id_pesanan: 2, id_produk: 4, jumlah: 1, harga_satuan: 400000, subtotal: 400000 },
  { id_detail_pesanan: 5, id_pesanan: 3, id_produk: 5, jumlah: 1, harga_satuan: 1198000, subtotal: 1198000 },
  { id_detail_pesanan: 6, id_pesanan: 4, id_produk: 4, jumlah: 2, harga_satuan: 399000, subtotal: 798000 },
  { id_detail_pesanan: 7, id_pesanan: 4, id_produk: 3, jumlah: 1, harga_satuan: 450000, subtotal: 450000 },
  { id_detail_pesanan: 8, id_pesanan: 4, id_produk: 1, jumlah: 1, harga_satuan: 350000, subtotal: 350000 },
  { id_detail_pesanan: 9, id_pesanan: 5, id_produk: 1, jumlah: 2, harga_satuan: 649000, subtotal: 1298000 },
  { id_detail_pesanan: 10, id_pesanan: 5, id_produk: 6, jumlah: 1, harga_satuan: 600000, subtotal: 600000 }
];

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function isiTeks(id, teks) {
  const el = document.getElementById(id);
  if (el) el.textContent = teks;
}

function gabungDataPesanan() {
  const statusSimpan = JSON.parse(localStorage.getItem("bagmade_transaksi_status") || "{}");

  return dataPesanan.map((pesanan) => {
    const user = dataUsers.find((u) => u.id_user === pesanan.id_user);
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
          deskripsi: produk ? produk.deskripsi : "-",
          foto_produk: produk ? produk.foto_produk : ""
        };
      });

    const total_harga = rincian.reduce((sum, item) => sum + item.subtotal, 0);
    const total_tagihan = total_harga + pesanan.ongkos_kirim;

    return {
      ...pesanan,
      status_pesanan: statusSimpan[pesanan.kode_pesanan] || pesanan.status_pesanan,
      nama_lengkap: user ? user.nama_lengkap : "-",
      nama_penerima: alamat ? alamat.nama_penerima : "-",
      alamat_lengkap: alamat ? alamat.alamat_lengkap : "-",
      metode_pembayaran: pembayaran ? pembayaran.metode_pembayaran : "-",
      status_pembayaran: pembayaran ? pembayaran.status_pembayaran : "Belum Bayar",
      total_harga,
      total_tagihan,
      detail_items: rincian
    };
  });
}

function muatStatistik(daftarPesanan) {
  const produkTersimpan = JSON.parse(localStorage.getItem("bagmade_produk_erd") || "null");
  const akunTersimpan = JSON.parse(localStorage.getItem("bagmade_akun_erd") || "null");

  const jumlahProduk = produkTersimpan ? produkTersimpan.length : dataProduk.length;
  const jumlahAkun = akunTersimpan ? akunTersimpan.length : dataUsers.length;
  const totalPendapatan = daftarPesanan.reduce((sum, p) => sum + p.total_tagihan, 0);

  isiTeks("statJumlahProduk", jumlahProduk);
  isiTeks("statJumlahAkun", jumlahAkun);
  isiTeks("statTotalPendapatan", formatRupiah(totalPendapatan));
}

function muatRingkasan() {
  const tbody = document.getElementById("isiTabelRingkasan");
  const inputCari = document.getElementById("inputCari");

  if (!tbody) return;

  const daftarPesanan = gabungDataPesanan();
  muatStatistik(daftarPesanan);

  function tampilkanBaris(data) {
    if (data.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="dataKosong">Data pesanan tidak ditemukan.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = data
      .map((trx) => {
        const produkUtama = trx.detail_items[0];
        const sisaProduk = trx.detail_items.length - 1;

        const teksKet =
          sisaProduk > 0
            ? `+${sisaProduk} produk lainnya`
            : `Lihat rincian`;

        return `
          <tr>
            <td class="idBeli">#${trx.kode_pesanan}</td>
            <td class="namaPembeli">${trx.nama_lengkap}</td>
            <td class="kolomAlamat">${trx.alamat_lengkap}</td>
            <td class="kolomTanggal">${trx.tanggal_pesanan}</td>
            <td>
              <a href="detail_pembelian.html?id=${trx.kode_pesanan}" class="linkProduk" title="Klik untuk melihat detail pesanan">
                <img src="${produkUtama.foto_produk}" alt="${produkUtama.nama_produk}">
                <div class="infoProduk">
                  <span class="namaProduk">${produkUtama.nama_produk}</span>
                  <span class="ketProduk">${teksKet} &rarr;</span>
                </div>
              </a>
            </td>
            <td class="hargaTotal">${formatRupiah(trx.total_tagihan)}</td>
          </tr>
        `;
      })
      .join("");
  }

  tampilkanBaris(daftarPesanan);

  if (inputCari) {
    inputCari.addEventListener("input", (e) => {
      const kata = e.target.value.toLowerCase().trim();
      const hasil = daftarPesanan.filter((trx) => {
        const cocokProduk = trx.detail_items.some((item) =>
          item.nama_produk.toLowerCase().includes(kata)
        );
        return (
          trx.kode_pesanan.toLowerCase().includes(kata) ||
          trx.nama_lengkap.toLowerCase().includes(kata) ||
          trx.alamat_lengkap.toLowerCase().includes(kata) ||
          trx.tanggal_pesanan.toLowerCase().includes(kata) ||
          cocokProduk
        );
      });
      tampilkanBaris(hasil);
    });
  }
}

function muatDetail() {
  const tbody = document.getElementById("isiTabelDetail");
  if (!tbody) return;

  const daftarPesanan = gabungDataPesanan();
  const params = new URLSearchParams(window.location.search);
  const kodeCari = params.get("id");

  const trx =
    daftarPesanan.find((item) => item.kode_pesanan === kodeCari) || daftarPesanan[0];

  const totalQty = trx.detail_items.reduce((sum, item) => sum + item.jumlah, 0);

  isiTeks("detailKodePesanan", `#${trx.kode_pesanan}`);
  isiTeks("detailStatusPesanan", trx.status_pesanan);
  isiTeks("detailPenerima", trx.nama_penerima);
  isiTeks("detailTanggal", trx.tanggal_pesanan);
  isiTeks("detailPembayaran", `${trx.metode_pembayaran} (${trx.status_pembayaran})`);
  isiTeks("detailJumlah", `${totalQty} pcs (${trx.detail_items.length} jenis produk)`);
  isiTeks("detailOngkir", formatRupiah(trx.ongkos_kirim));
  isiTeks("detailTagihan", formatRupiah(trx.total_tagihan));
  isiTeks("detailAlamat", trx.alamat_lengkap);

  tbody.innerHTML = trx.detail_items
    .map((item, index) => {
      return `
        <tr>
          <td class="rataTengah">${index + 1}</td>
          <td>
            <div class="selProdukDetail">
              <img src="${item.foto_produk}" alt="${item.nama_produk}">
              <div>
                <div class="judulProdukDetail">${item.nama_produk}</div>
                <div class="varianProduk">${item.deskripsi}</div>
              </div>
            </div>
          </td>
          <td class="rataTengah">${formatRupiah(item.harga_satuan)}</td>
          <td class="rataTengah"><span class="jumlahBeli">${item.jumlah} pcs</span></td>
          <td class="hargaTotal">${formatRupiah(item.subtotal)}</td>
        </tr>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const halaman = document.body.dataset.halaman;
  if (halaman === "ringkasan") muatRingkasan();
  if (halaman === "detail") muatDetail();
});