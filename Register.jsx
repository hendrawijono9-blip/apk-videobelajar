import Header from '../components/Header'
import Input from '../components/Input'
import Button from '../components/Button'
import GoogleButton from '../components/GoogleButton'

function Register() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <div className="px-4 py-10">
        <div className="max-w-[590px] mx-auto bg-white border border-gray-100 rounded-lg p-5 md:p-9">
          <h1 className="font-heading font-semibold text-2xl md:text-3xl text-center">Pendaftaran Akun</h1>
          <p className="text-gray-500 text-center mt-2 mb-8">Yuk, daftarkan akunmu sekarang juga!</p>

          <Input label="Nama Lengkap" />
          <Input label="E-Mail" type="email" />

          <label className="block mb-4 md:hidden">
            <span className="text-gray-500">Jenis Kelamin <span className="text-red-500">*</span></span>
            <select className="mt-1 w-full h-12 px-3 border border-gray-200 rounded-md">
              <option>Wanita</option>
              <option>Pria</option>
            </select>
          </label>

          <p className="text-gray-500 mb-1">No. Hp <span className="text-red-500">*</span></p>
          <div className="flex gap-4 mb-4">
            <div className="flex items-center gap-2 h-12 px-3 border border-gray-200 rounded-md">
              <span className="w-7 h-5 border border-gray-200">
                <span className="block h-1/2 bg-red-600"></span>
                <span className="block h-1/2 bg-white"></span>
              </span>
              <select>
                <option>+62</option>
              </select>
            </div>
            <input type="tel" className="flex-1 min-w-0 h-12 px-3 border border-gray-200 rounded-md" />
          </div>

          <Input label="Kata Sandi" type="password" />
          <Input label="Konfirmasi Kata Sandi" type="password" />
          <p className="text-right text-gray-500 mb-5">Lupa Password?</p>

          <Button to="/login">Daftar</Button>
          <Button variant="secondary" to="/login">Masuk</Button>

          <p className="text-center text-gray-400 mb-4">atau</p>
          <GoogleButton text="Daftar dengan Google" />
        </div>
      </div>
    </div>
  )
}

export default Register