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
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/Muhammadiyah.svg"
              alt="Logo Muhammadiyah"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-lg font-bold text-blue-900">
                MI Muhammadiyah 01 Todanan
              </h1>
              <p className="text-xs text-blue-600">
                Islami, Cerdas, Berprestasi
              </p>
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-4">
            {menus.map((menu) => (
              <a
                key={menu.path}
                href={menu.path}
                className="font-medium text-gray-600 hover:text-blue-700 transition"
              >
                {menu.name}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="bg-blue-950 text-white py-8 mt-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-bold text-lg">
            MI Muhammadiyah 01 Todanan
          </h2>
          <p className="text-blue-200 text-sm mt-1">
            Islami, Cerdas, Berprestasi
          </p>
          <p className="text-blue-300 text-xs mt-3">
            © {new Date().getFullYear()} MI Muhammadiyah 01 Todanan.
            All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
