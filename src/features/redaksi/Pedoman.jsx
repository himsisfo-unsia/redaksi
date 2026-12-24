import { Container, LinkButton } from '@himsisfo/ui'
export default function Pedoman({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="pedoman">
      <Container>
        <div className="editorial-band tw:grid tw:items-center">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Pedoman · 03
            </p>
            <h3>Cara Redaksi Bekerja</h3>
            <p>
              Redaksi HIMSISFO adalah ruang belajar menulis bersama. Kami menyunting untuk kejelasan,
              bukan untuk menyeragamkan suara.
            </p>
          </div>
          <ul className="pillar-list tw:grid tw:gap-4">
            <li>
              <strong>Independen</strong>
              <span>Keputusan editorial diambil oleh tim redaksi mahasiswa.</span>
            </li>
            <li>
              <strong>Konstruktif</strong>
              <span>Kritik disertai konteks, dampak, dan usulan langkah.</span>
            </li>
            <li>
              <strong>Terverifikasi</strong>
              <span>Klaim faktual dicek; opini diberi ruang yang jujur.</span>
            </li>
          </ul>
          <LinkButton variant="navy" {...link('kirim-tulisan')}>
            <svg className="icon icon-sm" aria-hidden="true">
              <use href="#i-pen"></use>
            </svg>
            Kirim tulisan
          </LinkButton>
        </div>
      </Container>
    </section>
  )
}
