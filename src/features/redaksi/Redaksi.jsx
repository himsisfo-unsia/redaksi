import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Sorotan from './Sorotan'
import Tulisan from './Tulisan'
import Pedoman from './Pedoman'

export default function Redaksi({ site }) {
  return (
    <MainLayout
      site={site}
      title="Redaksi Mahasiswa"
      description="Artikel, opini, kritik konstruktif, edukasi, dan kanal suara mahasiswa PJJ Sistem Informasi UNSIA."
    >
      <main id="konten">
        <Hero {...site} />
        <Sorotan {...site} />
        <Tulisan {...site} />
        <Pedoman {...site} />
      </main>
    </MainLayout>
  )
}
