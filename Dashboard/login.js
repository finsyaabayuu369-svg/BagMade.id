const akunAdmin = {
  email: "admin@bagmade.id",
  password: "admin123"
};

const formLogin = document.getElementById("formLogin");
const inputEmail = document.getElementById("inputEmail");
const inputPassword = document.getElementById("inputPassword");
const cekPassword = document.getElementById("cekPassword");
const pesanError = document.getElementById("pesanError");
const buttonLogin = document.getElementById("buttonLogin");
const toastNotif = document.getElementById("toastNotif");
const toastText = document.getElementById("toastText");

function tampilkanError(pesan) {
  pesanError.textContent = pesan;
  pesanError.classList.add("show");
}

function sembunyikanError() {
  pesanError.textContent = "";
  pesanError.classList.remove("show");
}

cekPassword.addEventListener("change", () => {
  inputPassword.type = cekPassword.checked ? "text" : "password";
});

inputEmail.addEventListener("input", sembunyikanError);
inputPassword.addEventListener("input", sembunyikanError);

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();
  sembunyikanError();

  const email = inputEmail.value.trim().toLowerCase();
  const password = inputPassword.value;

  if (!email) {
    tampilkanError("Email wajib diisi.");
    inputEmail.focus();
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    tampilkanError("Format email tidak valid.");
    inputEmail.focus();
    return;
  }

  if (!password) {
    tampilkanError("Password wajib diisi.");
    inputPassword.focus();
    return;
  }

  if (email !== akunAdmin.email || password !== akunAdmin.password) {
    tampilkanError("Email atau password admin salah.");
    return;
  }

  localStorage.setItem("bagmade_admin_login", "true");
  buttonLogin.disabled = true;
  buttonLogin.textContent = "Memproses...";

  toastText.textContent = "Login berhasil! Mengalihkan ke dashboard...";
  toastNotif.classList.add("show");

  setTimeout(() => {
    window.location.href = "../Ringkasan_dashboard/ringkasan.html";
  }, 1000);
});