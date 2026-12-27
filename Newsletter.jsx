function Newsletter() {
  return (
    <section
      className="mt-10 md:mt-16 rounded-xl bg-gray-900 bg-cover bg-center text-white text-center px-5 py-10 md:py-16"
      style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('/newsletter.jpg')" }}
    >
      <p className="text-gray-300 tracking-widest">NEWSLETTER</p>
      <h2 className="font-heading font-semibold text-2xl md:text-3xl my-3">Mau Belajar Lebih Banyak?</h2>
      <p className="max-w-xl mx-auto mb-8">
        Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran spesial dari program-program terbaik hariesok.id
      </p>

      <div className="max-w-xl mx-auto flex flex-col md:flex-row gap-3 md:gap-0 md:bg-white md:rounded-lg md:p-2">
        <input
          type="email"
          placeholder="Masukkan Emailmu"
          className="flex-1 min-w-0 bg-white text-gray-800 rounded-lg px-4 py-3 md:py-2"
        />
        <button className="bg-amber-400 rounded-lg px-6 py-3 font-bold">Subscribe</button>
      </div>
    </section>
  )
}

export default Newsletter