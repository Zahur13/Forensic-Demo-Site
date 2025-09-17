// Knowledge Hub Section
const KnowledgeSection = () => {
  const resources = [
    {
      category: "Articles & Research",
      icon: "fas fa-book-open",
      items: [
        "Advanced DNA Analysis Techniques",
        "Digital Forensics in Cybercrime Investigation",
        "Ballistics Evidence Collection Protocols",
        "Crime Scene Photography Standards",
      ],
    },
    {
      category: "Downloadable Guides",
      icon: "fas fa-download",
      items: [
        "Evidence Collection SOP Manual",
        "Chain of Custody Guidelines",
        "Laboratory Safety Procedures",
        "Court Testimony Best Practices",
      ],
    },
    {
      category: "Case Studies",
      icon: "fas fa-search",
      items: [
        "High-Profile Murder Investigation",
        "Financial Fraud Detection Case",
        "Disaster Victim Identification",
        "Terrorism Evidence Analysis",
      ],
    },
    {
      category: "Awareness Campaigns",
      icon: "fas fa-bullhorn",
      items: [
        "Cybercrime Prevention for Citizens",
        "Evidence Preservation for First Responders",
        "Forensic Science Career Guidance",
        "Public Safety Awareness Programs",
      ],
    },
  ];

  return (
    <section id="knowledge" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-brain icon-gradient mr-3"></i>
            Knowledge Hub & Forensic Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive resources for forensic professionals, students, and
            the general public
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 card-hover"
            >
              <div className="text-center mb-6">
                <i
                  className={`${resource.icon} text-4xl icon-gradient mb-4`}
                ></i>
                <h3 className="text-xl font-bold text-gray-800">
                  {resource.category}
                </h3>
              </div>
              <ul className="space-y-3">
                {resource.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-gray-700">{item}</span>
                    <i className="fas fa-external-link-alt text-blue-600"></i>
                  </li>
                ))}
              </ul>
              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <i className="fas fa-eye mr-2"></i>
                View All {resource.category}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <i className="fas fa-graduation-cap text-4xl text-blue-600 mb-4"></i>
            <h4 className="text-xl font-bold text-gray-800 mb-2">
              For Students
            </h4>
            <p className="text-gray-600 mb-4">
              Educational resources and career guidance for aspiring forensic
              professionals
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              Student Resources
            </button>
          </div>

          <div className="bg-green-50 rounded-lg p-6 text-center">
            <i className="fas fa-user-tie text-4xl text-green-600 mb-4"></i>
            <h4 className="text-xl font-bold text-gray-800 mb-2">
              For Professionals
            </h4>
            <p className="text-gray-600 mb-4">
              Advanced training materials and continuing education for forensic
              experts
            </p>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
              Professional Training
            </button>
          </div>

          <div className="bg-purple-50 rounded-lg p-6 text-center">
            <i className="fas fa-users text-4xl text-purple-600 mb-4"></i>
            <h4 className="text-xl font-bold text-gray-800 mb-2">For Public</h4>
            <p className="text-gray-600 mb-4">
              General awareness and educational content for citizens and
              communities
            </p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors">
              Public Education
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default KnowledgeSection;
