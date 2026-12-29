"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TombolTema from "@/components/TombolTema";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/proyek", label: "Proyek" },
  { href: "/buku-tamu", label: "Buku Tamu" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-utama text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4">
        <Link href="/" className="text-sm font-bold sm:text-base">
          Radita Oktavia Eka Putri
        </Link>

        <ul className="order-3 flex w-full flex-wrap gap-x-4 gap-y-2 text-sm md:order-none md:w-auto md:gap-6">
          {menu.map((item) => {
            // Kode 6.5: menu aktif termasuk halaman detail
            let aktif = pathname.startsWith(item.href);
            if (item.href === "/") {
              aktif = pathname === "/";
            }

            let kelas = "text-gray-200 hover:text-white";
            if (aktif) {
              kelas = "font-bold text-white underline underline-offset-8";
            }

            return (
              <li key={item.href}>
                <Link href={item.href} className={kelas}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <TombolTema />
      </nav>
    </header>
  );
}