import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import FormNaskah from './FormNaskah'

export default function KirimTulisan({ site }) {
  return (
    <MainLayout
      site={site}
      title="Kirim Tulisan"
      description="Panduan dan formulir untuk menyiapkan draf email naskah mahasiswa ke Redaksi HIMSISFO UNSIA."
      scripts={['editorial']}
    >
      <main id="konten" className="submission">
        <Hero {...site} />
        <FormNaskah />
      </main>
    </MainLayout>
  )
}
