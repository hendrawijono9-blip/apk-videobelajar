const menus = {
  Kategori: ['Digital & Teknologi', 'Pemasaran', 'Manajemen Bisnis', 'Pengembangan Diri', 'Desain'],
  Perusahaan: ['Tentang Kami', 'FAQ', 'Kebijakan Privasi', 'Ketentuan Layanan', 'Bantuan'],
  Komunitas: ['Tips Sukses', 'Blog'],
}

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-5 md:px-[120px] py-10">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="max-w-md">
          <p className="font-heading font-bold text-2xl text-amber-400 mb-4">
            video<span className="text-orange-600">bel</span>ajar
          </p>
          <p className="font-bold mb-3">Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!</p>
          <p>Jl. Usman Effendi No. 50 Lowokwaru, Malang</p>
          <p>+62-877-7123-1234</p>
        </div>

        <div className="hidden md:flex gap-10">
          {Object.entries(menus).map(([title, items]) => (
            <div key={title}>
              <p className="font-bold mb-3">{title}</p>
              {items.map((item) => <p key={item} className="text-gray-500 mb-2">{item}</p>)}
            </div>
          ))}
        </div>

        <div className="md:hidden">
          {Object.entries(menus).map(([title, items]) => (
            <details key={title} className="mb-3">
              <summary className="font-bold">{title}</summary>
              {items.map((item) => <p key={item} className="text-gray-500 mt-2">{item}</p>)}
            </details>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col-reverse md:flex-row justify-between gap-4">
        <p className="text-gray-500">@2023 Gerobak Sayur All Rights Reserved.</p>
        <div className="flex gap-3">
          {['in', 'f', 'ig', 'tw'].map((icon) => (
            <span key={icon} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-400 font-bold">{icon}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer