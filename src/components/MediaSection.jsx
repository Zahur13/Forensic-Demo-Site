// Media Gallery Section
const MediaSection = () => {
  const mediaCategories = [
    {
      title: "Field Operations",
      icon: "fas fa-camera",
      description:
        "Documentation of NFF response teams in action at crime scenes and training locations",
    },
    {
      title: "Training Sessions",
      icon: "fas fa-chalkboard-teacher",
      description:
        "Educational workshops, seminars, and hands-on training programs",
    },
    {
      title: "Laboratory Work",
      icon: "fas fa-microscope",
      description:
        "Advanced forensic analysis and research activities in our state-of-the-art facilities",
    },
    {
      title: "Public Events",
      icon: "fas fa-microphone",
      description: "Conferences, presentations, and public awareness campaigns",
    },
    {
      title: "Partnerships",
      icon: "fas fa-handshake",
      description:
        "Collaboration ceremonies and partnership announcements with various organizations",
    },
    {
      title: "Awards & Recognition",
      icon: "fas fa-trophy",
      description:
        "Achievements, certifications, and recognition received by NFF and team members",
    },
  ];

  return (
    <section id="media" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-photo-video icon-gradient mr-3"></i>
            Media & Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Visual documentation of NFF activities, training programs, and
            achievements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-lg card-hover"
            >
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <i className={`${category.icon} text-6xl text-white`}></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fas fa-images mr-2"></i>
                  View Gallery
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                <i className="fas fa-video mr-3"></i>
                Video Documentation
              </h3>
              <p className="text-lg mb-6">
                Watch our comprehensive video library featuring training
                sessions, expert interviews, and behind-the-scenes footage of
                NFF operations.
              </p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <i className="fas fa-play mr-2"></i>
                Watch Videos
              </button>
            </div>
            <div className="text-center">
              <i className="fas fa-film text-8xl text-white opacity-50"></i>
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <i className="fas fa-download text-3xl text-blue-600 mb-3"></i>
            <h4 className="font-bold text-gray-800 mb-2">Download Materials</h4>
            <p className="text-gray-600 text-sm">
              High-resolution images, posters, and promotional materials
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <i className="fas fa-share-alt text-3xl text-green-600 mb-3"></i>
            <h4 className="font-bold text-gray-800 mb-2">Share Content</h4>
            <p className="text-gray-600 text-sm">
              Social media ready content for awareness campaigns
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <i className="fas fa-copyright text-3xl text-purple-600 mb-3"></i>
            <h4 className="font-bold text-gray-800 mb-2">Usage Rights</h4>
            <p className="text-gray-600 text-sm">
              Guidelines for educational and non-commercial use
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default MediaSection;
