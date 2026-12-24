import { Container, LinkButton } from '@himsisfo/ui'
export default function AjakanKirimKarya({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10">
      <Container>
        <div className="cta-band on-dark tw:relative tw:grid tw:items-center tw:overflow-hidden">
          <div className="cta-copy">
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Panggung berikutnya
            </p>
            <h2>
              Punya karya yang <span className="grad-text">layak dilihat?</span>
            </h2>
            <p>
              Entah itu proyek mata kuliah, riset kecil, desain portofolio, atau prestasi yang
              membanggakan — kirimkan ringkasannya. Tim kurasi HIMSISFO akan meninjau dan membantumu
              merapikan cara bercerita tentang karya tersebut.
            </p>
            <div className="mini-tags">
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Penelitian</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Proyek teknologi</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Portofolio</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Prestasi</span>
            </div>
            <div className="cta-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-7">
              <LinkButton size="lg" {...link('karya/kirim')} data-legacy="kirim-karya">
                Kirim karyamu{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </LinkButton>
              <LinkButton variant="light" size="lg" {...link('aspirasi')}>
                Tanya kurasi
              </LinkButton>
            </div>
          </div>
          <div className="cta-visual tw:flex tw:flex-col tw:justify-center tw:gap-3.5">
            <div className="cta-steps tw:grid tw:gap-3">
              <div className="flow-step tw:flex tw:items-center tw:gap-3.5">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-file"></use>
                </svg>
                <div>
                  <strong>Siapkan ringkasan</strong>
                  <small>Masalah, proses, hasil, dan peranmu dalam tim.</small>
                </div>
                <span className="flow-num">01</span>
              </div>
              <div className="flow-step tw:flex tw:items-center tw:gap-3.5">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-link"></use>
                </svg>
                <div>
                  <strong>Lampirkan tautan karya</strong>
                  <small>Repositori, dokumen, prototipe, atau portofolio.</small>
                </div>
                <span className="flow-num">02</span>
              </div>
              <div className="flow-step tw:flex tw:items-center tw:gap-3.5">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-sparkles"></use>
                </svg>
                <div>
                  <strong>Kurasi &amp; publikasi</strong>
                  <small>Kami bantu rapikan narasi, lalu tampilkan di katalog.</small>
                </div>
                <span className="flow-num">03</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
