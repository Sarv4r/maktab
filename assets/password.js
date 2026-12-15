// Shared feedback for new passwords only. Existing accounts can still sign in.
function validateNewPassword(password, login="") {
  if (Array.from(password.trim()).length < 8) throw Error("Parol kamida 8 ta belgidan iborat bo‘lsin.");
  if (new TextEncoder().encode(password).length > 72) throw Error("Parol juda uzun. Qisqaroq parol tanlang.");
  const normalized=password.trim().toLowerCase();
  if (normalized===login.toLowerCase() || /^(?:12345678(?:9(?:0)?)?|87654321|0987654321|password|passw0rd|qwerty(?:uiop)?|admin|ilmnuri|parol)[0-9!@#]*$/.test(normalized)
      || /^(.{1,3})\1+$/u.test(normalized)) {
    throw Error("Bu parolni taxmin qilish oson. Bir nechta turli so‘zdan foydalaning.");
  }
}
