// Home Section
const HomeSection = () => {
  return (
    <section id="home" className="gradient-bg text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Building India's Rapid Forensic Response System
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          National Forensic Foundation is pioneering advanced forensic
          capabilities across India, ensuring swift and accurate crime scene
          response for justice and security.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg p-6">
            <i className="fas fa-search text-4xl mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Rapid Response</h3>
            <p>24/7 forensic emergency response teams across India</p>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg p-6">
            <i className="fas fa-graduation-cap text-4xl mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Expert Training</h3>
            <p>Comprehensive forensic education and certification programs</p>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg p-6">
            <i className="fas fa-shield-alt text-4xl mb-4"></i>
            <h3 className="text-xl font-semibold mb-2">Advanced Technology</h3>
            <p>Cutting-edge forensic tools and methodologies</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            <i className="fas fa-users mr-2"></i>
            Join the Initiative
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            <i className="fas fa-heart mr-2"></i>
            Support NFF
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            <i className="fas fa-hand-paper mr-2"></i>
            Apply as Volunteer/Expert
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
