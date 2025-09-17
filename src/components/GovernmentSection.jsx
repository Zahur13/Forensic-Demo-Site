// Government Section
const GovernmentSection = () => {
  return (
    <section id="government" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-landmark icon-gradient mr-3"></i>
            Government & Legal Vision
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to working within India's legal framework and
            supporting government initiatives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-certificate text-blue-600 mr-3"></i>
              Registration Under MHA
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <i className="fas fa-check-circle text-green-500 mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Legal Compliance
                  </h4>
                  <p className="text-gray-600">
                    Full adherence to Ministry of Home Affairs guidelines and
                    regulations
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-check-circle text-green-500 mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Official Recognition
                  </h4>
                  <p className="text-gray-600">
                    Formal acknowledgment as a legitimate forensic organization
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-check-circle text-green-500 mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Government Collaboration
                  </h4>
                  <p className="text-gray-600">
                    Direct partnership opportunities with law enforcement
                    agencies
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-check-circle text-green-500 mt-1"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    National Security
                  </h4>
                  <p className="text-gray-600">
                    Contributing to India's overall security and justice
                    framework
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                <i className="fas fa-balance-scale text-blue-600 mr-2"></i>
                Legal Framework Support
              </h4>
              <p className="text-gray-700">
                We operate within India's legal system, supporting courts,
                police, and other law enforcement agencies with scientifically
                sound forensic evidence and expert testimony.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                <i className="fas fa-handshake text-green-600 mr-2"></i>
                Government Partnerships
              </h4>
              <p className="text-gray-700">
                Active collaboration with state and central government agencies
                to enhance India's forensic capabilities and support the
                criminal justice system.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                <i className="fas fa-shield-alt text-purple-600 mr-2"></i>
                National Security Contribution
              </h4>
              <p className="text-gray-700">
                Supporting national security initiatives through advanced
                forensic capabilities, disaster response, and counter-terrorism
                efforts.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                <i className="fas fa-file-alt text-orange-600 mr-2"></i>
                Policy Advocacy
              </h4>
              <p className="text-gray-700">
                Working with policymakers to improve forensic standards,
                procedures, and legislation to strengthen India's justice
                system.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-blue-600 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Committed to Serving India
          </h3>
          <p className="text-lg mb-6">
            The National Forensic Foundation is dedicated to supporting India's
            law enforcement and justice system through scientific excellence and
            innovation.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Learn About Our Government Relations
          </button>
        </div>
      </div>
    </section>
  );
};
export default GovernmentSection;
