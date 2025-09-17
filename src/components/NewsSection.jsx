// News Section
const NewsSection = () => {
  const news = [
    {
      date: "2024-01-15",
      category: "NFF Activities",
      title: "NFF Launches Advanced DNA Analysis Training Program",
      summary:
        "New comprehensive training initiative for law enforcement agencies across India.",
      icon: "fas fa-dna",
    },
    {
      date: "2024-01-10",
      category: "Press Release",
      title: "Partnership with Leading Universities for Forensic Research",
      summary:
        "Collaborative research initiatives to advance forensic science capabilities.",
      icon: "fas fa-university",
    },
    {
      date: "2024-01-05",
      category: "Media Coverage",
      title: "NFF Featured in National Crime Investigation Summit",
      summary:
        "Recognition for innovative approaches to forensic response systems.",
      icon: "fas fa-newspaper",
    },
    {
      date: "2024-01-01",
      category: "Government Policy",
      title: "New Forensic Guidelines Released by Ministry of Home Affairs",
      summary:
        "Updated protocols for crime scene investigation and evidence handling.",
      icon: "fas fa-gavel",
    },
    {
      date: "2023-12-20",
      category: "Workshops",
      title: "Cybercrime Forensics Workshop Series Concludes Successfully",
      summary:
        "Over 500 professionals trained in digital evidence collection and analysis.",
      icon: "fas fa-laptop",
    },
    {
      date: "2023-12-15",
      category: "NFF Activities",
      title: "Mobile Forensic Laboratory Deployment in Rural Areas",
      summary:
        "Bringing advanced forensic capabilities to underserved regions.",
      icon: "fas fa-truck",
    },
  ];

  return (
    <section id="news" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-newspaper icon-gradient mr-3"></i>
            News & Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about NFF activities, forensic developments, and
            policy changes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 card-hover"
            >
              <div className="flex items-center mb-4">
                <i className={`${item.icon} text-2xl icon-gradient mr-3`}></i>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                  {item.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4">{item.summary}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{item.date}</span>
                <button className="text-blue-600 hover:text-blue-800 font-semibold">
                  Read More <i className="fas fa-arrow-right ml-1"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            <i className="fas fa-bell mr-2"></i>
            Subscribe to Updates
          </button>
        </div>
      </div>
    </section>
  );
};
export default NewsSection;
