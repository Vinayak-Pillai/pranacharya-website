import {
  Droplet,
  Sparkles,
  Wind,
  FlaskConical,
  Brain,
  HeartPulse,
} from "lucide-react";

const services = [
  {
    icon: Droplet,
    title: "Panchakarma",
    subtitle: "Deep Detoxification",
    description:
      "Complete purification therapy that eliminates toxins and rejuvenates your body through five traditional cleansing procedures.",
    duration: "14-21 days",
  },
  {
    icon: Sparkles,
    title: "Abhyanga",
    subtitle: "Therapeutic Massage",
    description:
      "Traditional full-body oil massage using warm herbal oils to improve circulation, nourish skin, and promote deep relaxation.",
    duration: "60-90 mins",
  },
  {
    icon: Wind,
    title: "Shirodhara",
    subtitle: "Stress Relief Therapy",
    description:
      "Meditative treatment where warm herbal oil flows gently over your forehead, calming the nervous system and reducing anxiety.",
    duration: "45-60 mins",
  },
  {
    icon: FlaskConical,
    title: "Herbal Medicines",
    subtitle: "Custom Formulations",
    description:
      "Personalized herbal preparations made from authentic ingredients according to classical Ayurvedic texts and your dosha.",
    duration: "Ongoing",
  },
  {
    icon: Brain,
    title: "Consultation",
    subtitle: "Dosha Assessment",
    description:
      "Comprehensive health evaluation including pulse diagnosis, tongue examination, and personalized treatment planning.",
    duration: "60 mins",
  },
  {
    icon: HeartPulse,
    title: "Lifestyle Guidance",
    subtitle: "Wellness Counseling",
    description:
      "Expert advice on diet, daily routines, yoga, meditation, and lifestyle practices aligned with your constitution.",
    duration: "45 mins",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-[#2d5f4f]/5 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#2d5f4f]/10 px-4 py-2 rounded-full mb-4">
            <span className="text-sm text-[#1a3a2e]">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-[#1a3a2e]">
            Traditional Ayurvedic Treatments
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Authentic therapies designed to harmonize body, mind, and spirit
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#2d5f4f]/30 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#2d5f4f]/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2d5f4f] to-[#1a3a2e] rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="mb-1 text-[#1a3a2e]">{service.title}</h3>
                  <p className="text-sm text-[#d4941f] mb-3 italic">
                    {service.subtitle}
                  </p>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-[#2d5f4f]">
                      {service.duration}
                    </span>
                    <button className="text-[#1a3a2e] hover:text-[#2d5f4f] transition-colors">
                      Learn more →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
