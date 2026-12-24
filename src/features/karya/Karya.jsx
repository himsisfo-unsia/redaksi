import { features } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Katalog from './Katalog'
import Kriteria from './Kriteria'
import AjakanKirimKarya from './AjakanKirimKarya'

export default function Karya({ site }) {
  return (
    <MainLayout
      site={site}
      title="Karya Mahasiswa"
      description="Showcase penelitian, proyek teknologi, portofolio, dan prestasi mahasiswa Sistem Informasi UNSIA."
    >
      <main id="konten">
        {!features.karya && <a data-category-redirect {...site.link('karya')}>Buka Karya di Redaksi</a>}
        <Hero {...site} />
        <Katalog {...site} />
        <Kriteria />
        <AjakanKirimKarya {...site} />
      </main>
    </MainLayout>
  )
}
