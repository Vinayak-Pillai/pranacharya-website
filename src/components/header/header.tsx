import { Phone, Menu } from "lucide-react";
import logo from "/pranacharya_logo.png";

export function Header() {
  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-50 border-b-2 border-[#2d5f4f]">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Pranacharya Ayurvedic Centre"
              className="h-16 w-auto"
            />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-[#1a3a2e] hover:text-[#2d5f4f] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-[#1a3a2e] hover:text-[#2d5f4f] transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="text-[#1a3a2e] hover:text-[#2d5f4f] transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-[#1a3a2e] hover:text-[#2d5f4f] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-2 bg-[#d4941f] text-white px-4 py-2 rounded">
            <Phone className="w-4 h-4" />
            <span>+1 (234) 567-890</span>
          </div>

          <button className="md:hidden text-[#1a3a2e]">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
