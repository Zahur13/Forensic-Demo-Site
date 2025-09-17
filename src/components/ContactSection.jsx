// Contact Section
const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-envelope icon-gradient mr-3"></i>
            Contact Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with the National Forensic Foundation for inquiries,
            partnerships, or support
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                <i className="fas fa-map-marker-alt text-red-500 mr-3"></i>
                Office Location
              </h3>
              <p className="text-gray-700">
                National Forensic Foundation
                <br />
                Headquarters
                <br />
                New Delhi, India
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                <i className="fas fa-phone text-green-500 mr-3"></i>
                Phone Numbers
              </h3>
              <p className="text-gray-700">
                Emergency Response: +91-XXXX-XXXXX
                <br />
                General Inquiries: +91-XXXX-XXXXX
                <br />
                Training Division: +91-XXXX-XXXXX
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                <i className="fas fa-envelope text-blue-500 mr-3"></i>
                Email Addresses
              </h3>
              <p className="text-gray-700">
                General: info@nffindia.org
                <br />
                Careers: careers@nffindia.org
                <br />
                Training: training@nffindia.org
                <br />
                Media: media@nffindia.org
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                <i className="fas fa-clock text-purple-500 mr-3"></i>
                Operating Hours
              </h3>
              <p className="text-gray-700">
                Emergency Response: 24/7
                <br />
                Office Hours: Monday - Friday, 9:00 AM - 6:00 PM
                <br />
                Training Center: Monday - Saturday, 8:00 AM - 8:00 PM
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              Send us a Message
            </h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
                <option value="">Select Inquiry Type</option>
                <option value="general">General Information</option>
                <option value="training">Training Programs</option>
                <option value="career">Career Opportunities</option>
                <option value="partnership">Partnership</option>
                <option value="media">Media Inquiry</option>
                <option value="emergency">Emergency Response</option>
              </select>
              <textarea
                placeholder="Your Message"
                rows="6"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
              >
                <i className="fas fa-paper-plane mr-2"></i>
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Follow Us</h3>
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="text-3xl text-blue-600 hover:text-blue-800 transition-colors"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="#"
              className="text-3xl text-blue-400 hover:text-blue-600 transition-colors"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              className="text-3xl text-blue-700 hover:text-blue-900 transition-colors"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="#"
              className="text-3xl text-pink-600 hover:text-pink-800 transition-colors"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="#"
              className="text-3xl text-red-600 hover:text-red-800 transition-colors"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactSection;
