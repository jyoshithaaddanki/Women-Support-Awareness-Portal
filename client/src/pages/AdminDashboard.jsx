
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import {
  LogOut, Plus, Trash2, RefreshCw, Pencil, Save, X,
  BookOpen, Phone, Heart, MessageCircle, ShieldCheck
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

function AdminDashboard() {
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [analytics, setAnalytics] = useState({
    resources: 0,
    schemes: 0,
    helplines: 0,
    awareness: 0,
    forum: 0
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  const initialForm = {
    title: "",
    description: "",
    category: "Womens Rights",
    contact: "",
    website: ""
  };

  const [formData, setFormData] = useState(initialForm);
  const token = localStorage.getItem("adminToken");

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const getArray = (response) => {
    const data = response?.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    return [];
  };

  const loadResources = async () => {
    try {
      const response = await API.get("/resources");
      const data = getArray(response);
      setResources(data);

      setAnalytics((previous) => ({
        ...previous,
        resources: data.length
      }));
    } catch (error) {
      setMessage("Unable to load resources.");
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async () => {
    const endpoints = [
      { key: "schemes", url: "/schemes" },
      { key: "helplines", url: "/helplines" },
      { key: "awareness", url: "/awareness" },
      { key: "forum", url: "/forum" }
    ];

    const results = await Promise.allSettled(
      endpoints.map((item) => API.get(item.url))
    );

    setAnalytics((previous) => {
      const updated = { ...previous };

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          updated[endpoints[index].key] = getArray(result.value).length;
        }
      });

      return updated;
    });
  };

  const refreshDashboard = () => {
    loadResources();
    loadAnalytics();
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    refreshDashboard();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      await API.post("/resources", formData, authConfig);
      setMessage("Resource added successfully!");
      setFormData(initialForm);
      refreshDashboard();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add resource.");
    }
  };

  const handleEdit = (resource) => {
    setEditId(resource._id);
    setFormData({
      title: resource.title || "",
      description: resource.description || "",
      category: resource.category || "Womens Rights",
      contact: resource.contact || "",
      website: resource.website || ""
    });
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/resources/${editId}`, formData, authConfig);
      setMessage("Resource updated successfully!");
      setEditId(null);
      setFormData(initialForm);
      refreshDashboard();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update resource.");
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setFormData(initialForm);
    setMessage("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) return;

    try {
      await API.delete(`/resources/${id}`, authConfig);
      setMessage("Resource deleted successfully!");
      refreshDashboard();
    } catch (error) {
      setMessage("Unable to delete resource.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  const statCards = [
    { title: "Total Resources", count: analytics.resources, icon: <BookOpen />, color: "#8b5cf6" },
    { title: "Government Schemes", count: analytics.schemes, icon: <ShieldCheck />, color: "#ec4899" },
    { title: "Emergency Helplines", count: analytics.helplines, icon: <Phone />, color: "#f97316" },
    { title: "Awareness Articles", count: analytics.awareness, icon: <Heart />, color: "#0d9488" },
    { title: "Community Posts", count: analytics.forum, icon: <MessageCircle />, color: "#3b82f6" }
  ];

  const chartData = [
    { name: "Resources", total: analytics.resources },
    { name: "Schemes", total: analytics.schemes },
    { name: "Helplines", total: analytics.helplines },
    { name: "Awareness", total: analytics.awareness },
    { name: "Community", total: analytics.forum }
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage and monitor Women Support Awareness Portal</p>
        </div>

        <button onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <main className="dashboard-content">

        <section className="dashboard-stats">
          {statCards.map((stat) => (
            <div
              className="stat-card"
              key={stat.title}
              style={{ borderTop: `4px solid ${stat.color}` }}
            >
              <div style={{ color: stat.color }}>{stat.icon}</div>
              <h2>{stat.count}</h2>
              <p>{stat.title}</p>
            </div>
          ))}
        </section>

        <section className="analytics-chart">
          <h2>Portal Activity Analytics</h2>
          <p>Overview of content available across the portal</p>

          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="total"
                  fill="#c026d3"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="dashboard-form">
          <h2>
            {editId ? <Pencil size={22} /> : <Plus size={22} />}
            {editId ? "Edit Resource" : "Add New Resource"}
          </h2>

          <form onSubmit={editId ? handleUpdate : handleAdd}>
            <input
              name="title"
              placeholder="Resource Title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Resource Description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Womens Rights">Women's Rights</option>
              <option value="Government Schemes">Government Schemes</option>
              <option value="Emergency Helplines">Emergency Helplines</option>
              <option value="Support Organizations">Support Organizations</option>
            </select>

            <input
              name="contact"
              placeholder="Contact Number"
              value={formData.contact}
              onChange={handleChange}
            />

            <input
              name="website"
              placeholder="Website URL"
              value={formData.website}
              onChange={handleChange}
            />

            <button type="submit">
              {editId ? <Save size={18} /> : <Plus size={18} />}
              {editId ? "Update Resource" : "Add Resource"}
            </button>

            {editId && (
              <button type="button" onClick={cancelEdit}>
                <X size={18} /> Cancel
              </button>
            )}
          </form>

          {message && <p>{message}</p>}
        </section>

        <section className="resource-list">
          <div className="resource-list-heading">
            <h2>Manage Resources</h2>
            <button onClick={refreshDashboard}>
              <RefreshCw size={16} /> Refresh Dashboard
            </button>
          </div>

          {loading ? (
            <p>Loading resources...</p>
          ) : resources.length === 0 ? (
            <p>No resources available yet.</p>
          ) : (
            resources.map((resource) => (
              <div className="resource-item" key={resource._id}>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.category}</p>
                  <p>{resource.description}</p>
                  {resource.contact && <p>Contact: {resource.contact}</p>}
                  {resource.website && <p>{resource.website}</p>}
                </div>

                <div>
                  <button onClick={() => handleEdit(resource)}>
                    <Pencil size={18} /> Edit
                  </button>

                  <button onClick={() => handleDelete(resource._id)}>
                    <Trash2 size={18} /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        <Link to="/">Back to Home</Link>
      </main>
    </div>
  );
}

export default AdminDashboard;
