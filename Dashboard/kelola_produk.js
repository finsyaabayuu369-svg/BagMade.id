const dataKategori = [
  { id_kategori: 1, nama_kategori: "Tas Jinjing", deskripsi: "Tas jinjing handmade untuk harian dan acara formal" },
  { id_kategori: 2, nama_kategori: "Tas Selempang", deskripsi: "Tas selempang ringan dan praktis" },
  { id_kategori: 3, nama_kategori: "Tas Tangan", deskripsi: "Tas tangan elegan berbahan kulit dan kain pilihan" },
  { id_kategori: 4, nama_kategori: "Tas Rajut", deskripsi: "Tas rajut buatan tangan berbagai motif" }
];

const defaultProdukData = [
  {
    id_produk: 1009,
    id_kategori: 1,
    nama_produk: "Tas Jinjing Wanita Mini Elegan",
    deskripsi: "Bahan kulit sintetis halus dengan jahitan tangan rapi. Lap dengan kain lembap setelah dipakai.",
    harga: 349000,
    stok: 14,
    foto_produk: "../kelola_produk/id-11134207-7qul3-lkfdtrf72wd0d2.jpg"
  },
  {
    id_produk: 1008,
    id_kategori: 1,
    nama_produk: "Tas Jinjing Wanita Minimalis Felt Handbag Large",
    deskripsi: "Terbuat dari kain felt tebal berkapasitas besar. Hindari mencuci dengan mesin cuci.",
    harga: 149000,
    stok: 8,
    foto_produk: "../kelola_produk/images (1).jpg"
  },
  {
    id_produk: 1007,
    id_kategori: 1,
    nama_produk: "Tas Jinjing Trekking Duffel Tahan Air",
    deskripsi: "Lapisan anti air kuat untuk perjalanan jauh. Keringkan di tempat teduh setelah dibersihkan.",
    harga: 299000,
    stok: 4,
    foto_produk: "../kelola_produk/tas-jinjing-trekking-duffel-900-extend-tahan-air-80-120l-simond-8581539.avif-removebg-preview.png"
  },
  {
    id_produk: 1006,
    id_kategori: 4,
    nama_produk: "Tas Rajut Buatan Tangan Merah Muda Handmade",
    deskripsi: "Rajutan benang katun lembut dengan furing dalam. Cuci manual menggunakan sabun cair ringan.",
    harga: 249000,
    stok: 11,
    foto_produk: "../Ringkasan_dashboard/pngtree-pink-handmade-knitted-bag-png-image_6812788.png"
  },
  {
    id_produk: 1005,
    id_kategori: 4,
    nama_produk: "Tas Rajut Tangan Ukuran Kecil Produk Baru",
    deskripsi: "Desain ringkas muat ponsel dan dompet kecil. Simpan di kantong debu agar rajutan tetap awet.",
    harga: 399000,
    stok: 0,
    foto_produk: "../Ringkasan_dashboard/Hda0627addf514f0bbc1479d9cb7d06d6u.avif"
  }
];

function muatDataProduk() {
  const tersimpan = localStorage.getItem("bagmade_produk_erd");
  if (!tersimpan) return [...defaultProdukData];

  const parsed = JSON.parse(tersimpan);
  const masihIdLama = parsed.some((item) => item.id_produk < 1000);
  if (masihIdLama) {
    const diperbarui = parsed.map((item, idx) => ({
      ...item,
      id_produk: 1009 - idx
    }));
    localStorage.setItem("bagmade_produk_erd", JSON.stringify(diperbarui));
    return diperbarui;
  }

  return parsed;
}

function simpanDataProduk() {
  localStorage.setItem("bagmade_produk_erd", JSON.stringify(produkData));
}

function ambilNamaKategori(idKategori) {
  const kat = dataKategori.find((k) => k.id_kategori === Number(idKategori));
  return kat ? kat.nama_kategori : "Lainnya";
}

