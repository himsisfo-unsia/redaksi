import { Container, Badge, LinkButton } from '@himsisfo/ui'
import { getArticles } from '../../lib/articles'
import { getWorks } from '../../lib/works'

const works = getWorks()
const achievements = getArticles().filter((article) => article.categoryKey === 'apresiasi')
const totalCatalogItems = works.length + achievements.length

export default function Katalog({ link, asset }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="katalog">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Katalog karya &amp; prestasi · 01
            </p>
            <h2>
              Lihat apa yang <span className="mark">sedang dibangun mahasiswa.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Karya proyek teknologi dan prestasi mahasiswa Sistem Informasi UNSIA yang terverifikasi
              ditampilkan di sini agar dapat diuji langsung serta menjadi inspirasi bersama.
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
              Semua <span className="chip-count">{totalCatalogItems}</span>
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
            Menampilkan <strong data-count-for="karya">{totalCatalogItems}</strong> karya &amp;
            prestasi
          </p>
        </div>

        <div className="work-grid work-grid-2 tw:grid tw:gap-5 tw:gap-5.5" data-filter-target="karya">
          <WorkCards link={link} asset={asset} />
          <div
            className="empty-state tw:bg-panel tw:text-center"
            data-filter-empty="karya"
            hidden={totalCatalogItems > 0}
          >
            <svg className="icon" aria-hidden="true">
              <use href="#i-layers"></use>
            </svg>
            <h3>Belum ada karya di kategori ini.</h3>
            <p>
              Punya proyek kuliah, riset, portofolio, atau prestasi? Kirim karyamu agar dapat dikurasi
              untuk etalase HIMSISFO UNSIA.
            </p>
            <div className="tw:mt-5">
              <LinkButton variant="navy" size="sm" {...link('karya/kirim')}>
                Kirim karyamu →
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function WorkCards({ link, asset, editorial = false }) {
  const showAchievements = !editorial && achievements.length > 0
  if (!works.length && !showAchievements) return null

  return (
    <>
      {works.map((work) => (
        <article
          key={work.slug}
          className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          id={(editorial ? 'redaksi-karya-' : 'karya-') + work.slug}
          data-category={editorial ? 'karya' : work.categoryKey}
        >
          <div className="work-cover tw:relative tw:overflow-hidden">
            {work.cover ? (
              <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                <img
                  className="art-photo-img"
                  src={asset(work.cover)}
                  alt=""
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-cat tw:absolute">
                  <Badge className="badge-glass">{editorial ? 'Karya' : work.category}</Badge>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  {work.status}
                </span>
              </div>
            ) : (
              <div className="art art-code tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-glass">{editorial ? 'Karya' : work.category}</Badge>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  {work.status}
                </span>
              </div>
            )}
          </div>
          <div className="work-body tw:flex tw:flex-col tw:p-5.5">
            <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
              <span>{work.event}</span>
              <span>·</span>
              <span>{work.dateLabel || '2026'}</span>
            </div>
            <h3>{work.title}</h3>
            <p>{work.summary}</p>
            <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                <span className="avatar avatar-aqua tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                  {work.initials}
                </span>
                {work.author}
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
            {...link('karya/' + work.slug)}
            aria-label={'Lihat karya mahasiswa: ' + work.title}
          ></a>
        </article>
      ))}

      {showAchievements &&
        achievements.map((item) => (
          <article
            key={item.slug}
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            id={'prestasi-' + item.slug}
            data-category="prestasi"
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              {item.cover ? (
                <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                  <img
                    className="art-photo-img"
                    src={asset(item.cover)}
                    alt=""
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="work-cat tw:absolute">
                    <Badge className="badge-ice">Prestasi</Badge>
                  </span>
                  <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                    {item.status}
                  </span>
                </div>
              ) : (
                <div className="art art-award tw:relative tw:overflow-hidden" aria-hidden="true">
                  <span className="work-cat tw:absolute">
                    <Badge className="badge-ice">Prestasi</Badge>
                  </span>
                  <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                    {item.status}
                  </span>
                </div>
              )}
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>{item.category}</span>
                <span>·</span>
                <span>{item.dateLabel || '2026'}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    {item.initials}
                  </span>
                  {item.author}
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Baca kisah{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('artikel/' + item.slug)}
              aria-label={'Baca apresiasi prestasi: ' + item.title}
            ></a>
          </article>
        ))}
    </>
  )
}
