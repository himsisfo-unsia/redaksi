async function dispatchDraft(event, form, recipient, subject, body) {
  const mailto =
    "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  const preview = form.querySelector("[data-preview]");
  const status = preview.querySelector("[role=status]");
  const text = preview.querySelector("textarea");
  text.value = "Kepada: " + recipient + "\nSubjek: " + subject + "\n\n" + body;
  preview.hidden = false;
  preview.scrollIntoView({ block: "nearest" });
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
    ? "https://mail.google.com/mail/?" +
      new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: subject, body })
    : mailto;
  if (destination.length > 1900) {
    status.textContent =
      "Draf terlalu panjang untuk tautan email. Pilih Salin draf atau ganti ringkasan dengan tautan dokumen.";
    return;
  }
  status.textContent = "Belum terkirim. Jika aplikasi email tidak terbuka, pilih Salin draf.";
  if (gmail) {
    window.open(destination, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = destination;
  }
}

document.addEventListener("submit", async (event) => {
  const editorialForm = event.target.closest("form[data-editorial-email]");
  if (editorialForm) {
    event.preventDefault();
    const fields = new FormData(editorialForm);
    const value = (key) => String(fields.get(key) || "").trim();
    const subject = "[Redaksi HIMSISFO] " + value("kategori") + " - " + value("judul");
    const body = [
      "Halo Tim Redaksi HIMSISFO,", "",
      "NAMA UNTUK PUBLIKASI",
      "Penulis: " + (value("pena") || value("nama")),
      value("pena") ? "Gunakan nama pena saja. Jangan publikasikan nama asli." : "Gunakan nama asli.", "",
      "VERIFIKASI REDAKSI (TIDAK DIPUBLIKASIKAN)",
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
    await dispatchDraft(event, editorialForm, editorialForm.dataset.editorialEmail, subject, body);
    return;
  }

  const workForm = event.target.closest("form[data-work-email]");
  if (workForm) {
    event.preventDefault();
    const fields = new FormData(workForm);
    const value = (key) => String(fields.get(key) || "").trim();
    const subject = "[Karya HIMSISFO] " + value("kategori") + " - " + value("judul");
    const body = [
      "Halo Tim Kurasi Karya HIMSISFO,", "",
      "IDENTITAS PEMBUAT",
      "Nama / Tim: " + value("nama"),
      "NIM: " + value("nim"),
      "Kontak: " + value("kontak"), "",
      "DETAIL KARYA",
      "Kategori: " + value("kategori"),
      "Tahun: " + value("tahun"),
      value("stack") ? "Teknologi: " + value("stack") : null,
      "Judul: " + value("judul"),
      "Tautan karya: " + value("tautan"), "",
      "Ringkasan & transparansi proses:",
      value("deskripsi").replace(/\r?\n/g, "\r\n"), "",
      "Saya menyatakan karya ini orisinal dan siap dikurasi untuk etalase HIMSISFO UNSIA."
    ].filter((line) => line !== null).join("\r\n");
    await dispatchDraft(event, workForm, workForm.dataset.workEmail, subject, body);
  }
});

document.addEventListener("input", (event) => {
  const form = event.target.closest("form[data-editorial-email], form[data-work-email]");
  if (form) {
    const preview = form.querySelector("[data-preview]");
    if (preview) preview.hidden = true;
  }
});

document
  .querySelectorAll('form[data-editorial-email] button[type="submit"], form[data-work-email] button[type="submit"]')
  .forEach((button) => {
    button.disabled = false;
  });
