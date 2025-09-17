// Careers Section
const CareersSection = () => {
  const opportunities = [
    {
      icon: "fas fa-user-graduate",
      title: "Internship Programs",
      description:
        "Hands-on experience for students and fresh graduates in forensic science.",
      duration: "3-6 months",
      requirements: "Forensic Science, Chemistry, Biology background",
    },
    {
      icon: "fas fa-hands-helping",
      title: "Volunteer Opportunities",
      description:
        "Contribute to forensic education and community awareness programs.",
      duration: "Flexible",
      requirements: "Passion for forensic science and community service",
    },
    {
      icon: "fas fa-user-tie",
      title: "Expert Mentorships",
      description:
        "Learn from leading forensic professionals and contribute to training programs.",
      duration: "6-12 months",
      requirements: "Advanced degree in forensic science or related field",
    },
    {
      icon: "fas fa-briefcase",
      title: "Future Job Postings",
      description:
        "Full-time positions in forensic response, research, and administration.",
      duration: "Permanent",
      requirements: "Relevant experience and qualifications",
    },
  ];

  return (
    <section id="careers" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-users icon-gradient mr-3"></i>
            Join Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of India's forensic revolution and help build a safer, more
            just society
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {opportunities.map((opportunity, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 card-hover">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <i
                    className={`${opportunity.icon} text-3xl icon-gradient`}
                  ></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {opportunity.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {opportunity.description}
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">
                        Duration:
                      </span>
                      <p className="text-gray-600">{opportunity.duration}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">
                        Requirements:
                      </span>
                      <p className="text-gray-600">
                        {opportunity.requirements}
                      </p>
                    </div>
                  </div>
                  <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-lg mb-6">
            Join the National Forensic Foundation and contribute to India's
            forensic capabilities
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Submit Your Application
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Download Career Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default CareersSection;
