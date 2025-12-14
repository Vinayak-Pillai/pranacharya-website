import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "/hero.jpeg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-175 flex items-center bg-linear-to-br from-[#2d5f4f]/20 to-[#d4941f]/10"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Pranacharya Ayurvedic Centre Interior"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#2d5f4f]/80 to-[#1a3a2e]/70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-[#d4941f]/30">
            <Sparkles className="w-4 h-4 text-[#d4941f]" />
            <span className="text-sm text-[#1a3a2e]">
              Authentic Ayurvedic Healing Center
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl mb-6 text-white leading-tight">
            Experience True
            <br />
            Ayurvedic Wellness
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
            Discover the ancient science of life through personalized
            treatments, traditional therapies, and natural healing in our serene
            center.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-[#d4941f] hover:bg-[#c28419] text-white px-8 py-4 rounded-lg inline-flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
            >
              Book Your Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="bg-white/90 backdrop-blur-sm hover:bg-white text-[#1a3a2e] px-8 py-4 rounded-lg border-2 border-[#2d5f4f] transition-all"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-16 md:h-24">
          <path
            fill="#ffffff"
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
