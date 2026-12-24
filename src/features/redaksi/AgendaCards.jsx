import { Icon } from '@himsisfo/ui'

const agenda = [
  ['sekolah-data', 'Sekolah Data untuk Pemula', 'Mulai membaca dan mengolah data dengan latihan mandiri.'],
  ['bedah-karya', 'Bedah Karya', 'Ubah tugas kuliah menjadi portofolio yang menjelaskan proses kerjamu.'],
  ['pekan-literasi', 'Pekan Literasi Akademik', 'Belajar memeriksa sumber dan mengutip karya orang lain dengan jujur.'],
  ['temu-angkatan', 'Temu Angkatan dan Open House HIMA', 'Kenali teman lintas angkatan dan cara berkontribusi di HIMSISFO.'],
  ['tantangan-portofolio', 'Tantangan 7 Hari', 'Rapikan portofoliomu dengan satu langkah kecil setiap hari.'],
]

export default function AgendaCards({ link }) {
  return agenda.map(([slug,title,summary]) => (
    <article key={slug} data-category="kegiatan" className="post-card tw:flex tw:flex-col tw:gap-4 tw:p-6 tw:bg-panel">
      <p className="eyebrow tw:flex tw:items-center tw:gap-2"><Icon name="calendar"/>Kegiatan · Contoh</p>
      <h3>{title}</h3>
      <p className="tw:text-muted">{summary}</p>
      <a className="link-arrow tw:mt-auto" {...link('kegiatan/'+slug)}>Lihat agenda <Icon name="arrow-right"/></a>
    </article>
  ))
}
