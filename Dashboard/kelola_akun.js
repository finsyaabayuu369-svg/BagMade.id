const avatarDefault = "https://api.iconify.design/lucide/user.svg?color=%235e2704";

const defaultAkunData = [
  {
    id_user: 1009,
    nama_lengkap: "Ahmad Azka",
    email: "ahmadazka@gmail.com",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 888-7997-7999",
    jenis_kelamin: "Laki-laki",
    tanggal_lahir: "2004-05-14",
    foto_avatar: "",
    role: "Customer",
    status: "Aktif"
  },
  {
    id_user: 1008,
    nama_lengkap: "Alif Rizki",
    email: "alifrizki@gmail.com",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 812-3456-7890",
    jenis_kelamin: "Laki-laki",
    tanggal_lahir: "2003-11-22",
    foto_avatar: "",
    role: "Customer",
    status: "Aktif"
  },
  {
    id_user: 1007,
    nama_lengkap: "Rina Aulia",
    email: "rinaaulia@gmail.com",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 857-2211-4433",
    jenis_kelamin: "Perempuan",
    tanggal_lahir: "2005-02-08",
    foto_avatar: "",
    role: "Customer",
    status: "Aktif"
  },
  {
    id_user: 1006,
    nama_lengkap: "Dewi Ayu",
    email: "dewiayu@gmail.com",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 821-9988-1122",
    jenis_kelamin: "Perempuan",
    tanggal_lahir: "2004-08-19",
    foto_avatar: "",
    role: "Customer",
    status: "Aktif"
  },
  {
    id_user: 1005,
    nama_lengkap: "Rizka Putri",
    email: "rizkaputri@gmail.com",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 856-6677-8899",
    jenis_kelamin: "Perempuan",
    tanggal_lahir: "2003-07-03",
    foto_avatar: "",
    role: "Customer",
    status: "Aktif"
  },
  {
    id_user: 1004,
    nama_lengkap: "Admin BagMade",
    email: "admin@bagmade.id",
    password: "$argon2id$v=19$....",
    no_telepon: "+62 811-2233-4455",
    jenis_kelamin: "Laki-laki",
    tanggal_lahir: "2000-01-10",
    foto_avatar: "",
    role: "Admin",
    status: "Aktif"
  }
];

function muatAkun() {
  const tersimpan = localStorage.getItem("bagmade_akun_erd");
  if (!tersimpan) return [...defaultAkunData];

  const parsed = JSON.parse(tersimpan);
  const masihIdLama = parsed.some((item) => item.id_user < 1000);
  if (masihIdLama) {
    const diperbarui = parsed.map((item, idx) => ({
      ...item,
      id_user: 1009 - idx
    }));
    localStorage.setItem("bagmade_akun_erd", JSON.stringify(diperbarui));
    return diperbarui;
  }

  return parsed;
}

function simpanAkun() {
  localStorage.setItem("bagmade_akun_erd", JSON.stringify(akunData));
}

let akunData = muatAkun();
let filterAktif = "Semua";
let kataKunci = "";
let indexUbahStatus = null;
let avatarBaru = "";
let toastTimer = null;

function formatTanggalIndo(tanggalISO) {
  if (!tanggalISO) return "-";
  const [tahun, bulan, hari] = tanggalISO.split("-");
  return `${parseInt(hari, 10)}/${parseInt(bulan, 10)}/${tahun}`;
}

