import receptionImage from "/hero.jpeg";

const benefits = [
  {
    title: "Mental Clarity & Peace",
    description: "Reduce stress, anxiety and achieve mental balance",
  },
  {
    title: "Enhanced Digestion",
    description: "Improve metabolism and gut health naturally",
  },
  {
    title: "Stronger Immunity",
    description: "Boost your body's natural defense system",
  },
  {
    title: "Quality Sleep",
    description: "Experience deeper, more restful sleep",
  },
  {
    title: "Pain Relief",
    description: "Natural solutions for chronic pain and inflammation",
  },
  {
    title: "Hormonal Balance",
    description: "Regulate hormones and emotional well-being",
  },
  {
    title: "Body Detoxification",
    description: "Eliminate toxins and rejuvenate your system",
  },
  {
    title: "Long-term Wellness",
    description: "Sustainable health through lifestyle changes",
  },
];

export function Benefits() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#2d5f4f] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4941f] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-[#a8d5e2]/20 rounded-full blur-3xl"></div>
            <img
              src={receptionImage}
              alt="Ayurvedic Centre Reception"
              className="relative w-full h-[550px] object-cover rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-block bg-[#2d5f4f]/10 px-4 py-2 rounded-full mb-4">
              <span className="text-sm text-[#1a3a2e]">Health Benefits</span>
            </div>

            <h2 className="text-4xl md:text-5xl mb-6 text-[#1a3a2e] leading-tight">
              Transform Your Life
              <br />
              Through Ayurveda
            </h2>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Ayurveda offers a comprehensive approach to wellness, treating not
              just physical symptoms but nurturing mental, emotional, and
              spiritual health for complete transformation.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gradient-to-br from-[#2d5f4f]/5 to-transparent rounded-xl hover:from-[#2d5f4f]/10 transition-colors"
                >
                  <div className="flex-shrink-0 mt-1">
                    <svg
                      className="w-6 h-6 text-[#d4941f]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[#1a3a2e] mb-1">{benefit.title}</h4>
                    <p className="text-sm text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
