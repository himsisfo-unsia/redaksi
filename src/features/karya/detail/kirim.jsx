import { Badge, Field, Button, LinkButton, Icon } from '@himsisfo/ui'
import { email } from '../../../lib/links'

export const title = 'Kirim karyamu'

export default function Kirim({ link }) {
  return (
    <div className="reader-pad">
      <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
        <Badge className="badge-cyan">Karya Mahasiswa</Badge>
        <Badge className="badge-lime">Kurasi terbuka</Badge>
      </div>
      <h1 className="reader-title">{title}</h1>
      <p className="reader-lead tw:mt-3.5 tw:text-muted">
        Isi data karya pribadi atau timmu di bawah ini untuk menyiapkan draf pengiriman resmi ke
        email tim kurasi HIMSISFO UNSIA.
      </p>
      <noscript>
        Aktifkan JavaScript untuk menyusun draf otomatis, atau kirim data karyamu langsung ke{' '}
        {email}.
      </noscript>
      <div style={{ marginTop: '24px' }}>
        <form data-work-email={email} method="post">
          <div className="form-grid tw:grid tw:gap-4.5">
            <Field>
              <label htmlFor="karya-nama">Nama lengkap / nama tim</label>
              <input
                className="input"
                id="karya-nama"
                name="nama"
                type="text"
                placeholder="Nama kamu atau tim"
                pattern=".*\S.*"
                required
              />
            </Field>
            <Field>
              <label htmlFor="karya-nim">NIM</label>
              <input
                className="input"
                id="karya-nim"
                name="nim"
                type="text"
                inputMode="numeric"
                pattern="[0-9]+"
                title="Masukkan NIM dalam angka tanpa spasi"
                placeholder="Nomor induk mahasiswa"
                required
              />
            </Field>
            <Field>
              <label htmlFor="karya-kontak">Email atau WhatsApp</label>
              <input
                className="input"
                id="karya-kontak"
                name="kontak"
                type="text"
                placeholder="nama@email.com"
                required
              />
            </Field>
            <Field>
              <label htmlFor="karya-kategori">Kategori karya</label>
              <select className="select" id="karya-kategori" name="kategori" required>
                <option value="">Pilih kategori</option>
                <option>Proyek Teknologi</option>
                <option>Penelitian</option>
                <option>Portofolio</option>
                <option>Prestasi</option>
              </select>
            </Field>
            <Field>
              <label htmlFor="karya-tahun">Tahun</label>
              <input
                className="input"
                id="karya-tahun"
                name="tahun"
                type="text"
                inputMode="numeric"
                placeholder="2026"
                required
              />
            </Field>
            <Field>
              <label htmlFor="karya-stack">
                Teknologi utama <span className="optional">(opsional)</span>
              </label>
              <input
                className="input"
                id="karya-stack"
                name="stack"
                type="text"
                placeholder="Contoh: React, Python, Figma"
              />
            </Field>
            <Field className="span-2">
              <label htmlFor="karya-judul">Judul karya</label>
              <input
                className="input"
                id="karya-judul"
                name="judul"
                type="text"
                placeholder="Judul yang menggambarkan karyamu"
                required
              />
            </Field>
            <Field className="span-2">
              <label htmlFor="karya-tautan">Tautan demo / repositori / portofolio</label>
              <input
                className="input"
                id="karya-tautan"
                name="tautan"
                type="url"
                placeholder="https://…"
                required
              />
              <span className="hint">
                Sertakan tautan demo aktif, repositori GitHub, atau dokumen portofolio yang dapat
                dibuka tim kurasi.
              </span>
            </Field>
            <Field className="span-2">
              <label htmlFor="karya-deskripsi">Ringkasan karya &amp; transparansi alat bantu</label>
              <textarea
                className="textarea"
                id="karya-deskripsi"
                name="deskripsi"
                placeholder="Jelaskan masalah yang diselesaikan, fitur utama, serta alat bantu atau AI yang dipakai selama pengembangan."
                required
              ></textarea>
            </Field>
            <Field className="span-2">
              <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                <input type="checkbox" name="orisinal" required />
                <span>
                  Saya menyatakan karya ini orisinal, disusun dengan jujur, dan saya memiliki hak
                  untuk menampilkannya di etalase HIMSISFO UNSIA.
                </span>
              </label>
            </Field>
          </div>
          <div className="form-note tw:flex tw:items-start tw:gap-2.5" style={{ marginTop: '16px' }}>
            <svg className="icon" aria-hidden="true">
              <use href="#i-info"></use>
            </svg>
            <span>
              Draf ditujukan ke <strong>{email}</strong>. Periksa kembali isinya, lampirkan tangkapan
              layar aplikasi bila ada, lalu tekan Kirim di aplikasi emailmu.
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
            <LinkButton variant="outline" {...link('karya')}>
              Batal
            </LinkButton>
          </div>
          <div data-preview hidden style={{ marginTop: '20px' }}>
            <p role="status"></p>
            <Field as="label" style={{ marginTop: '12px' }}>
              Draf email
              <textarea className="textarea" readOnly rows="10"></textarea>
            </Field>
          </div>
        </form>
        <p className="tw:mt-6 tw:text-muted">
          Atau kirim langsung ke{' '}
          <a className="editor-address" href={'mailto:' + email}>
            {email}
          </a>{' '}
          /{' '}
          <a
            className="editor-address"
            href={'https://mail.google.com/mail/?view=cm&fs=1&to=' + email}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tulis di Gmail <Icon name="external" size={15} className="action-icon" />
          </a>
        </p>
      </div>
    </div>
  )
}
