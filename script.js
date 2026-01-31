const lengthRange = document.getElementById('lengthRange');
const lengthVal = document.getElementById('lengthVal');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

lengthRange.addEventListener('input', () => {
  lengthVal.innerText = lengthRange.value;
});

function generatePassword() {
  const length = lengthRange.value; // Minimal sudah 8 dari setting HTML (min="8")
  const includeNumbers = document.getElementById('includeNumbers').checked;
  const includeSymbols = document.getElementById('includeSymbols').checked;

  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+}{[]:;?><=';

  let charPool = letters;
  if (includeNumbers) charPool += numbers;
  if (includeSymbols) charPool += symbols;

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    password += charPool.charAt(randomIndex);
  }

  document.getElementById('passwordDisplay').value = password;
  checkStrength(password, includeNumbers, includeSymbols);

  const passwordField = document.getElementById('passwordDisplay');
  passwordField.value = password;

  // Pastikan tipe input sesuai dengan status isVisible
  passwordField.type = isVisible ? 'text' : 'password';

  checkStrength(password, includeNumbers, includeSymbols);
}

let isVisible = false;

function togglePassword() {
  const passwordField = document.getElementById('passwordDisplay');
  const eyeIcon = document.getElementById('eyeIcon');

  isVisible = !isVisible;

  if (isVisible) {
    passwordField.type = 'text';
    eyeIcon.innerText = '🔒'; // Ikon saat terlihat
  } else {
    passwordField.type = 'password';
    eyeIcon.innerText = '👁️'; // Ikon saat tersembunyi
  }
}

function checkStrength(pw, hasNum, hasSym) {
  let score = 0;

  // 1. Bonus Panjang (Minimal 8 karakter dapat poin, 16 karakter dapat poin lebih)
  if (pw.length >= 8) score += 40;
  if (pw.length >= 16) score += 10; // Bonus untuk password ekstra panjang

  // 2. Bonus Variasi Karakter
  if (hasNum) score += 25;
  if (hasSym) score += 25;

  // Memastikan score tidak lebih dari 100
  score = Math.min(score, 100);

  // Update UI Bar
  strengthBar.style.width = score + '%';

  // Ubah warna dan teks berdasarkan skor
  if (score < 50) {
    strengthBar.className = 'progress-bar bg-danger';
    strengthText.innerText = 'Kekuatan: Lemah (Butuh Angka/Simbol)';
  } else if (score < 75) {
    strengthBar.className = 'progress-bar bg-warning';
    strengthText.innerText = 'Kekuatan: Cukup';
  } else if (score < 100) {
    strengthBar.className = 'progress-bar bg-info';
    strengthText.innerText = 'Kekuatan: Kuat';
  } else {
    strengthBar.className = 'progress-bar bg-primary';
    strengthText.innerText = 'Kekuatan: Sangat Aman & Sempurna!';
  }
}

function copyPassword() {
  const passwordField = document.getElementById('passwordDisplay');
  if (!passwordField.value) return;
  passwordField.select();
  navigator.clipboard.writeText(passwordField.value);
  alert('Password berhasil disalin!');
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const password = document.getElementById('passwordDisplay').value;
  const strength = document.getElementById('strengthText').innerText;
  const date = new Date().toLocaleString('id-ID');

  if (!password) {
    alert('Generate password terlebih dahulu!');
    return;
  }

  // Desain PDF Sederhana
  doc.setFontSize(20);
  doc.text('Informasi Password Aman', 20, 20);

  doc.setFontSize(12);
  doc.text('------------------------------------------', 20, 30);
  doc.text(`Tanggal Dibuat : ${date}`, 20, 40);
  doc.setFontSize(16);
  doc.text(`Password: ${password}`, 20, 60);
  doc.setFontSize(12);
  doc.text(strength, 20, 75);

  doc.setFontSize(10);
  doc.setTextColor(150);
  doc.text('Simpan file ini di tempat yang aman dan jangan bagikan password Anda.', 20, 100);

  // Download file
  doc.save(`password_${password.substring(0, 5)}.pdf`);
}
