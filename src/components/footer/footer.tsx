import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";
import logo from "/pranacharya_logo.png";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1a3a2e] to-[#0f2318] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src={logo}
                alt="Pranacharya Ayurvedic Centre"
                className="h-24 w-auto bg-white rounded-lg p-2"
              />
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Your trusted partner in authentic Ayurvedic wellness and natural
              healing. Experience the ancient science of life.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#d4941f] hover:text-white transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#d4941f] hover:text-white transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#d4941f] hover:text-white transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#d4941f] hover:text-white transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-[#d4941f]">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-[#d4941f] transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#d4941f] rounded-full"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-[#d4941f] transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#d4941f] rounded-full"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-[#d4941f] transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#d4941f] rounded-full"></span>
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-[#d4941f] transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#d4941f] rounded-full"></span>
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-[#d4941f] transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-[#d4941f] rounded-full"></span>
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 text-[#d4941f]">Our Treatments</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2d5f4f] rounded-full"></span>
                Panchakarma Therapy
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2d5f4f] rounded-full"></span>
                Abhyanga Massage
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2d5f4f] rounded-full"></span>
                Shirodhara Treatment
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2d5f4f] rounded-full"></span>
                Herbal Medicines
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2d5f4f] rounded-full"></span>
                Lifestyle Consultation
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-6 text-[#d4941f]">Stay Updated</h4>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              Subscribe to receive wellness tips and updates on Ayurvedic
              practices.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4941f]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#d4941f] hover:bg-[#c28419] text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Pranacharya Ayurvedic Centre. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-400 hover:text-[#d4941f] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#d4941f] transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#d4941f] transition-colors"
              >
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