let produkData = muatDataProduk();
let kategoriAktif = 0;
let kataKunci = "";
let indexHapus = null;
let fotoAktif = "";
let toastTimer = null;

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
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
  const tbody = document.getElementById("isiTabelProduk");

  const hasilFilter = produkData.filter((item) => {
    const namaKat = ambilNamaKategori(item.id_kategori).toLowerCase();
    const cocokKategori =
      kategoriAktif === 0 || Number(item.id_kategori) === kategoriAktif;
    const cocokCari =
      `#${item.id_produk}`.includes(kataKunci) ||
      item.nama_produk.toLowerCase().includes(kataKunci) ||
      item.deskripsi.toLowerCase().includes(kataKunci) ||
      namaKat.includes(kataKunci);

    return cocokKategori && cocokCari;
  });

  if (hasilFilter.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="dataKosong">Produk tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = hasilFilter
    .map((item) => {
      const realIndex = produkData.findIndex((p) => p.id_produk === item.id_produk);
      const namaKat = ambilNamaKategori(item.id_kategori);

      let classStok = "badgeStok";
      let teksStok = `${item.stok} pcs`;
      if (item.stok === 0) {
        classStok += " stokHabis";
        teksStok = "0 pcs";
      } else if (item.stok <= 5) {
        classStok += " stokMenipis";
      }

      return `
        <tr>
          <td class="idProduk">#${item.id_produk}</td>
          <td class="kolomFoto">
            <img src="${item.foto_produk}" alt="${item.nama_produk}" class="fotoProduk">
          </td>
          <td class="namaProduk">
            <div>${item.nama_produk}</div>
            <div class="deskripsiSingkat">${item.deskripsi}</div>
          </td>
          <td class="kolomJenis">
            <span class="tagJenis">${namaKat}</span>
          </td>
          <td class="kolomHarga">${formatRupiah(item.harga)}</td>
          <td class="kolomStok">
            <span class="${classStok}">${teksStok}</span>
          </td>
          <td class="kolomAksi">
            <div class="actionGroup">
              <button type="button" class="buttonAksi buttonEdit" onclick="bukaEdit(${realIndex})" title="Edit Produk">
                <img src="https://api.iconify.design/lucide/pencil.svg?color=%235e2704" alt="Edit">
              </button>
              <button type="button" class="buttonAksi buttonHapus" onclick="hapusProduk(${realIndex})" title="Hapus Produk">
                <img src="https://api.iconify.design/lucide/trash-2.svg?color=%23d93838" alt="Hapus">
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

document.querySelectorAll(".buttonFilter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".buttonFilter").forEach((b) => b.classList.remove("aktif"));
    button.classList.add("aktif");
    kategoriAktif = Number(button.dataset.kategori);
    renderTable();
  });
});

document.getElementById("inputCari").addEventListener("input", (e) => {
  kataKunci = e.target.value.toLowerCase().trim();
  renderTable();
});

const modal = document.getElementById("modalProduk");
const form = document.getElementById("formProduk");
const judulModal = document.getElementById("judulModal");
const subjudulModal = document.getElementById("subjudulModal");
const buttonSimpanModal = document.getElementById("buttonSimpanModal");

const editIndexInput = document.getElementById("editIndex");
const inputNama = document.getElementById("inputNama");
const inputKategori = document.getElementById("inputKategori");
const inputHarga = document.getElementById("inputHarga");
const inputStok = document.getElementById("inputStok");
const inputDeskripsi = document.getElementById("inputDeskripsi");
const pesanError = document.getElementById("pesanError");

const uploadBox = document.getElementById("uploadBox");
const inputFoto = document.getElementById("inputFoto");
const previewImg = document.getElementById("previewImg");
const buttonHapusFoto = document.getElementById("buttonHapusFoto");

function tampilkanError(pesan) {
  pesanError.textContent = pesan;
  pesanError.classList.add("show");
}

function sembunyikanError() {
  pesanError.textContent = "";
  pesanError.classList.remove("show");
}

function tampilkanPreview(src) {
  fotoAktif = src;
  previewImg.src = src;
  uploadBox.classList.add("hasImage");
  buttonHapusFoto.classList.add("show");
}

function resetFoto() {
  fotoAktif = "";
  inputFoto.value = "";
  previewImg.src = "";
  uploadBox.classList.remove("hasImage");
  buttonHapusFoto.classList.remove("show");
}

function prosesFileFoto(file) {
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    tampilkanError("File harus berupa gambar (JPG, PNG, atau WEBP).");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    tampilkanError("Ukuran foto maksimal 2MB.");
    return;
  }

  sembunyikanError();
  const reader = new FileReader();
  reader.onload = (e) => {
    tampilkanPreview(e.target.result);
  };
  reader.readAsDataURL(file);
}

uploadBox.addEventListener("click", () => {
  inputFoto.click();
});

inputFoto.addEventListener("change", (e) => {
  prosesFileFoto(e.target.files[0]);
});

uploadBox.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadBox.classList.add("dragOver");
});

uploadBox.addEventListener("dragleave", () => {
  uploadBox.classList.remove("dragOver");
});

uploadBox.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadBox.classList.remove("dragOver");
  prosesFileFoto(e.dataTransfer.files[0]);
});

buttonHapusFoto.addEventListener("click", resetFoto);

inputHarga.addEventListener("input", (e) => {
  const angkaMurni = e.target.value.replace(/\D/g, "");
  if (!angkaMurni) {
    e.target.value = "";
    return;
  }
  e.target.value = Number(angkaMurni).toLocaleString("id-ID");
});

function bukaModal() {
  modal.classList.add("show");
}

function tutupModal() {
  modal.classList.remove("show");
  form.reset();
  resetFoto();
  sembunyikanError();
  editIndexInput.value = "";
}

document.getElementById("buttonTambahProduk").addEventListener("click", () => {
  form.reset();
  resetFoto();
  sembunyikanError();
  editIndexInput.value = "";
  judulModal.textContent = "Tambah Produk Baru";
  subjudulModal.textContent = "Lengkapi data produk sesuai struktur katalog BagMade.ID.";
  buttonSimpanModal.textContent = "Tambahkan";
  bukaModal();
});

document.getElementById("buttonCloseModal").addEventListener("click", tutupModal);
document.getElementById("buttonBatalModal").addEventListener("click", tutupModal);

window.bukaEdit = function (index) {
  const produk = produkData[index];
  sembunyikanError();
  editIndexInput.value = index;
  judulModal.textContent = `Edit Produk #${produk.id_produk}`;
  subjudulModal.textContent = "Perbarui foto, harga, stok, atau deskripsi produk.";
  buttonSimpanModal.textContent = "Simpan Perubahan";

  inputNama.value = produk.nama_produk;
  inputKategori.value = String(produk.id_kategori);
  inputHarga.value = Number(produk.harga).toLocaleString("id-ID");
  inputStok.value = produk.stok;
  inputDeskripsi.value = produk.deskripsi;

  if (produk.foto_produk) {
    tampilkanPreview(produk.foto_produk);
  } else {
    resetFoto();
  }

  bukaModal();
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  sembunyikanError();

  const editIndex = editIndexInput.value;
  const nama = inputNama.value.trim();
  const idKategori = Number(inputKategori.value);
  const hargaAngka = Number(inputHarga.value.replace(/\D/g, ""));
  const stokAngka = inputStok.value === "" ? -1 : Number(inputStok.value);
  const deskripsi = inputDeskripsi.value.trim();

  if (!fotoAktif) {
    tampilkanError("Silakan unggah foto produk terlebih dahulu.");
    return;
  }

  if (!nama) {
    tampilkanError("Nama produk wajib diisi.");
    inputNama.focus();
    return;
  }

  if (!idKategori) {
    tampilkanError("Silakan pilih kategori produk.");
    inputKategori.focus();
    return;
  }

  if (!hargaAngka || hargaAngka <= 0) {
    tampilkanError("Masukkan harga produk yang valid.");
    inputHarga.focus();
    return;
  }

  if (stokAngka < 0 || Number.isNaN(stokAngka)) {
    tampilkanError("Masukkan jumlah stok minimal 0.");
    inputStok.focus();
    return;
  }

  if (!deskripsi) {
    tampilkanError("Deskripsi dan perawatan produk wajib diisi.");
    inputDeskripsi.focus();
    return;
  }

  if (editIndex === "") {
    const maxId = produkData.reduce((max, item) => {
      return item.id_produk > max ? item.id_produk : max;
    }, 1004);

    const idBaru = maxId + 1;
    produkData.unshift({
      id_produk: idBaru,
      id_kategori: idKategori,
      nama_produk: nama,
      deskripsi: deskripsi,
      harga: hargaAngka,
      stok: stokAngka,
      foto_produk: fotoAktif
    });

    tampilkanToast(`Produk #${idBaru} berhasil ditambahkan`);
  } else {
    const idEdit = produkData[editIndex].id_produk;
    produkData[editIndex] = {
      ...produkData[editIndex],
      id_kategori: idKategori,
      nama_produk: nama,
      deskripsi: deskripsi,
      harga: hargaAngka,
      stok: stokAngka,
      foto_produk: fotoAktif
    };

    tampilkanToast(`Produk #${idEdit} berhasil diperbarui`);
  }

  simpanDataProduk();
  tutupModal();
  renderTable();
});

const modalHapus = document.getElementById("modalHapus");
const namaProdukHapus = document.getElementById("namaProdukHapus");

function tutupModalHapus() {
  modalHapus.classList.remove("show");
  indexHapus = null;
}

window.hapusProduk = function (index) {
  const produk = produkData[index];
  indexHapus = index;
  namaProdukHapus.textContent = `"${produk.nama_produk}"`;
  modalHapus.classList.add("show");
};

document.getElementById("buttonBatalHapus").addEventListener("click", tutupModalHapus);

document.getElementById("buttonKonfirmHapus").addEventListener("click", () => {
  if (indexHapus !== null) {
    const idTerhapus = produkData[indexHapus].id_produk;
    produkData.splice(indexHapus, 1);
    simpanDataProduk();
    renderTable();
    tampilkanToast(`Produk #${idTerhapus} berhasil dihapus`);
  }
  tutupModalHapus();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) tutupModal();
});

modalHapus.addEventListener("click", (e) => {
  if (e.target === modalHapus) tutupModalHapus();
});

document.addEventListener("DOMContentLoaded", renderTable);