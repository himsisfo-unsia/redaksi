import { Container, Badge } from '@himsisfo/ui'
export default function Katalog({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="katalog">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Katalog karya · 01
            </p>
            <h2>
              Lihat apa yang <span className="mark">sedang dikerjakan mahasiswa.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Filter berdasarkan kategori. Setiap karya membuka ringkasan masalah, pendekatan, dan hasil
              yang bisa dipelajari dari prosesnya.
            </p>
          </div>
        </div>

        <div className="guide-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3.5 tw:mb-5.5">
          <div
            className="chip-row"
            data-filter-group="karya"
            role="group"
            aria-label="Filter kategori karya"
          >
            <button className="chip" type="button" data-filter="all" aria-pressed="true">
              Semua <span className="chip-count">6</span>
            </button>
            <button className="chip" type="button" data-filter="penelitian" aria-pressed="false">
              Penelitian
            </button>
            <button className="chip" type="button" data-filter="proyek" aria-pressed="false">
              Proyek Teknologi
            </button>
            <button className="chip" type="button" data-filter="portofolio" aria-pressed="false">
              Portofolio
            </button>
            <button className="chip" type="button" data-filter="prestasi" aria-pressed="false">
              Prestasi
            </button>
          </div>
          <p className="result-line tw:mb-4" style={{ margin: '0' }}>
            Menampilkan <strong data-count-for="karya">6</strong> karya
          </p>
        </div>

        <div className="work-grid work-grid-2 tw:grid tw:gap-5 tw:gap-5.5" data-filter-target="karya">
          <WorkCards link={link} />
          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="karya" hidden>
            <svg className="icon" aria-hidden="true">
              <use href="#i-layers"></use>
            </svg>
            <h3>Belum ada karya di kategori ini.</h3>
            <p>Pilih kategori lain, atau kirim karyamu agar bisa dikurasi untuk panggung berikutnya.</p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function WorkCards({ link, editorial = false }) {
  return <>
          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-1"
            data-category={editorial ? "karya" : "proyek"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-sigap tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Proyek Teknologi</Badge>
                </span>
                <div className="art-window-ui tw:absolute tw:p-3">
                  <div className="ui-bar tw:flex tw:items-center tw:pb-2.5 tw:uppercase">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span>SIGAP / live</span>
                  </div>
                  <svg
                    className="ui-pulse tw:mt-2.5"
                    viewBox="0 0 300 64"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0 36 H70 L84 36 L96 12 L112 54 L126 28 L140 36 H300" />
                  </svg>
                  <div className="ui-stats tw:flex tw:justify-between tw:gap-2.5 tw:mt-2 tw:uppercase">
                    <span>
                      Respons <b>04:12</b>
                    </span>
                    <span>
                      Status <b>Siaga</b>
                    </span>
                  </div>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Capstone · 2025
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Tim Capstone</span>
                <span>·</span>
                <span>Angkatan 2023</span>
                <span>·</span>
                <span>2025</span>
              </div>
              <h3>SIGAP — Sistem Informasi Gawat Darurat Puskesmas</h3>
              <p>
                Dasbor pelaporan kegawatdaruratan untuk mempercepat koordinasi antarfasilitas kesehatan
                di wilayah layanan.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Kesehatan</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Dasbor</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Capstone</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    TC
                  </span>
                  Tim Capstone
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/sigap')}
              data-legacy="karya-1"
              aria-label="Lihat detail karya: SIGAP — Sistem Informasi Gawat Darurat Puskesmas"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-2"
            data-category={editorial ? "karya" : "penelitian"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-sentimen tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Penelitian</Badge>
                </span>
                <div className="art-chart tw:absolute tw:flex tw:items-end tw:gap-2.5">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Riset teks · 2026
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Rafi Alfarizi</span>
                <span>·</span>
                <span>Angkatan 2024</span>
                <span>·</span>
                <span>2026</span>
              </div>
              <h3>Analisis Sentimen Layanan PJJ di Media Sosial</h3>
              <p>
                Membaca keluhan dan harapan mahasiswa daring dari percakapan publik untuk menemukan
                prioritas perbaikan layanan.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">NLP</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Media sosial</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Riset teks</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    RA
                  </span>
                  Rafi Alfarizi
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/sentimen-pjj')}
              data-legacy="karya-2"
              aria-label="Lihat detail karya: Analisis Sentimen Layanan PJJ di Media Sosial"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-3"
            data-category={editorial ? "karya" : "portofolio"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-isyarat tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Portofolio</Badge>
                </span>
                <div className="art-phones tw:absolute tw:flex tw:items-center tw:gap-3">
                  <div className="art-phone tw:relative">
                    <span className="art-bubble tw:block"></span>
                    <span className="art-bubble b2 tw:block"></span>
                    <span className="art-bubble b3 tw:block"></span>
                  </div>
                  <div className="art-phone tw:relative">
                    <span className="art-bubble b2 tw:block"></span>
                    <span className="art-bubble tw:block"></span>
                    <span className="art-bubble b3 tw:block"></span>
                  </div>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">UI/UX · 2026</span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Salsabila Putri</span>
                <span>·</span>
                <span>Angkatan 2024</span>
                <span>·</span>
                <span>2026</span>
              </div>
              <h3>Ruang Isyarat — Aplikasi Belajar Bahasa Isyarat</h3>
              <p>
                Rancangan pengalaman belajar BISINDO berbasis mikro-interaksi harian, dari riset pengguna
                hingga prototipe interaktif.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">UI/UX</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Aksesibilitas</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Prototipe</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    SP
                  </span>
                  Salsabila Putri
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/ruang-isyarat')}
              data-legacy="karya-3"
              aria-label="Lihat detail karya: Ruang Isyarat — Aplikasi Belajar Bahasa Isyarat"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-4"
            data-category={editorial ? "karya" : "proyek"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-karbon tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Proyek Teknologi</Badge>
                </span>
                <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">
                  CO2
                </span>
                <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Dasbor emisi · 2026
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Tim Data</span>
                <span>·</span>
                <span>Angkatan 2023</span>
                <span>·</span>
                <span>2026</span>
              </div>
              <h3>Jejak Karbon Kampus — Dasbor Emisi Harian</h3>
              <p>
                Alat bantu visual untuk membaca jejak karbon aktivitas harian kampus dan menguji skenario
                pengurangan sederhana.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Keberlanjutan</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">
                  Visualisasi data
                </span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Web</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    TD
                  </span>
                  Tim Data
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/jejak-karbon-kampus')}
              data-legacy="karya-4"
              aria-label="Lihat detail karya: Jejak Karbon Kampus — Dasbor Emisi Harian"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-5"
            data-category={editorial ? "karya apresiasi" : "prestasi"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-award tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Prestasi</Badge>
                </span>
                <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">
                  02
                </span>
                <span className="art-medal tw:absolute tw:grid tw:place-items-center">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-award"></use>
                  </svg>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Kompetisi nasional · 2026
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Tim Aksara</span>
                <span>·</span>
                <span>Angkatan 2024</span>
                <span>·</span>
                <span>2026</span>
              </div>
              <h3>Juara 2 UI/UX Competition Nasional 2026</h3>
              <p>
                Rancangan layanan konseling sebaya untuk mahasiswa PJJ: anonim, terjadwal, dan terhubung
                dengan layanan kampus.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Kompetisi</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Desain layanan</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Tim</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    TA
                  </span>
                  Tim Aksara
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/kompetisi-ui-ux')}
              data-legacy="karya-5"
              aria-label="Lihat detail karya: Juara 2 UI/UX Competition Nasional 2026"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id="karya-6"
            data-category={editorial ? "karya" : "proyek"}
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-qr tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Proyek Teknologi</Badge>
                </span>
                <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">
                  QR
                </span>
                <span className="art-qr-box tw:absolute tw:p-2.5">
                  <span className="art-qr-code tw:block"></span>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Otomasi internal · 2026
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Divisi Media &amp; Teknologi</span>
                <span>·</span>
                <span>2026</span>
              </div>
              <h3>Absensi QR untuk Kegiatan HIMA</h3>
              <p>
                Sistem absensi ringan berbasis kode QR yang mempercepat presensi kegiatan dan merapikan
                rekap kehadiran otomatis.
              </p>
              <div className="work-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-3.5">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">QR</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Otomasi</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Internal</span>
              </div>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    MT
                  </span>
                  Media &amp; Teknologi
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/absensi-qr')}
              data-legacy="karya-6"
              aria-label="Lihat detail karya: Absensi QR untuk Kegiatan HIMA"
            ></a>
          </article>

  </>
}
