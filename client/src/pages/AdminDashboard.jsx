
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { LogOut, Plus, Trash2, RefreshCw, Pencil, Save, X } from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();
  const [resources, setResources] = useState([]);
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

  const loadResources = async () => {
    try {
      const response = await API.get("/resources");
      setResources(response.data);
    } catch (error) {
      setMessage("Unable to load resources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }
    loadResources();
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
      loadResources();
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
      loadResources();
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
      loadResources();
    } catch (error) {
      setMessage("Unable to delete resource.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage Women Support Resources</p>
        </div>
        <button onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <main className="dashboard-content">
        <section className="dashboard-stats">
          <div className="stat-card">
            <h2>{resources.length}</h2>
            <p>Total Resources</p>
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
            <button onClick={loadResources}>
              <RefreshCw size={16} /> Refresh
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
