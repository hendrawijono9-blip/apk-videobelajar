import { useState } from 'react'
import { Link } from 'react-router'

function Header({ menu }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative flex justify-between items-center bg-white border-b border-gray-200 px-5 md:px-[120px] py-3">
      <span className="font-heading font-bold text-2xl text-amber-400">
        video<span className="text-orange-600">bel</span>ajar
      </span>

      {menu && (
        <>
          <div className="flex items-center gap-9 text-gray-600">
            <span className="hidden md:block">Kategori</span>
            <button onClick={() => setOpen(!open)} className="w-11 h-11 cursor-pointer">
              <img src="/avatar.jpg" alt="Profil" className="hidden md:block w-11 h-11 rounded-xl" />
              <span className="md:hidden text-2xl">☰</span>
            </button>
          </div>

          {open && (
            <nav className="absolute top-full left-0 w-full md:left-auto md:right-[120px] md:w-56 bg-white shadow-lg z-10">
              {['Kategori', 'Profil Saya', 'Kelas Saya', 'Pesanan Saya'].map((item) => (
                <p key={item} className={`px-4 py-3 border-b border-gray-200 text-gray-600 ${item === 'Kategori' ? 'md:hidden' : ''}`}>
                  {item}
                </p>
              ))}
              <Link to="/login" className="block px-4 py-3 text-orange-600">Keluar ↪</Link>
            </nav>
          )}
        </>
      )}
    </header>
  )
}

export default Header