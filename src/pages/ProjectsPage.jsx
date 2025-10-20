import React, { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaPython,
  FaNodeJs,
  FaMobile,
} from "react-icons/fa";
import { SiTensorflow, SiMongodb, SiTailwindcss } from "react-icons/si";

const ProjectsPage = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "AI-Powered Analytics Dashboard",
      category: "ai-ml",
      description:
        "Advanced analytics platform using machine learning algorithms for predictive insights and real-time data visualization.",
      image: "gradient-1",
      technologies: ["Python", "TensorFlow", "React", "MongoDB"],
      icons: [<FaPython />, <SiTensorflow />, <FaReact />, <SiMongodb />],
      link: "#",
      github: "#",
    },
    {
      id: 2,
      title: "E-Commerce Mobile App",
      category: "mobile",
      description:
        "Full-featured cross-platform mobile application with payment integration, real-time inventory, and AI recommendations.",
      image: "gradient-2",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe"],
      icons: [<FaMobile />, <FaNodeJs />, <SiMongodb />],
      link: "#",
      github: "#",
    },
    {
      id: 3,
      title: "Business Automation Suite",
      category: "automation",
      description:
        "Comprehensive workflow automation system integrating multiple business processes with AI-driven decision making.",
      image: "gradient-3",
      technologies: ["Python", "Node.js", "React", "PostgreSQL"],
      icons: [<FaPython />, <FaNodeJs />, <FaReact />],
      link: "#",
      github: "#",
    },
    {
      id: 4,
      title: "Smart Chatbot Platform",
      category: "ai-ml",
      description:
        "Intelligent conversational AI system with natural language processing and context-aware responses.",
      image: "gradient-4",
      technologies: ["Python", "GPT-4", "React", "FastAPI"],
      icons: [<FaPython />, <FaReact />],
      link: "#",
      github: "#",
    },
    {
      id: 5,
      title: "Real Estate Portal",
      category: "web",
      description:
        "Modern real estate platform with advanced search, virtual tours, and integrated property management system.",
      image: "gradient-5",
      technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
      icons: [<FaReact />, <FaNodeJs />, <SiMongodb />, <SiTailwindcss />],
      link: "#",
      github: "#",
    },
    {
      id: 6,
      title: "Healthcare Management System",
      category: "web",
      description:
        "Complete healthcare solution with patient records, appointment scheduling, and telemedicine capabilities.",
      image: "gradient-6",
      technologies: ["React", "Node.js", "PostgreSQL", "WebRTC"],
      icons: [<FaReact />, <FaNodeJs />],
      link: "#",
      github: "#",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "ai-ml", name: "AI & ML" },
    { id: "web", name: "Web Development" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "automation", name: "Automation" },
  ];

  const gradients = {
    "gradient-1": "from-purple-600 to-pink-600",
    "gradient-2": "from-blue-600 to-teal-600",
    "gradient-3": "from-orange-600 to-red-600",
    "gradient-4": "from-green-600 to-blue-600",
    "gradient-5": "from-indigo-600 to-purple-600",
    "gradient-6": "from-red-600 to-pink-600",
  };

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="pt-20 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900 text-white py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Projects
            </h1>
            <p className="text-xl text-gray-300">
              Explore our portfolio of successful projects across AI/ML, Web
              Development, Mobile Apps, and Business Automation
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-40 shadow-md">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  filter === category.id
                    ? "bg-gradient-primary text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Project Image/Gradient */}
                <div
                  className={`h-48 bg-gradient-to-br ${
                    gradients[project.image]
                  } flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="text-white text-center p-6 relative z-10">
                    <div className="text-3xl font-bold mb-2">XtarzLab</div>
                    <div className="text-sm opacity-90">
                      Project #{project.id}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Tech Icons */}
                  <div className="flex items-center gap-3 text-2xl text-gray-600 mb-4">
                    {project.icons.map((icon, index) => (
                      <div
                        key={index}
                        className="hover:text-primary-600 transition-colors"
                      >
                        {icon}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-primary text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      <FaExternalLinkAlt className="text-sm" />
                      <span>View Project</span>
                    </a>
                    <a
                      href={project.github}
                      className="flex items-center justify-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700 transition-all"
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-400 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's bring your ideas to life with cutting-edge technology and
            innovative solutions
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Get Started Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