function sensorEmail(email) {
  const bagian = email.split("@");
  if (bagian.length !== 2) return email;
  const nama = bagian[0];
  const domain = bagian[1];
  const awal = nama.slice(0, Math.min(3, nama.length));
  return `${awal}******@${domain}`;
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
  const tbody = document.getElementById("isiTabelAkun");

  const hasilFilter = akunData.filter((user) => {
    let cocokFilter = true;
    if (filterAktif === "Customer" || filterAktif === "Admin") {
      cocokFilter = user.role === filterAktif;
    } else if (filterAktif === "Nonaktif") {
      cocokFilter = user.status === "Nonaktif";
    }

    const cocokCari =
      `#${user.id_user}`.includes(kataKunci) ||
      user.nama_lengkap.toLowerCase().includes(kataKunci) ||
      user.email.toLowerCase().includes(kataKunci) ||
      user.no_telepon.toLowerCase().includes(kataKunci) ||
      user.role.toLowerCase().includes(kataKunci);

    return cocokFilter && cocokCari;
  });

  if (hasilFilter.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="dataKosong">Data pengguna tidak ditemukan.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = hasilFilter
    .map((user) => {
      const realIndex = akunData.findIndex((u) => u.id_user === user.id_user);
      const isAktif = user.status === "Aktif";
      const isCustomFoto = Boolean(user.foto_avatar);

      const rowClass = isAktif ? "" : "barisNonaktif";
      const roleClass = user.role === "Admin" ? "roleAdmin" : "roleCustomer";
      const badgeClass = isAktif ? "statusAktif" : "statusNonaktif";
      const buttonClass = isAktif ? "buttonNonaktif" : "buttonAktif";
      const ikonSrc = isAktif
        ? "https://api.iconify.design/lucide/user-x.svg?color=%23d93838"
        : "https://api.iconify.design/lucide/user-check.svg?color=%231f7a44";
      const buttonTitle = isAktif ? "Nonaktifkan Akun" : "Aktifkan Kembali Akun";

      return `
        <tr class="${rowClass}">
          <td class="idUser">#${user.id_user}</td>
          <td>
            <div class="selUser">
              <img src="${isCustomFoto ? user.foto_avatar : avatarDefault}" alt="${user.nama_lengkap}" class="avatarUser ${isCustomFoto ? "fotoCustom" : ""}">
              <div>
                <div class="namaUser">${user.nama_lengkap}</div>
                <div class="metaUser">${user.jenis_kelamin} &bull; ${formatTanggalIndo(user.tanggal_lahir)}</div>
              </div>
            </div>
          </td>
          <td class="emailUser" title="${user.email}">${sensorEmail(user.email)}</td>
          <td class="teleponUser">${user.no_telepon}</td>
          <td>
            <span class="badgeRole ${roleClass}">${user.role}</span>
          </td>
          <td>
            <span class="badgeStatus ${badgeClass}">${user.status}</span>
          </td>
          <td>
            <button type="button" class="buttonAksi ${buttonClass}" onclick="bukaUbahStatus(${realIndex})" title="${buttonTitle}">
              <img src="${ikonSrc}" alt="${buttonTitle}">
            </button>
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
    filterAktif = button.dataset.filter;
    renderTable();
  });
});

document.getElementById("inputCari").addEventListener("input", (e) => {
  kataKunci = e.target.value.toLowerCase().trim();
  renderTable();
});

const modalAkun = document.getElementById("modalAkun");
const formAkun = document.getElementById("formAkun");
const inputNamaLengkap = document.getElementById("inputNamaLengkap");
const inputEmail = document.getElementById("inputEmail");
const inputTelepon = document.getElementById("inputTelepon");
const inputPassword = document.getElementById("inputPassword");
const inputJenisKelamin = document.getElementById("inputJenisKelamin");
const inputTanggalLahir = document.getElementById("inputTanggalLahir");
const inputRole = document.getElementById("inputRole");
const inputAvatar = document.getElementById("inputAvatar");
const previewAvatar = document.getElementById("previewAvatar");
const buttonLihatPass = document.getElementById("buttonLihatPass");
const pesanError = document.getElementById("pesanError");

const ikonMataBuka = '<img src="https://api.iconify.design/lucide/eye.svg?color=%23666666" alt="Lihat Password">';
const ikonMataTutup = '<img src="https://api.iconify.design/lucide/eye-off.svg?color=%23666666" alt="Sembunyikan Password">';

function tampilkanError(pesan) {
  pesanError.textContent = pesan;
  pesanError.classList.add("show");
}

function sembunyikanError() {
  pesanError.textContent = "";
  pesanError.classList.remove("show");
}

function resetPreviewAvatar() {
  avatarBaru = "";
  inputAvatar.value = "";
  previewAvatar.src = avatarDefault;
  previewAvatar.classList.remove("fotoCustom");
}

inputAvatar.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    resetPreviewAvatar();
    return;
  }
  if (!file.type.startsWith("image/")) {
    tampilkanError("Avatar harus berupa file gambar.");
    resetPreviewAvatar();
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    tampilkanError("Ukuran avatar maksimal 2MB.");
    resetPreviewAvatar();
    return;
  }

  sembunyikanError();
  const reader = new FileReader();
  reader.onload = (ev) => {
    avatarBaru = ev.target.result;
    previewAvatar.src = avatarBaru;
    previewAvatar.classList.add("fotoCustom");
  };
  reader.readAsDataURL(file);
});

function bukaModalAkun() {
  formAkun.reset();
  resetPreviewAvatar();
  inputPassword.type = "password";
  buttonLihatPass.innerHTML = ikonMataBuka;
  sembunyikanError();
  modalAkun.classList.add("show");
  inputNamaLengkap.focus();
}

function tutupModalAkun() {
  modalAkun.classList.remove("show");
  formAkun.reset();
  resetPreviewAvatar();
  inputPassword.type = "password";
  buttonLihatPass.innerHTML = ikonMataBuka;
  sembunyikanError();
}

document.getElementById("buttonTambahAkun").addEventListener("click", bukaModalAkun);
document.getElementById("buttonCloseModal").addEventListener("click", tutupModalAkun);
document.getElementById("buttonBatalModal").addEventListener("click", tutupModalAkun);

buttonLihatPass.addEventListener("click", () => {
  const isHidden = inputPassword.type === "password";
  inputPassword.type = isHidden ? "text" : "password";
  buttonLihatPass.innerHTML = isHidden ? ikonMataTutup : ikonMataBuka;
});

formAkun.addEventListener("submit", (e) => {
  e.preventDefault();
  sembunyikanError();

  const namaLengkap = inputNamaLengkap.value.trim();
  const email = inputEmail.value.trim().toLowerCase();
  const telepon = inputTelepon.value.trim();
  const password = inputPassword.value;
  const jenisKelamin = inputJenisKelamin.value;
  const tanggalLahir = inputTanggalLahir.value;
  const role = inputRole.value;

  if (!namaLengkap) {
    tampilkanError("Nama lengkap wajib diisi.");
    inputNamaLengkap.focus();
    return;
  }

  if (!email || !email.includes("@") || !email.includes(".")) {
    tampilkanError("Masukkan alamat email yang valid.");
    inputEmail.focus();
    return;
  }

  const emailSudahAda = akunData.some((u) => u.email.toLowerCase() === email);
  if (emailSudahAda) {
    tampilkanError("Email tersebut sudah terdaftar. Gunakan email lain.");
    inputEmail.focus();
    return;
  }

  if (!telepon) {
    tampilkanError("Nomor telepon wajib diisi.");
    inputTelepon.focus();
    return;
  }

  if (password.length < 6) {
    tampilkanError("Password minimal harus terdiri dari 6 karakter.");
    inputPassword.focus();
    return;
  }

  if (!jenisKelamin) {
    tampilkanError("Silakan pilih jenis kelamin.");
    inputJenisKelamin.focus();
    return;
  }

  if (!tanggalLahir) {
    tampilkanError("Tanggal lahir wajib diisi.");
    inputTanggalLahir.focus();
    return;
  }

  const maxId = akunData.reduce((max, item) => {
    return item.id_user > max ? item.id_user : max;
  }, 1003);

  const idBaru = maxId + 1;

  akunData.unshift({
    id_user: idBaru,
    nama_lengkap: namaLengkap,
    email: email,
    password: "$argon2id$v=19$....",
    no_telepon: telepon,
    jenis_kelamin: jenisKelamin,
    tanggal_lahir: tanggalLahir,
    foto_avatar: avatarBaru,
    role: role,
    status: "Aktif"
  });

  simpanAkun();
  tutupModalAkun();
  renderTable();
  tampilkanToast(`Akun ${namaLengkap} (#${idBaru}) berhasil ditambahkan`);
});

const modalStatus = document.getElementById("modalStatus");
const ikonModalStatus = document.getElementById("ikonModalStatus");
const judulModalStatus = document.getElementById("judulModalStatus");
const teksModalStatus = document.getElementById("teksModalStatus");
const buttonKonfirmStatus = document.getElementById("buttonKonfirmStatus");

function tutupModalStatus() {
  modalStatus.classList.remove("show");
  indexUbahStatus = null;
}

window.bukaUbahStatus = function (index) {
  const user = akunData[index];
  const isAktif = user.status === "Aktif";
  indexUbahStatus = index;

  if (isAktif) {
    ikonModalStatus.classList.remove("modeAktif");
    ikonModalStatus.innerHTML = '<img src="https://api.iconify.design/lucide/user-x.svg?color=%23d93838" alt="Nonaktifkan">';
    judulModalStatus.textContent = "Nonaktifkan Akun?";
    teksModalStatus.innerHTML = `Akun <strong>${user.nama_lengkap} (#${user.id_user})</strong> tidak akan bisa login, namun riwayat pesanannya tetap tersimpan aman.`;
    buttonKonfirmStatus.classList.remove("modeAktif");
    buttonKonfirmStatus.textContent = "Ya, Nonaktifkan";
  } else {
    ikonModalStatus.classList.add("modeAktif");
    ikonModalStatus.innerHTML = '<img src="https://api.iconify.design/lucide/user-check.svg?color=%231f7a44" alt="Aktifkan">';
    judulModalStatus.textContent = "Aktifkan Kembali Akun?";
    teksModalStatus.innerHTML = `Akun <strong>${user.nama_lengkap} (#${user.id_user})</strong> akan diaktifkan kembali dan dapat login ke BagMade.ID.`;
    buttonKonfirmStatus.classList.add("modeAktif");
    buttonKonfirmStatus.textContent = "Ya, Aktifkan";
  }

  modalStatus.classList.add("show");
};

document.getElementById("buttonBatalStatus").addEventListener("click", tutupModalStatus);

buttonKonfirmStatus.addEventListener("click", () => {
  if (indexUbahStatus !== null) {
    const user = akunData[indexUbahStatus];
    const statusBaru = user.status === "Aktif" ? "Nonaktif" : "Aktif";
    user.status = statusBaru;

    simpanAkun();
    renderTable();

    const pesan =
      statusBaru === "Nonaktif"
        ? `Akun "${user.nama_lengkap}" berhasil dinonaktifkan`
        : `Akun "${user.nama_lengkap}" berhasil diaktifkan kembali`;
    tampilkanToast(pesan);
  }
  tutupModalStatus();
});

modalAkun.addEventListener("click", (e) => {
  if (e.target === modalAkun) tutupModalAkun();
});

modalStatus.addEventListener("click", (e) => {
  if (e.target === modalStatus) tutupModalStatus();
});

document.addEventListener("DOMContentLoaded", renderTable);