import React from "react";

export default function Layout({ children }) {
  const menus = [
    { name: "Beranda", path: "/" },
    { name: "Profil", path: "/profil" },
    { name: "Layanan", path: "/layanan" },
    { name: "Berita", path: "/berita" },
    { name: "Agenda", path: "/agenda" },
    { name: "Kontak", path: "/kontak" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      {/* NAVBAR */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

          {/* LOGO DAN NAMA SEKOLAH */}
          <a href="/" className="flex items-center gap-3">
            <img
              src="/Muhammadiyah.svg"
              alt="Logo Muhammadiyah"
              className="w-14 h-14 object-contain"
            />

            <div>
              <h1 className="text-xl font-bold text-blue-900">
                MI Muhammadiyah 01 Todanan
              </h1>

              <p className="text-sm text-blue-600">
                Islami, Cerdas, Berprestasi
              </p>
            </div>
          </a>

          {/* MENU NAVIGASI */}
          <div className="flex flex-wrap items-center gap-5">
            {menus.map((menu) => (
              <a
                key={menu.path}
                href={menu.path}
                className="font-semibold text-gray-700 hover:text-blue-700 transition duration-300"
              >
                {menu.name}
              </a>
            ))}
          </div>

        </nav>
      </header>

      {/* KONTEN HALAMAN */}
      <main className="flex-grow">
        {children}
      </main>

<<<<<<< Updated upstream
      {/* FOOTER */}
      <footer className="bg-blue-950 text-white py-8 mt-10">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="flex justify-center items-center gap-3 mb-3">
            <img
              src="/Muhammadiyah.svg"
              alt="Logo Muhammadiyah"
              className="w-10 h-10 object-contain"
            />

            <h2 className="font-bold text-lg">
              MI Muhammadiyah 01 Todanan
            </h2>
          </div>

          <p className="text-blue-200 text-sm">
            Islami, Cerdas, Berprestasi
          </p>

          <p className="text-blue-300 text-xs mt-4">
            © {new Date().getFullYear()} MI Muhammadiyah 01 Todanan.
            All Rights Reserved.
          </p>

        </div>
=======
      <footer>
        <h2 style={{ color: 'white' }}>MI Muhammadiyah 01 Todanan</h2>
        <p>Jl. Raya Pule - Todanan, Blora</p>
        <p>Email: mimtdn@yahoo.com</p>
        <p>Madrasah yang religius, cerdas, terampil, inovatif, dan berwawasan lingkungan.</p>
        <p>
          {tautan?.map((t) => (
            <a key={t.id} href={t.url} target="_blank" rel="noreferrer">{t.nama}{' '}</a>
          ))}
        </p>
        <hr style={{ borderColor: '#49698D' }} />
        <p>
          Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework,
          bukan website resmi MI Muhammadiyah 01 Todanan.
        </p>
        <p>
          Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis,
          via Wikimedia Commons, lisensi CC BY-SA 4.0
        </p>
>>>>>>> Stashed changes
      </footer>

    </div>
  );
}
