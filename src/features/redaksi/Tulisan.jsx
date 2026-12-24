import { WorkCards } from '../karya/Katalog'
import AgendaCards from './AgendaCards'
import { categories } from './categories'
import { Container, Badge, Icon } from '@himsisfo/ui'
export default function Tulisan({ link }) {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="tulisan"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Publikasi · 02
            </p>
            <h2>
              Jelajahi <span className="mark">Redaksi.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Artikel, agenda, dan karya di sini masih berupa contoh. Pilih kategori untuk menyaring publikasi.
            </p>
          </div>
        </div>

        <div className="guide-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3.5 tw:mb-5.5">
          <div
            className="chip-row"
            data-filter-group="redaksi"
            role="group"
            aria-label="Filter kategori tulisan"
          >
            <button className="chip" type="button" data-filter="all" aria-pressed="true">
              Semua
            </button>
            {categories.map(label => (
              <button key={label} className="chip" type="button" data-filter={label.toLowerCase()} aria-pressed="false">
                {label}
              </button>
            ))}
          </div>
          <p className="result-line tw:mb-4" style={{ margin: '0' }}>
            Menampilkan <strong aria-live="polite" data-count-for="redaksi">16</strong> publikasi
          </p>
        </div>

        <div className="redaksi-grid tw:grid tw:gap-5" data-filter-target="redaksi">
          <article
            className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-category="edukasi"
            id="artikel-2"
          >
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-edukasi tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Edukasi</Badge>
                </span>
                <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Panduan belajar
                </span>
              </div>
            </div>
            <div className="post-body tw:flex tw:flex-col tw:p-5.5">
              <div className="post-meta-row tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-3">
                <Badge className="badge-mint">Edukasi</Badge>
                <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                  4 mnt baca
                </span>
              </div>
              <h3>KRS bukan sekadar klik: membaca ulang tujuan belajar.</h3>
              <p>
                Rencana studi yang baik bukan yang paling padat, melainkan yang paling jujur tentang
                kemampuan dan tujuanmu.
              </p>
              <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                  <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    BA
                  </span>
                  Bagas Ardiansyah
                </span>
                <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                  Baca{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/krs-bukan-sekadar-klik')}
              aria-label="Baca artikel: KRS bukan sekadar klik"
            ></a>
          </article>

          <article
            className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-category="opini"
            id="artikel-3"
          >
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-kritik tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Opini</Badge>
                </span>
                <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">!</span>
                <span className="art-bars tw:absolute tw:flex tw:items-end">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">Suara kampus</span>
              </div>
            </div>
            <div className="post-body tw:flex tw:flex-col tw:p-5.5">
              <div className="post-meta-row tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-3">
                <Badge className="badge-lime">Opini</Badge>
                <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                  5 mnt baca
                </span>
              </div>
              <h3>Kritik untuk kampus daring: jangan berhenti di grup WhatsApp.</h3>
              <p>
                Keluhan yang berputar di grup sering tidak sampai ke meja yang bisa mengambil keputusan.
                Ada cara yang lebih terarah.
              </p>
              <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    TR
                  </span>
                  Tim Redaksi
                </span>
                <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                  Baca{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/kritik-untuk-kampus-daring')}
              aria-label="Baca artikel: Kritik untuk kampus daring"
            ></a>
          </article>

          <article
            className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-category="edukasi"
            id="artikel-4"
          >
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-riset tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Edukasi</Badge>
                </span>
                <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">Literasi riset</span>
              </div>
            </div>
            <div className="post-body tw:flex tw:flex-col tw:p-5.5">
              <div className="post-meta-row tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-3">
                <Badge className="badge-mint">Edukasi</Badge>
                <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                  7 mnt baca
                </span>
              </div>
              <h3>Dari tanya ke riset: cara memulai penelitian kecil di kelas PJJ.</h3>
              <p>
                Penelitian tidak harus dimulai dari laboratorium besar. Ia bisa dimulai dari satu
                pertanyaan yang mengganggu.
              </p>
              <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                  <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    SP
                  </span>
                  Salsabila Putri
                </span>
                <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                  Baca{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/dari-tanya-ke-riset')}
              aria-label="Baca artikel: Dari tanya ke riset"
            ></a>
          </article>

          <article
            className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-category="integritas"
            id="artikel-5"
          >
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-ai tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Integritas</Badge>
                </span>
                <span className="art-glyph art-glyph-word tw:absolute tw:font-heading tw:font-bold">
                  AI
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Etika &amp; teknologi
                </span>
              </div>
            </div>
            <div className="post-body tw:flex tw:flex-col tw:p-5.5">
              <div className="post-meta-row tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-3">
                <Badge className="badge-violet">Integritas</Badge>
                <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                  5 mnt baca
                </span>
              </div>
              <h3>Literasi akademik di era AI: alat bantu atau jalan pintas?</h3>
              <p>
                Pertanyaannya bukan pakai atau tidak, melainkan kapan, sejauh mana, dan sejujur apa kita
                mengakuinya.
              </p>
              <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                  <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    RA
                  </span>
                  Rafi Alfarizi
                </span>
                <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                  Baca{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/literasi-akademik-di-era-ai')}
              aria-label="Baca artikel: Literasi akademik di era AI"
            ></a>
          </article>

          <article
            className="post-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-category="kabar"
            id="artikel-6"
          >
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-kelas tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Kabar</Badge>
                </span>
                <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">09</span>
                <span className="art-window tw:absolute tw:flex tw:items-end tw:p-2.5">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Catatan lapangan
                </span>
              </div>
            </div>
            <div className="post-body tw:flex tw:flex-col tw:p-5.5">
              <div className="post-meta-row tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-3">
                <Badge className="badge-cyan">Kabar</Badge>
                <span className="post-read tw:font-medium tw:uppercase tw:whitespace-nowrap">
                  4 mnt baca
                </span>
              </div>
              <h3>Catatan dari kelas pukul sembilan malam.</h3>
              <p>
                Lampu meja, notifikasi kelas, dan jeda di antara pekerjaan: potret kecil belajar jarak
                jauh dari rumah masing-masing.
              </p>
              <div className="post-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4">
                <span className="post-author tw:inline-flex tw:items-center tw:gap-2 tw:text-muted tw:font-semibold">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    KD
                  </span>
                  Kirana Dewi
                </span>
                <span className="post-more-link tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                  Baca{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/catatan-kelas-pukul-sembilan-malam')}
              aria-label="Baca artikel: Catatan dari kelas pukul sembilan malam"
            ></a>
          </article>

          <AgendaCards link={link} />
          <WorkCards link={link} editorial />
          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="redaksi" hidden>
            <svg className="icon" aria-hidden="true">
              <use href="#i-pen"></use>
            </svg>
            <h3>Belum ada tulisan di kategori ini.</h3>
            <p>Pilih kategori lain, atau kirim tulisanmu ke Redaksi HIMSISFO.</p>
          </div>
        </div>
        <div className="tw:mt-6 tw:flex tw:flex-wrap tw:gap-6">
          <a className="link-arrow" {...link('kirim-tulisan')}>
            Kirim tulisan{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
          <a className="link-arrow" {...link('karya/kirim')}>
            Kirim karya{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </div>
      </Container>
    </section>
  )
}
