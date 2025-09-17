import React from "react";

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <i className="fas fa-info-circle icon-gradient mr-3"></i>
            About National Forensic Foundation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pioneering forensic excellence and rapid response capabilities
            across India
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              <i className="fas fa-quote-left text-blue-600 mr-3"></i>
              Founder's Message
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              "In today's rapidly evolving crime landscape, India needs a robust
              forensic infrastructure that can respond swiftly and accurately.
              The National Forensic Foundation was born from the vision to
              bridge this critical gap."
            </p>
            <p className="text-gray-700 leading-relaxed">
              "We are committed to building a network of highly trained forensic
              professionals, equipped with state-of-the-art technology, ready to
              serve justice and ensure public safety."
            </p>
            <div className="mt-6 text-right">
              <p className="font-semibold text-gray-800">
                - Founder, National Forensic Foundation
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-blue-800 mb-3">
                <i className="fas fa-eye mr-2"></i>Vision
              </h4>
              <p className="text-blue-700">
                To establish India as a global leader in forensic science and
                rapid response capabilities, ensuring justice through scientific
                excellence and technological innovation.
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-green-800 mb-3">
                <i className="fas fa-bullseye mr-2"></i>Mission
              </h4>
              <p className="text-green-700">
                Building India's most comprehensive forensic response system
                through training, technology advancement, and strategic
                partnerships with law enforcement agencies.
              </p>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <h4 className="text-xl font-bold text-purple-800 mb-3">
                <i className="fas fa-target mr-2"></i>Objectives
              </h4>
              <ul className="text-purple-700 space-y-2">
                <li>• Rapid forensic response deployment</li>
                <li>• Advanced training and certification</li>
                <li>• Technology innovation and research</li>
                <li>• Policy advocacy and reform</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-sitemap mr-3"></i>Organizational Structure
            </h3>
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <i className="fas fa-crown text-yellow-600 text-2xl mr-4"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Board of Directors
                  </h4>
                  <p className="text-gray-600">
                    Strategic oversight and governance
                  </p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <i className="fas fa-user-tie text-blue-600 text-2xl mr-4"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Executive Leadership
                  </h4>
                  <p className="text-gray-600">
                    Operational management and execution
                  </p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <i className="fas fa-users text-green-600 text-2xl mr-4"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Response Teams
                  </h4>
                  <p className="text-gray-600">
                    Field operations and emergency response
                  </p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                <i className="fas fa-flask text-purple-600 text-2xl mr-4"></i>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Research Division
                  </h4>
                  <p className="text-gray-600">
                    Innovation and technology development
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              <i className="fas fa-timeline mr-3"></i>Our Journey
            </h3>
            <div className="space-y-6">
              <div className="flex">
                <div className="flex-shrink-0 w-4 h-4 bg-blue-600 rounded-full mt-2 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Foundation Established
                  </h4>
                  <p className="text-gray-600">
                    Initial vision and mission development
                  </p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-4 h-4 bg-green-600 rounded-full mt-2 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    First Response Teams
                  </h4>
                  <p className="text-gray-600">
                    Deployment of initial forensic units
                  </p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-4 h-4 bg-purple-600 rounded-full mt-2 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Training Programs
                  </h4>
                  <p className="text-gray-600">
                    Launch of comprehensive education initiatives
                  </p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-4 h-4 bg-orange-600 rounded-full mt-2 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Government Registration
                  </h4>
                  <p className="text-gray-600">
                    Official recognition under MHA
                  </p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-4 h-4 bg-red-600 rounded-full mt-2 mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    National Expansion
                  </h4>
                  <p className="text-gray-600">
                    Pan-India forensic network development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboutSection;
