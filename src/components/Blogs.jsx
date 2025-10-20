import React from 'react'
import { FaArrowRight, FaCalendar, FaClock } from 'react-icons/fa'

const Blogs = () => {
  const blogs = [
    {
      title: "The Future of AI Agents in Business Automation",
      excerpt: "Discover how AI agents are revolutionizing business processes and creating unprecedented efficiency gains across industries.",
      date: "May 15, 2025",
      readTime: "5 min read",
      category: "AI & ML",
      image: "gradient-1"
    },
    {
      title: "Building Scalable Web Applications with Modern Frameworks",
      excerpt: "Learn best practices for developing high-performance, scalable web applications using React, Next.js, and modern tooling.",
      date: "May 10, 2025",
      readTime: "7 min read",
      category: "Web Development",
      image: "gradient-2"
    },
    {
      title: "Data-Driven Decision Making: A Complete Guide",
      excerpt: "Explore how businesses can leverage data analytics and business intelligence to make informed strategic decisions.",
      date: "May 5, 2025",
      readTime: "6 min read",
      category: "Data Analytics",
      image: "gradient-3"
    }
  ]

  const gradients = {
    'gradient-1': 'from-purple-600 to-pink-600',
    'gradient-2': 'from-blue-600 to-teal-600',
    'gradient-3': 'from-orange-600 to-red-600'
  }

  return (
    <section id="blogs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Blogs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get the latest news, tips, and analysis to stay ahead in the digital landscape
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog, index) => (
            <article
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Image Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${gradients[blog.image]} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                <div className="text-white text-center p-6">
                  <div className="text-4xl font-bold mb-2">XtarzLab</div>
                  <div className="text-sm opacity-90">{blog.category}</div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center space-x-1">
                    <FaCalendar className="text-primary-600" />
                    <span>{blog.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FaClock className="text-primary-600" />
                    <span>{blog.readTime}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                <button className="flex items-center space-x-2 text-primary-600 font-semibold group-hover:space-x-3 transition-all">
                  <span>Read More</span>
                  <FaArrowRight className="text-sm" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Explore Button */}
        <div className="text-center">
          <button className="bg-gradient-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105">
            Explore All Articles
          </button>
        </div>
      </div>
    </section>
  )
}

export default Blogs

