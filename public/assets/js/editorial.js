document.addEventListener("submit", async (event) => {
  const form = event.target.closest("form[data-editorial-email]");
  if (!form) return;
  event.preventDefault();
  const fields = new FormData(form);
  const recipient = form.dataset.editorialEmail;
  const value = (key) => fields.get(key).trim();
  const subject = "[Redaksi HIMSISFO] " + value("kategori") + " - " + value("judul");
  const body = [
    "Halo Tim Redaksi HIMSISFO,", "",
    "NAMA UNTUK PUBLIKASI",
    "Penulis: " + (value("pena") || value("nama")),
    value("pena") ? "Gunakan nama pena saja. Jangan publikasikan nama asli." : "Gunakan nama asli.", "",
    "VERIFIKASI REDAKSI — JANGAN DIPUBLIKASIKAN",
    "Nama lengkap: " + value("nama"),
    "NIM: " + value("nim"),
    "Kontak: " + value("kontak"), "",
    "NASKAH",
    "Kategori: " + value("kategori"),
    "Judul: " + value("judul"), "",
    "Ringkasan atau tautan naskah:",
    value("ringkasan").replace(/\r?\n/g, "\r\n"), "",
    "Saya menyatakan tulisan ini karya saya sendiri dan bersedia mengikuti proses penyuntingan redaksi."
  ].join("\r\n");
  const mailto = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
  const preview = form.querySelector("[data-preview]");
  const status = preview.querySelector("[role=status]");
  const text = preview.querySelector("textarea");
  text.value = "Kepada: " + recipient + "\nSubjek: " + subject + "\n\n" + body;
  preview.hidden = false;
  preview.scrollIntoView({block: "nearest"});
  if (event.submitter?.value === "copy") {
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = "Draf disalin. Tempelkan ke email dan kirim ke " + recipient + ".";
    } catch {
      text.focus();
      text.select();
      status.textContent = "Salin teks yang dipilih, lalu tempelkan ke aplikasi email.";
    }
    return;
  }
  const gmail = event.submitter?.value === "gmail";
  const destination = gmail
    ? "https://mail.google.com/mail/?" + new URLSearchParams({
        view: "cm", fs: "1", to: recipient, su: subject, body
      })
    : mailto;
  if (destination.length > 1900) {
    status.textContent = "Draf terlalu panjang untuk tautan email. Pilih Salin draf atau ganti ringkasan dengan tautan dokumen.";
    return;
  }
  status.textContent = "Belum terkirim. Jika aplikasi email tidak terbuka, pilih Salin draf.";
  if (gmail) {
    window.open(destination, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = destination;
  }
});

document.addEventListener("input", (event) => {
  const form = event.target.closest("form[data-editorial-email]");
  if (form) form.querySelector("[data-preview]").hidden = true;
});

// Keep submission disabled until the local draft handler is ready.
document.querySelectorAll('form[data-editorial-email] button[type="submit"]').forEach(button => {
  button.disabled = false;
});
