import Header from '../components/Header'
import CourseCard from '../components/CourseCard'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

const tabs = ['Semua Kelas', 'Pemasaran', 'Desain', 'Pengembangan Diri', 'Bisnis']

const courses = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => ({
  id,
  image: `/card${id}.jpg`,
  title: 'Big 4 Auditor Financial Analyst',
  description: 'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...',
  instructor: 'Jenna Ortega',
  job: 'Senior Accountant di Gojek',
  price: 'Rp 300K',
}))

function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Header menu />

      <main className="max-w-[1200px] mx-auto px-5 py-8 md:py-16">
        <section
          className="rounded-xl bg-gray-900 bg-cover bg-center text-white text-center px-5 py-10 md:px-36 md:py-20"
          style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url('/hero.jpg')" }}
        >
          <h1 className="font-heading font-bold text-2xl md:text-5xl leading-tight mb-5">
            Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
          </h1>
          <p className="mb-6">
            Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
          </p>
          <button className="bg-primary rounded-lg px-6 py-3 font-bold">
            Temukan Video Course untuk Dipelajari!
          </button>
        </section>

        <h2 className="font-heading font-semibold text-2xl md:text-3xl mt-10">Koleksi Video Pembelajaran Unggulan</h2>
        <p className="text-gray-500 mt-2 mb-6">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>

        <div className="flex gap-8 overflow-x-auto whitespace-nowrap mb-6">
          {tabs.map((tab, index) => (
            <button key={tab} className={index === 0 ? 'text-orange-600 border-b-4 border-orange-600 pb-2' : 'text-gray-500 pb-2'}>
              {tab}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>

        <Newsletter />
      </main>

      <Footer />
    </div>
  )
}

export default Home