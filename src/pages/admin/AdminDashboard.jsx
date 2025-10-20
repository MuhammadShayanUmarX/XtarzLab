import React, { useState, useEffect } from "react";
import {
  FaChartLine,
  FaProjectDiagram,
  FaBlog,
  FaEnvelope,
  FaUsers,
  FaCog,
  FaSignOutAlt,
  FaEye,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  getAllProjects,
  getProjectStats,
  deleteProject,
} from "../../api/projects";
import { getAllBlogPosts, getBlogStats, deleteBlogPost } from "../../api/blogs";
import {
  getAllMessages,
  getMessageStats,
  updateMessageStatus,
  deleteMessage,
} from "../../api/messages";
import { getAllCareers, getCareerStats, deleteCareer } from "../../api/careers";
import { getAllSettings, updateSettings } from "../../api/settings";

const AdminDashboard = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [messages, setMessages] = useState([]);
  const [careers, setCareers] = useState([]);
  const [settings, setSettings] = useState({});
  const [stats, setStats] = useState({
    projects: { total: 0, published: 0, drafts: 0 },
    blogs: { total: 0, published: 0, drafts: 0 },
    messages: { total: 0, unread: 0, read: 0 },
    careers: { total: 0, open: 0, closed: 0 },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load projects
      const projectsData = getAllProjects();
      setProjects(projectsData);

      // Load blogs
      const blogsData = getAllBlogPosts();
      setBlogs(blogsData);

      // Load messages
      const messagesData = getAllMessages();
      setMessages(messagesData);

      // Load careers
      const careersData = getAllCareers();
      setCareers(careersData);

      // Load settings
      const settingsData = getAllSettings();
      setSettings(settingsData);

      // Load statistics
      const projectStats = getProjectStats();
      const blogStats = getBlogStats();
      const messageStats = getMessageStats();
      const careerStats = getCareerStats();

      setStats({
        projects: projectStats,
        blogs: blogStats,
        messages: messageStats,
        careers: careerStats,
      });
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    setIsAuthenticated(false);
    navigate("/admin/login");
  };

  // Dynamic stats based on database
  const dashboardStats = [
    {
      label: "Total Projects",
      value: stats.projects.total.toString(),
      icon: <FaProjectDiagram />,
      color: "blue",
    },
    {
      label: "Blog Posts",
      value: stats.blogs.total.toString(),
      icon: <FaBlog />,
      color: "purple",
    },
    {
      label: "Messages",
      value: stats.messages.total.toString(),
      icon: <FaEnvelope />,
      color: "green",
    },
    {
      label: "Unread Messages",
      value: stats.messages.unread.toString(),
      icon: <FaEye />,
      color: "orange",
    },
    {
      label: "Open Positions",
      value: stats.careers.open.toString(),
      icon: <FaBriefcase />,
      color: "indigo",
    },
  ];

  const analyticsData = [
    { name: "Mon", visits: 400 },
    { name: "Tue", visits: 300 },
    { name: "Wed", visits: 600 },
    { name: "Thu", visits: 800 },
    { name: "Fri", visits: 500 },
    { name: "Sat", visits: 700 },
    { name: "Sun", visits: 400 },
  ];

  const projectsData = stats.projects.categories || [
    { name: "AI/ML", count: 0 },
    { name: "Web", count: 0 },
    { name: "Mobile", count: 0 },
    { name: "Automation", count: 0 },
  ];

  // Handler functions
  const handleDeleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
      loadData(); // Refresh data
    }
  };

  const handleDeleteBlog = (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      deleteBlogPost(id);
      loadData(); // Refresh data
    }
  };

  const handleDeleteMessage = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      deleteMessage(id);
      loadData(); // Refresh data
    }
  };

  const handleMarkAsRead = (id) => {
    updateMessageStatus(id, "read");
    loadData(); // Refresh data
  };

  const handleDeleteCareer = (id) => {
    if (window.confirm("Are you sure you want to delete this career position?")) {
      deleteCareer(id);
      loadData(); // Refresh data
    }
  };

  const handleSaveSettings = (newSettings) => {
    updateSettings(newSettings);
    setSettings({ ...settings, ...newSettings });
    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="XtarzLab" className="h-10 w-auto" />
              <div>
                <h1 className="text-xl font-bold text-gradient">XtarzLab</h1>
                <span className="text-xs text-gray-500">Admin Panel</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-64 bg-white rounded-lg shadow-lg p-6 h-fit sticky top-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Menu</h3>
            <ul className="space-y-2">
               {[
                 { id: "overview", label: "Overview", icon: <FaChartLine /> },
                 {
                   id: "projects",
                   label: "Projects",
                   icon: <FaProjectDiagram />,
                 },
                 { id: "blogs", label: "Blogs", icon: <FaBlog /> },
                 { id: "careers", label: "Careers", icon: <FaBriefcase /> },
                 { id: "messages", label: "Messages", icon: <FaEnvelope /> },
                 { id: "settings", label: "Settings", icon: <FaCog /> },
               ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === item.id
                        ? "bg-gradient-primary text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === "overview" && (
              <OverviewTab
                stats={dashboardStats}
                analyticsData={analyticsData}
                projectsData={projectsData}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsTab
                projects={projects}
                onDelete={handleDeleteProject}
                onRefresh={loadData}
              />
            )}
            {activeTab === "blogs" && (
              <BlogsTab
                blogs={blogs}
                onDelete={handleDeleteBlog}
                onRefresh={loadData}
              />
            )}
             {activeTab === "careers" && (
               <CareersTab
                 careers={careers}
                 onDelete={handleDeleteCareer}
                 onRefresh={loadData}
               />
             )}
             {activeTab === "messages" && (
               <MessagesTab
                 messages={messages}
                 onMarkAsRead={handleMarkAsRead}
                 onDelete={handleDeleteMessage}
                 onRefresh={loadData}
               />
             )}
             {activeTab === "settings" && (
               <SettingsTab settings={settings} onSave={handleSaveSettings} />
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Overview Tab
const OverviewTab = ({ stats, analyticsData, projectsData }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold text-gray-900">Dashboard Overview</h2>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`text-3xl text-${stat.color}-600`}>{stat.icon}</div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
          </div>
          <p className="text-gray-600 font-medium">{stat.label}</p>
        </div>
      ))}
    </div>

    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Website Traffic
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="visits"
              stroke="#0284c7"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Projects by Category
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={projectsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#0284c7" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

// Projects Tab
const ProjectsTab = ({ projects, onDelete, onRefresh }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Manage Projects</h2>
        <button className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg flex items-center gap-2">
          <FaPlus />
          Add New Project
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Created
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {projects.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  No projects found. Add your first project!
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">
                    {project.title}
                  </td>
                  <td className="px-6 py-4 text-gray-600 capitalize">
                    {project.category}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {new Date(project.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-700"
                        title="Edit Project"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => onDelete(project.id)}
                        className="text-red-600 hover:text-red-700"
                        title="Delete Project"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Blogs Tab
const BlogsTab = ({ blogs, onDelete, onRefresh }) => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-bold text-gray-900">Manage Blog Posts</h2>
      <button className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg flex items-center gap-2">
        <FaPlus />
        Add New Post
      </button>
    </div>

    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Title
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Author
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Created
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {blogs.length === 0 ? (
            <tr>
              <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                No blog posts found. Add your first post!
              </td>
            </tr>
          ) : (
            blogs.map((blog) => (
              <tr key={blog.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-900 font-medium">
                  {blog.title}
                </td>
                <td className="px-6 py-4 text-gray-600">{blog.author}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      blog.status === "published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {blog.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600 text-sm">
                  {new Date(blog.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      className="text-blue-600 hover:text-blue-700"
                      title="Edit Post"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => onDelete(blog.id)}
                      className="text-red-600 hover:text-red-700"
                      title="Delete Post"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

// Messages Tab
const MessagesTab = ({ messages, onMarkAsRead, onDelete, onRefresh }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold text-gray-900">Contact Messages</h2>

    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Subject
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {messages.length === 0 ? (
            <tr>
              <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                No messages found.
              </td>
            </tr>
          ) : (
            messages.map((message) => (
              <tr key={message.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-900 font-medium">
                  {message.name}
                </td>
                <td className="px-6 py-4 text-gray-600">{message.email}</td>
                <td className="px-6 py-4 text-gray-600">{message.subject}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      message.status === "read"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {message.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600 text-sm">
                  {new Date(message.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {message.status === "unread" && (
                      <button
                        onClick={() => onMarkAsRead(message.id)}
                        className="text-green-600 hover:text-green-700"
                        title="Mark as Read"
                      >
                        <FaEye />
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(message.id)}
                      className="text-red-600 hover:text-red-700"
                      title="Delete Message"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

// Careers Tab
const CareersTab = ({ careers, onDelete, onRefresh }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Manage Career Positions</h2>
        <button className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg flex items-center gap-2">
          <FaPlus />
          Add New Position
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Created
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {careers.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No career positions found. Add your first position!
                </td>
              </tr>
            ) : (
              careers.map((career) => (
                <tr key={career.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900 font-medium">
                    {career.title}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{career.department}</td>
                  <td className="px-6 py-4 text-gray-600">{career.location}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        career.status === "open"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {career.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {new Date(career.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-700"
                        title="Edit Position"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => onDelete(career.id)}
                        className="text-red-600 hover:text-red-700"
                        title="Delete Position"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Settings Tab
const SettingsTab = ({ settings, onSave }) => {
  const [formData, setFormData] = useState({
    site_title: settings.site_title || "XtarzLab",
    contact_email: settings.contact_email || "hello@xtarzlab.com",
    contact_phone: settings.contact_phone || "+1 (555) 123-4567",
    company_address:
      settings.company_address || "123 Innovation Street, Tech City, TC 12345",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Site Title
            </label>
            <input
              type="text"
              name="site_title"
              value={formData.site_title}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contact Email
            </label>
            <input
              type="email"
              name="contact_email"
              value={formData.contact_email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="contact_phone"
              value={formData.contact_phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Address
            </label>
            <textarea
              name="company_address"
              value={formData.company_address}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <button
            type="submit"
            className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
