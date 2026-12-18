import { useEffect, useState } from "react";
import { HiOutlineDownload } from "react-icons/hi";
import { HiBars3, HiXMark } from "react-icons/hi2";

// Put your ATS CV PDF in the "public" folder with this exact name.
const CV_URL = "/Rohit-Nigam-Web-Developer-CV.pdf";
const CV_FILE_NAME = "Rohit-Nigam-Web-Developer-CV.pdf";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "journey" },
  { label: "Projects", id: "work" },
  { label: "Contact", id: "contact" },
];

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b-2 border-cyan-400 ${
        sticky
          ? "backdrop-blur-xl bg-slate-950/80 shadow-xl py-4"
          : "bg-slate-900 py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          aria-label="Rohit Nigam, back to top"
          className="text-3xl font-black tracking-wide text-white"
        >
          Rohit Nigam<span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Menu */}
        <nav
          className="hidden lg:flex items-center gap-10"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative text-gray-300 hover:text-cyan-400 transition group font-medium"
            >
              {item.label}

              <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CV Button */}
        <a
          href={CV_URL}
          download={CV_FILE_NAME}
          className="hidden lg:flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 text-slate-900 font-semibold px-6 py-3 rounded-full hover:scale-105"
        >
          Download CV
          <HiOutlineDownload size={20} aria-hidden="true" />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenu}
          className="lg:hidden text-white"
        >
          {mobileMenu ? <HiXMark size={32} /> : <HiBars3 size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileMenu ? "max-h-[28rem]" : "max-h-0"
        }`}
      >
        <div className="bg-slate-950/95 backdrop-blur-xl px-6 py-6">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenu(false)}
                className="text-gray-300 hover:text-cyan-400 transition text-2xl text-center"
              >
                {item.label}
              </a>
            ))}

            <a
              href={CV_URL}
              download={CV_FILE_NAME}
              onClick={() => setMobileMenu(false)}
              className="mt-4 flex items-center justify-center gap-2 bg-cyan-500 text-slate-900 py-3 rounded-full font-semibold"
            >
              Download CV
              <HiOutlineDownload size={18} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
