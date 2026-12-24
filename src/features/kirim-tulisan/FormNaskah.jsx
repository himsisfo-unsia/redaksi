import { categories } from '../redaksi/categories'
import { Container, Card, Field, Button, Icon } from '@himsisfo/ui'
import { email } from '../../lib/links'
export default function FormNaskah() {
  return (
    <Container className="submission-layout">
      <Card as="section">
        <h2>Penulis dan naskah</h2>
        <noscript>
          Aktifkan JavaScript untuk membuat draf atau kirim tulisan langsung ke {email}.
        </noscript>
        <form data-editorial-email={email} method="post">
          <div className="form-grid tw:grid tw:gap-4.5">
            <Field>
              <label htmlFor="tulis-nama">Nama lengkap</label>
              <input
                className="input"
                id="tulis-nama"
                name="nama"
                type="text"
                placeholder="Nama sesuai data mahasiswa"
                pattern=".*\S.*"
                required
              />
            </Field>
            <Field>
              <label htmlFor="tulis-nim">NIM</label>
              <input
                className="input"
                id="tulis-nim"
                name="nim"
                type="text"
                inputMode="numeric"
                pattern="[0-9]+"
                title="Masukkan NIM dalam angka tanpa spasi"
                placeholder="Nomor induk mahasiswa"
                required
              />
            </Field>
            <Field className="span-2">
              <label htmlFor="tulis-pena">Nama pena (opsional)</label>
              <input
                className="input"
                id="tulis-pena"
                name="pena"
                type="text"
                pattern=".*\S.*"
                autoComplete="off"
                aria-describedby="pena-info"
                placeholder="Kosongkan untuk menggunakan nama asli"
              />
              <p className="hint" id="pena-info">
                Nama lengkap dan NIM wajib untuk verifikasi redaksi. Jika kamu mengisi nama pena, hanya
                nama pena yang akan tampil sebagai penulis. NIM dan kontak tidak dipublikasikan.
              </p>
            </Field>
            <Field className="span-2">
              <label htmlFor="tulis-kontak">Email atau WhatsApp</label>
              <input
                className="input"
                id="tulis-kontak"
                name="kontak"
                type="text"
                placeholder="nama@email.com"
                required
              />
            </Field>
            <Field>
              <label htmlFor="tulis-kategori">Kategori</label>
              <select className="select" id="tulis-kategori" name="kategori" required>
                <option value="">Pilih kategori</option>
                {categories.map(label => <option key={label}>{label}</option>)}
              </select>
            </Field>
            <Field>
              <label htmlFor="tulis-judul">Judul tulisan</label>
              <input
                className="input"
                id="tulis-judul"
                name="judul"
                type="text"
                placeholder="Judul sementara tulisanmu"
                required
              />
            </Field>
            <Field className="span-2">
              <label htmlFor="tulis-ringkasan">Ringkasan atau tautan naskah</label>
              <textarea
                className="textarea"
                id="tulis-ringkasan"
                name="ringkasan"
                placeholder="Tulis ringkasan atau tempel tautan naskah yang bisa dibuka tim redaksi."
                required
              ></textarea>
              <span className="hint">Jangan kirim data pribadi yang sensitif di kolom ini.</span>
            </Field>
            <Field className="span-2">
              <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                <input type="checkbox" name="orisinal" required />
                <span>
                  Saya menyatakan tulisan ini karya saya sendiri dan bersedia mengikuti proses
                  penyuntingan redaksi.
                </span>
              </label>
            </Field>
          </div>
          <div className="form-note tw:flex tw:items-start tw:gap-2.5" style={{ marginTop: '16px' }}>
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Draf ditujukan ke <strong>{email}</strong>. Periksa isinya, lampirkan berkas bila perlu,
              lalu tekan Kirim di aplikasi email. Opsi Gmail menyertakan isi draf dalam URL yang dapat
              tersimpan di riwayat browser.
            </span>
          </div>
          <div className="form-actions">
            <Button variant="navy" type="submit" disabled>
              <svg className="icon icon-sm" aria-hidden="true">
                <use href="#i-mail"></use>
              </svg>
              Buka aplikasi email
            </Button>
            <Button variant="outline" type="submit" disabled value="gmail">
              Buka Gmail
            </Button>
            <Button variant="outline" type="submit" disabled value="copy">
              Salin draf
            </Button>
          </div>
          <div data-preview hidden style={{ marginTop: '20px' }}>
            <p role="status"></p>
            <Field as="label" style={{ marginTop: '12px' }}>
              Draf email<textarea className="textarea" readOnly rows="9"></textarea>
            </Field>
          </div>
        </form>
      </Card>
      <aside>
        <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
          Sebelum mengirim
        </p>
        <h2>Panduan singkat</h2>
        <ul className="writing-tips">
          <li>Tulis dengan bahasa yang jelas dan argumen yang bisa dipertanggungjawabkan.</li>
          <li>Untuk opini/kritik, usahakan 600–1.000 kata; untuk catatan ringan, 400–700 kata.</li>
          <li>
            Jika memakai nama pena, periksa juga nama berkas, isi naskah, dan identitas pemilik dokumen
            yang kamu bagikan.
          </li>
          <li>Redaksi dapat menyunting judul, ejaan, dan struktur tanpa mengubah gagasan utama.</li>
        </ul>
        <p className="review-note">
          Tim redaksi akan menghubungimu jika naskah dipilih untuk diterbitkan.
        </p>
        <p>Jika mengirim langsung, sertakan nama lengkap, NIM, kontak, dan nama pena bila digunakan.</p>
        <a className="editor-address" href={'mailto:' + email}>
          {email}
        </a>
        <p>
          <a
            className="editor-address"
            href={'https://mail.google.com/mail/?view=cm&fs=1&to=' + email}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tulis di Gmail{' '}
            <Icon name="external" size={16} className="action-icon" />
          </a>
        </p>
      </aside>
    </Container>
  )
}
