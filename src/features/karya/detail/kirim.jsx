import { Badge, Field, Button, LinkButton } from '@himsisfo/ui'
export const title = 'Kirim karyamu'
export default function Kirim({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Karya Mahasiswa</Badge>
          <Badge className="badge-neutral">Kurasi terbuka</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Coba isi data karya pribadi atau tim. Formulir ini masih simulasi. Data tidak dikirim ke tim
          kurasi.
        </p>
        <div data-form-wrap style={{ marginTop: '24px' }}>
          <form data-demo data-ref-prefix="KRY">
            <div className="form-grid tw:grid tw:gap-4.5">
              <Field>
                <label htmlFor="karya-nama">Nama lengkap / nama tim</label>
                <input
                  className="input"
                  id="karya-nama"
                  name="nama"
                  type="text"
                  placeholder="Nama kamu atau tim"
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
                  <option>Penelitian</option>
                  <option>Proyek Teknologi</option>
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
                <label htmlFor="karya-tautan">
                  Tautan karya <span className="optional">(opsional)</span>
                </label>
                <input
                  className="input"
                  id="karya-tautan"
                  name="tautan"
                  type="url"
                  placeholder="https://…"
                />
                <span className="hint">Repositori, dokumen, prototipe, atau halaman portofolio.</span>
              </Field>
              <Field className="span-2">
                <label htmlFor="karya-deskripsi">Ringkasan karya</label>
                <textarea
                  className="textarea"
                  id="karya-deskripsi"
                  name="deskripsi"
                  placeholder="Masalah apa yang diangkat, bagaimana kamu mengerjakannya, dan apa hasilnya?"
                  required
                ></textarea>
              </Field>
              <Field className="span-2">
                <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                  <input type="checkbox" name="orisinal" required />
                  <span>
                    Saya menyatakan karya ini orisinal dan saya memiliki hak untuk membagikannya secara
                    publik.
                  </span>
                </label>
              </Field>
            </div>
            <div className="form-note tw:flex tw:items-start tw:gap-2.5" style={{ marginTop: '16px' }}>
              <svg className="icon" aria-hidden="true">
                <use href="#i-info"></use>
              </svg>
              <span>
                Mode prototipe: pengiriman disimulasikan di peramban dan belum terhubung ke server.
              </span>
            </div>
            <div className="form-actions">
              <Button variant="navy" type="submit">
                <svg className="icon icon-sm" aria-hidden="true">
                  <use href="#i-send"></use>
                </svg>
                Simulasikan pengiriman
              </Button>
              <LinkButton variant="outline" {...link('karya')}>
                Batal
              </LinkButton>
            </div>
          </form>
          <div className="demo-success" role="status">
            <span className="success-icon tw:inline-flex tw:items-center tw:justify-center tw:mb-4.5">
              <svg className="icon icon-lg" aria-hidden="true">
                <use href="#i-check"></use>
              </svg>
            </span>
            <h3>Simulasi selesai.</h3>
            <p>
              Terima kasih sudah berbagi. Di versi nyata, tim kurasi akan meninjau karyamu dan
              menghubungimu bila lolos kurasi.
            </p>
            <div className="ref-code tw:flex tw:flex-wrap tw:items-center tw:gap-2.5 tw:mt-4.5 tw:bg-panel">
              <span>Kode referensi</span>
              <strong data-ref-code>—</strong>
              <button type="button" data-copy-ref>
                <svg className="icon icon-sm" aria-hidden="true">
                  <use href="#i-copy"></use>
                </svg>
                Salin
              </button>
            </div>
            <p className="success-note tw:mt-3">
              Kode contoh ini tidak dapat digunakan untuk melacak kiriman.
            </p>
            <Button variant="outline" size="sm" type="button" data-form-reset>
              <svg className="icon icon-sm" aria-hidden="true">
                <use href="#i-refresh"></use>
              </svg>
              Kirim karya lain
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
