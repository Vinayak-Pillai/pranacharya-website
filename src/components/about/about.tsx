import { Heart, Leaf, Users, Award } from "lucide-react";
import treatmentRoom from "/treatment.jpeg";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#a8d5e2]/30 rounded-full blur-3xl"></div>
            <img
              src={treatmentRoom}
              alt="Treatment Room"
              className="relative w-full h-125 object-cover rounded-2xl shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#2d5f4f] text-white p-6 rounded-xl shadow-xl">
              <p className="text-4xl text-center mb-1">5+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>

          <div>
            <div className="inline-block bg-[#2d5f4f]/10 px-4 py-2 rounded-full mb-4">
              <span className="text-sm text-[#1a3a2e]">About Our Centre</span>
            </div>

            <h2 className="text-4xl md:text-5xl mb-6 text-[#1a3a2e] leading-tight">
              Your Sanctuary for
              <br />
              Holistic Wellness
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              At Pranacharya Ayurvedic Centre, we honor the 5,000-year-old
              tradition of Ayurveda, offering authentic treatments in a serene,
              modern setting. Our experienced practitioners blend ancient wisdom
              with contemporary understanding to restore your natural balance.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Every treatment is personalized to your unique constitution
              (Prakriti), addressing root causes rather than just symptoms,
              guiding you toward lasting wellness and vitality.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-14 h-14 bg-[#2d5f4f]/10 rounded-xl flex items-center justify-center">
                  <Heart className="w-7 h-7 text-[#2d5f4f]" />
                </div>
                <div>
                  <h3 className="mb-2 text-[#1a3a2e]">Personalized Care</h3>
                  <p className="text-gray-600 text-sm">
                    Treatments tailored to your unique needs
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-14 h-14 bg-[#2d5f4f]/10 rounded-xl flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-[#2d5f4f]" />
                </div>
                <div>
                  <h3 className="mb-2 text-[#1a3a2e]">100% Natural</h3>
                  <p className="text-gray-600 text-sm">
                    Pure herbs and traditional therapies
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-14 h-14 bg-[#2d5f4f]/10 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-[#2d5f4f]" />
                </div>
                <div>
                  <h3 className="mb-2 text-[#1a3a2e]">Expert Practitioners</h3>
                  <p className="text-gray-600 text-sm">
                    Certified Ayurvedic doctors
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-14 h-14 bg-[#2d5f4f]/10 rounded-xl flex items-center justify-center">
                  <Award className="w-7 h-7 text-[#2d5f4f]" />
                </div>
                <div>
                  <h3 className="mb-2 text-[#1a3a2e]">Proven Results</h3>
                  <p className="text-gray-600 text-sm">
                    Thousands of satisfied clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
