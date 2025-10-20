import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaClock, FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { getAllCareers } from "../api/careers";

const Careers = () => {
  const [careers, setCareers] = useState([]);
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    try {
      const careersData = getAllCareers();
      setCareers(careersData);
      setFilteredCareers(careersData);
    } catch (error) {
      console.error("Error loading careers:", error);
    }
  };

  useEffect(() => {
    let filtered = careers;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((career) => career.category === selectedCategory);
    }

    if (selectedLocation !== "all") {
      filtered = filtered.filter((career) => career.location === selectedLocation);
    }

    setFilteredCareers(filtered);
  }, [selectedCategory, selectedLocation, careers]);

  const categories = ["all", "engineering", "design", "marketing", "sales", "operations"];
  const locations = ["all", "remote", "new-york", "san-francisco", "london", "dubai"];

  const getCategoryIcon = (category) => {
    switch (category) {
      case "engineering":
        return <FaBriefcase className="text-blue-600" />;
      case "design":
        return <FaGraduationCap className="text-purple-600" />;
      case "marketing":
        return <FaBriefcase className="text-green-600" />;
      case "sales":
        return <FaBriefcase className="text-orange-600" />;
      case "operations":
        return <FaBriefcase className="text-red-600" />;
      default:
        return <FaBriefcase className="text-gray-600" />;
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Join Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of a team that's shaping the future of technology. We're looking for
            passionate individuals who want to make a difference.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-gray-700">Category:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-gray-700">Location:</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === "all" ? "All Locations" : location.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600">
              Showing {filteredCareers.length} of {careers.length} positions
            </p>
          </div>
        </div>

        {/* Career Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCareers.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 mb-4">
                <FaBriefcase className="text-6xl mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No positions found</h3>
              <p className="text-gray-500">
                We don't have any open positions matching your criteria at the moment.
              </p>
            </div>
          ) : (
            filteredCareers.map((career) => (
              <div
                key={career.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-primary-200"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getCategoryIcon(career.category)}
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{career.title}</h3>
                      <p className="text-sm text-gray-600">{career.department}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    career.status === "open" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {career.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaMapMarkerAlt className="text-sm" />
                    <span className="text-sm">{career.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaClock className="text-sm" />
                    <span className="text-sm">{career.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaBriefcase className="text-sm" />
                    <span className="text-sm">{career.experience}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {career.description}
                </p>

                {/* Skills */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {career.skills.slice(0, 3).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {career.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        +{career.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Apply Button */}
                <button className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                  Apply Now
                </button>
              </div>
            ))
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Don't see a role that fits?</h3>
            <p className="text-lg mb-6 opacity-90">
              We're always looking for talented individuals. Send us your resume and we'll
              keep you in mind for future opportunities.
            </p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
              Send Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
