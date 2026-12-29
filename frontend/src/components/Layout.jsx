
import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { useApi } from "../api.js";

const menus = [
  { name: "Beranda", path: "/" },
  { name: "Profil", path: "/profil" },
  { name: "Layanan", path: "/layanan" },
  { name: "Berita", path: "/berita" },
  { name: "Agenda", path: "/agenda" },
  { name: "Kontak", path: "/kontak" },
];

export default function Layout() {
  const [buka, setBuka] = useState(false);
  const { data: tautan } = useApi("/api/tautan/");

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

          <NavLink to="/" className="flex items-center gap-3">
            <img
              src="/muhammadiyah.svg"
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
          </NavLink>

          <button
            onClick={() => setBuka(!buka)}
            aria-expanded={buka}
            aria-label="Buka menu navigasi"
            className="md:hidden px-3 py-2 rounded bg-blue-900 text-white"
          >
            ☰ Menu
          </button>

          <div
            className={`${
              buka ? "flex" : "hidden"
            } md:flex flex-col md:flex-row w-full md:w-auto gap-4 md:gap-5`}
          >
            {menus.map((menu) => (
              <NavLink
                key={menu.path}
                to={menu.path}
                end={menu.path === "/"}
                onClick={() => setBuka(false)}
                className={({ isActive }) =>
                  `font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-blue-700"
                      : "text-gray-700 hover:text-blue-700"
                  }`
                }
              >
                {menu.name}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-grow w-full">
        <Outlet />
      </main>

      <footer className="bg-blue-950 text-white mt-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col items-center text-center gap-3">

            <img
              src="/muhammadiyah.svg"
              alt="Logo Muhammadiyah"
              className="w-12 h-12 object-contain"
            />

            <h2 className="text-lg font-bold">
              MI Muhammadiyah 01 Todanan
            </h2>

            <p className="text-sm text-blue-200">
              Jl. Raya Pule - Todanan, Blora
            </p>

            <p className="text-sm text-blue-200">
              Email: mimtdn@yahoo.com
            </p>

            <p className="text-sm text-blue-200">
              Madrasah yang religius, cerdas, terampil,
              inovatif, dan berwawasan lingkungan.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {tautan?.map((t) => (
                <a
                  key={t.id}
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-blue-200 hover:text-white"
                >
                  {t.nama}
                </a>
              ))}
            </div>

            <div className="border-t border-blue-800 w-full mt-4 pt-4">
              <p className="text-xs text-blue-300">
                © {new Date().getFullYear()} MI Muhammadiyah 01 Todanan.
                All Rights Reserved.
              </p>

              <p className="text-xs text-blue-300 mt-2">
                Website ini dibuat untuk tugas kuliah Pemrograman Web
                berbasis Framework, bukan website resmi MI Muhammadiyah
                01 Todanan.
              </p>

              <p className="text-xs text-blue-300 mt-2">
                Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh
                Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.
              </p>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}
