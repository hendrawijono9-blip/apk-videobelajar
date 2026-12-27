import Header from '../components/Header'
import Input from '../components/Input'
import Button from '../components/Button'
import GoogleButton from '../components/GoogleButton'

function Login() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <div className="px-4 py-10">
        <div className="max-w-[590px] mx-auto bg-white border border-gray-100 rounded-lg p-5 md:p-9">
          <h1 className="font-heading font-semibold text-2xl md:text-3xl text-center">Masuk ke Akun</h1>
          <p className="text-gray-500 text-center mt-2 mb-8">Yuk, lanjutin belajarmu di videobelajar.</p>

          <Input label="E-Mail" type="email" />
          <Input label="Kata Sandi" type="password" />
          <p className="text-right text-gray-500 mb-5">Lupa Password?</p>

          <Button to="/">Masuk</Button>
          <Button variant="secondary" to="/register">Daftar</Button>

          <p className="text-center text-gray-400 mb-4">atau</p>
          <GoogleButton text="Masuk dengan Google" />
        </div>
      </div>
    </div>
  )
}

export default Login