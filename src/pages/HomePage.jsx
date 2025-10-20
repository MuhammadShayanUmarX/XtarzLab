import React from "react";
import Hero from "../components/Hero";

const HomePage = () => {
  return (
    <div>
      <Hero />

      {/* Quick Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Leading AI-Powered Software Development Company
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              AI software development is at the core of what XtarzLab offers. We
              specialize in creating intelligent, scalable digital solutions
              tailored to meet your business needs and drive growth in today's
              fast-paced digital landscape.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                100+
              </div>
              <div className="text-gray-600 font-medium">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                50+
              </div>
              <div className="text-gray-600 font-medium">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">5+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                20+
              </div>
              <div className="text-gray-600 font-medium">Awards Won</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
