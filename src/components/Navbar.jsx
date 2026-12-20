import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { href: "#proyek", label: "Proyek" },
  { href: "#tentang", label: "Tentang" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#sertifikat", label: "Sertifikat" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#kontak", label: "Kontak" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-surface"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 md:px-8"
      >
        <a href="#beranda" onClick={close} className="py-4 font-bold whitespace-nowrap max-[360px]:text-sm md:text-sm lg:text-base">
          Moch Diki Widianto
        </a>
        <div className="flex items-center gap-2 max-[360px]:gap-0 md:order-last">
          <ThemeSwitcher />
          <button
            type="button"
            className="-mr-3 flex size-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes className="size-5" /> : <FaBars className="size-5" />}
          </button>
        </div>
        <ul
          id="menu"
          className={`${open ? "block" : "hidden"} w-full pb-3 md:ml-auto md:mr-4 md:flex md:w-auto md:gap-3.5 md:pb-0 lg:mr-8 lg:gap-6`}
        >
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={close}
                className="block py-3 text-muted transition-colors hover:text-brand md:text-sm"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
