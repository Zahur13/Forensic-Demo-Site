// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: "fas fa-bolt",
      title: "Rapid Forensic Response Units",
      description:
        "Emergency deployment teams equipped with advanced forensic tools for immediate crime scene analysis and evidence collection.",
      features: [
        "24/7 Emergency Response",
        "Advanced Equipment",
        "Expert Personnel",
        "Multi-location Coverage",
      ],
    },
    {
      icon: "fas fa-chalkboard-teacher",
      title: "Training & Workshops",
      description:
        "Comprehensive education programs for law enforcement, legal professionals, and forensic specialists.",
      features: [
        "Certification Programs",
        "Hands-on Training",
        "Expert Instructors",
        "International Standards",
      ],
    },
    {
      icon: "fas fa-bullhorn",
      title: "Awareness & Education",
      description:
        "Public awareness campaigns and educational initiatives to promote forensic science understanding.",
      features: [
        "Public Seminars",
        "School Programs",
        "Media Campaigns",
        "Community Outreach",
      ],
    },
    {
      icon: "fas fa-ambulance",
      title: "Disaster & Crime Scene Assistance",
      description:
        "Specialized support for major incidents, natural disasters, and complex crime scene investigations.",
      features: [
        "Mass Casualty Response",
        "Disaster Victim ID",
        "Evidence Preservation",
        "Technical Support",
      ],
    },
    {
      icon: "fas fa-search",
      title: "Research & Policy Advocacy",
      description:
        "Advancing forensic science through research and advocating for improved policies and procedures.",
      features: [
        "Scientific Research",
        "Policy Development",
        "Best Practices",
        "Technology Innovation",
      ],
    },
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-cogs icon-gradient mr-3"></i>
            Our Services & Functions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive forensic solutions designed to serve India's law
            enforcement and justice system
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 card-hover"
            >
              <div className="text-center mb-6">
                <i
                  className={`${service.icon} text-4xl icon-gradient mb-4`}
                ></i>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Key Features:
                </h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <i className="fas fa-check-circle text-green-500 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
            <i className="fas fa-info-circle mr-2"></i>
            Learn More About Our Services
          </button>
        </div>
      </div>
    </section>
  );
};
export default ServicesSection;
