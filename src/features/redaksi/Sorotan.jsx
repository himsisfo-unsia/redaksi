import { Container, Badge } from '@himsisfo/ui'
export default function Sorotan({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Sorotan · 01
            </p>
            <h2>
              Satu tulisan, <span className="mark">satu sudut pandang jernih.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Setiap edisi kami memilih satu tulisan yang layak dibaca lebih lama. Kali ini tentang
              mereka yang belajar setelah pekerjaan utama selesai.
            </p>
          </div>
        </div>

        <article
          className="featured-post tw:relative tw:grid tw:bg-panel tw:overflow-hidden"
          id="artikel-1"
        >
          <div className="post-cover tw:relative tw:overflow-hidden">
            <div className="art art-opini tw:relative tw:overflow-hidden" aria-hidden="true">
              <span className="art-tag tw:absolute">
                <Badge className="badge-glass">Opini</Badge>
              </span>
              <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">“</span>
              <span className="art-orb tw:absolute"></span>
              <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                Redaksi · Edisi 01
              </span>
            </div>
          </div>
          <div className="featured-body tw:flex tw:flex-col tw:items-start tw:justify-center">
            <Badge className="badge-violet">Sorotan edisi</Badge>
            <h3>Kelas malam, bukan kelas kedua.</h3>
            <p>
              Mahasiswa PJJ sering belajar setelah pekerjaan utama selesai. Kualitas pendidikan tidak
              seharusnya diukur dari seberapa sering seseorang bisa hadir serentak.
            </p>
            <span className="post-more tw:inline-flex tw:items-center tw:gap-2 tw:mt-5.5 tw:font-bold">
              Baca artikel{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
            <div className="post-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5">
              <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                NP
              </span>
              <span>
                <strong>Nadia Prameswari</strong> · 6 mnt baca
              </span>
            </div>
          </div>
          <a
            className="post-hit tw:absolute"
            {...link('artikel/kelas-malam-bukan-kelas-kedua')}
            aria-label="Baca artikel: Kelas malam, bukan kelas kedua."
          ></a>
        </article>
      </Container>
    </section>
  )
}
