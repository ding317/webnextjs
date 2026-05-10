export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-800 to-blue-900">
      <main className="pt-20 flex flex-1 w-full min-h-screen flex-col items-center justify-center px-8">
        <div className="text-center text-white max-w-4xl">
          <h1 className="text-6xl font-bold mb-6 leading-tight" style={{ textShadow: "4px 4px 8px rgba(133, 109, 32, 0.5)" }}>
            Selamat Datang di Unity
          </h1>
          <p className="text-xl mb-8 opacity-90" style={{ textShadow: "4px 4px 8px rgba(9, 90, 145, 0.3)" }}>
            Platform terdepan untuk pengembang Software dan aplikasi interaktif yang inovatif. Bergabunglah dengan jutaan pengembang di seluruh dunia yang menggunakan Unity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
              Mulai Sekarang
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-all">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
