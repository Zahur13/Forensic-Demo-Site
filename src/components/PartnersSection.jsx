// Partners Section
const PartnersSection = () => {
  const partnerCategories = [
    {
      category: "Academic Institutions",
      icon: "fas fa-university",
      partners: [
        "Indian Institute of Science (IISc)",
        "All India Institute of Medical Sciences (AIIMS)",
        "National Institute of Technology (NITs)",
        "State Forensic Science Laboratories",
      ],
    },
    {
      category: "Law Enforcement",
      icon: "fas fa-shield-alt",
      partners: [
        "Central Bureau of Investigation (CBI)",
        "National Investigation Agency (NIA)",
        "State Police Departments",
        "Border Security Force (BSF)",
      ],
    },
    {
      category: "Government Bodies",
      icon: "fas fa-landmark",
      partners: [
        "Ministry of Home Affairs (MHA)",
        "Department of Science & Technology",
        "National Crime Records Bureau (NCRB)",
        "Bureau of Police Research & Development",
      ],
    },
    {
      category: "NGOs & Organizations",
      icon: "fas fa-hands-helping",
      partners: [
        "Human Rights Organizations",
        "Victim Support Groups",
        "Legal Aid Societies",
        "Community Safety Initiatives",
      ],
    },
  ];

  return (
    <section id="partners" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-handshake icon-gradient mr-3"></i>
            Partners & Collaborators
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building a strong network of partnerships to enhance India's
            forensic capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {partnerCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 card-hover"
            >
              <div className="flex items-center mb-6">
                <i
                  className={`${category.icon} text-3xl icon-gradient mr-4`}
                ></i>
                <h3 className="text-xl font-bold text-gray-800">
                  {category.category}
                </h3>
              </div>
              <ul className="space-y-3">
                {category.partners.map((partner, idx) => (
                  <li
                    key={idx}
                    className="flex items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <i className="fas fa-check-circle text-green-500 mr-3"></i>
                    <span className="text-gray-700">{partner}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            <i className="fas fa-plus-circle text-blue-600 mr-3"></i>
            Become a Partner
          </h3>
          <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            Join our growing network of partners and contribute to India's
            forensic advancement. We welcome collaboration from academic
            institutions, government bodies, NGOs, and private organizations.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <i className="fas fa-lightbulb text-4xl text-yellow-500 mb-3"></i>
              <h4 className="font-bold text-gray-800 mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">
                Collaborate on cutting-edge forensic research and technology
              </p>
            </div>
            <div className="text-center">
              <i className="fas fa-network-wired text-4xl text-blue-500 mb-3"></i>
              <h4 className="font-bold text-gray-800 mb-2">Network</h4>
              <p className="text-gray-600 text-sm">
                Access our extensive network of forensic professionals
              </p>
            </div>
            <div className="text-center">
              <i className="fas fa-award text-4xl text-purple-500 mb-3"></i>
              <h4 className="font-bold text-gray-800 mb-2">Recognition</h4>
              <p className="text-gray-600 text-sm">
                Gain recognition for your contribution to forensic science
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4">
              Partnership Application Form
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Organization Name"
                className="p-3 border rounded-lg"
              />
              <input
                type="text"
                placeholder="Contact Person"
                className="p-3 border rounded-lg"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="p-3 border rounded-lg"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="p-3 border rounded-lg"
              />
            </div>
            <textarea
              placeholder="Partnership Proposal"
              rows="4"
              className="w-full p-3 border rounded-lg mt-4"
            ></textarea>
            <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
              <i className="fas fa-paper-plane mr-2"></i>
              Submit Partnership Application
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default PartnersSection;
