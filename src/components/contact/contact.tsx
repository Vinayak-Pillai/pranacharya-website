import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-linear-to-br from-[#2d5f4f]/10 to-white relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#2d5f4f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4941f] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#2d5f4f]/10 px-4 py-2 rounded-full mb-4">
            <span className="text-sm text-[#2d5f4f]">Contact Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-[#1a3a2e]">
            Begin Your Wellness Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take the first step toward holistic health. Call us today to book
            your consultation.
          </p>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-linear-to-br from-[#2d5f4f] to-[#1a3a2e] p-12 rounded-3xl shadow-2xl text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4941f]/20 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4941f]/20 rounded-full -ml-32 -mb-32"></div>

            <div className="relative">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#d4941f] rounded-full mb-6 shadow-lg">
                <Phone className="w-10 h-10 text-white" />
              </div>

              <h3 className="text-3xl md:text-4xl mb-4">
                Book Your Appointment
              </h3>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Speak with our Ayurvedic experts and start your personalized
                wellness journey
              </p>

              <a
                href="tel:+1234567890"
                className="inline-flex items-center gap-3 bg-[#d4941f] hover:bg-[#c28419] text-white px-10 py-5 rounded-2xl transition-all shadow-xl hover:shadow-2xl text-2xl md:text-3xl"
              >
                <Phone className="w-8 h-8" />
                <span>+1 (234) 567-890</span>
              </a>

              <p className="text-sm text-white/70 mt-6">
                Available Monday - Saturday, 9:00 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#2d5f4f]/10 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-linear-to-br from-[#2d5f4f] to-[#1a3a2e] rounded-2xl flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h4 className="mb-2 text-[#1a3a2e]">Visit Us</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              123 Wellness Street
              <br />
              Ayurveda District
              <br />
              City, State 12345
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#2d5f4f]/10 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-linear-to-br from-[#2d5f4f] to-[#1a3a2e] rounded-2xl flex items-center justify-center mb-4">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <h4 className="mb-2 text-[#1a3a2e]">Call Us</h4>
            <p className="text-gray-600 text-sm">
              <a
                href="tel:+12345678900"
                className="hover:text-[#2d5f4f] transition-colors"
              >
                +1 (234) 567-8900
              </a>
              <br />
              <a
                href="tel:+12345678901"
                className="hover:text-[#2d5f4f] transition-colors"
              >
                +1 (234) 567-8901
              </a>
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#2d5f4f]/10 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-linear-to-br from-[#2d5f4f] to-[#1a3a2e] rounded-2xl flex items-center justify-center mb-4">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h4 className="mb-2 text-[#1a3a2e]">Email Us</h4>
            <p className="text-gray-600 text-sm">
              <a
                href="mailto:info@pranacharya.com"
                className="hover:text-[#2d5f4f] transition-colors break-all"
              >
                info@pranacharya.com
              </a>
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#2d5f4f]/10 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-linear-to-br from-[#2d5f4f] to-[#1a3a2e] rounded-2xl flex items-center justify-center mb-4">
              <Clock className="w-7 h-7 text-white" />
            </div>
            <h4 className="mb-2 text-[#1a3a2e]">Working Hours</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Mon - Fri: 9 AM - 7 PM
              <br />
              Saturday: 9 AM - 5 PM
              <br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
