import { Container } from '@himsisfo/ui'
export default function Kriteria() {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="kriteria"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Kriteria kurasi · 02
            </p>
            <h2>
              Yang kami cari dari <span className="mark">sebuah karya.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Bukan sekadar tampilan keren. Kami melihat kejelasan masalah, proses yang bisa dipelajari,
              dan tanggung jawab dalam menggunakan data.
            </p>
          </div>
        </div>
        <div className="kriteria-grid tw:grid tw:gap-4">
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-sparkles"></use>
            </svg>
            <h3>Orisinalitas</h3>
            <p>
              Ada sudut pandang atau solusi yang benar-benar lahir dari prosesmu sendiri, bukan tempelan
              template.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-target"></use>
            </svg>
            <h3>Kejelasan masalah</h3>
            <p>
              Siapa yang terdampak, apa yang belum terjawab, dan mengapa karya ini relevan untuk
              dikerjakan.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-heart"></use>
            </svg>
            <h3>Dampak &amp; kegunaan</h3>
            <p>
              Apakah karya ini memudahkan orang lain, membuka pemahaman baru, atau menjadi langkah awal
              yang nyata.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-shield"></use>
            </svg>
            <h3>Etika data</h3>
            <p>
              Data pribadi disamarkan, izin diperoleh, dan batasan penelitian dijelaskan secara terbuka.
            </p>
          </article>
        </div>
      </Container>
    </section>
  )
}
