
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  Heart,
  Phone,
  BookOpen,
  ShieldCheck,
  Search
} from "lucide-react";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

// LIVE BACKEND URL
const API_BASE_URL =
  "https://women-support-awareness-portal-1-64x7.onrender.com";

// HOME PAGE
function Home() {
  const [search, setSearch] = useState("");

  const categories = [
    {
      title: "Women's Rights",
      description: "Know your rights and legal protections.",
      icon: <ShieldCheck />,
      link: "/awareness"
    },
    {
      title: "Government Schemes",
      description: "Explore government schemes for women.",
      icon: <BookOpen />,
      link: "/schemes"
    },
    {
      title: "Emergency Helplines",
      description: "Get emergency contact numbers.",
      icon: <Phone />,
      link: "/helplines"
    },
    {
      title: "Support Resources",
      description: "Find support and helpful resources.",
      icon: <Heart />,
      link: "/resources"
    }
  ];

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>Women Support Portal</h2>
        <div>
          <Link to="/">Home</Link>{" "}
          <Link to="/helplines">Helplines</Link>{" "}
          <Link to="/schemes">Schemes</Link>{" "}
          <Link to="/admin/login">Admin</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Women Support & Awareness Portal</h1>
        <p>
          Empowering women through awareness, support, safety and information.
        </p>

        <div className="search-box">
          <Search size={20} />
          <input
            placeholder="Search information..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="categories">
        <h2>Explore Our Services</h2>

        <div className="category-grid">
          {categories
            .filter(item =>
              item.title.toLowerCase().includes(search.toLowerCase())
            )
            .map(item => (
              <Link
                to={item.link}
                className="category-card"
                key={item.title}
              >
                {item.icon}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                Explore →
              </Link>
            ))}
        </div>
      </section>

      <footer>
        <p>© 2026 Women Support & Awareness Portal</p>
      </footer>
    </div>
  );
}

// HELPLINES PAGE
function Helplines() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/helplines`)
      .then(res => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then(data => setItems(data.data || []))
      .catch(() => setError("Unable to load helplines."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <Link to="/">← Back to Home</Link>
      <h1>Emergency Helplines</h1>

      {loading && <p>Loading helplines...</p>}
      {error && <p>{error}</p>}

      {items.map((item, index) => (
        <div className="category-card" key={item._id || index}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <h2>{item.number}</h2>
          <a href={`tel:${item.number}`}>Call {item.number}</a>
        </div>
      ))}
    </div>
  );
}

// GOVERNMENT SCHEMES PAGE
function Schemes() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/schemes`)
      .then(res => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then(data => setItems(data.data || []))
      .catch(() => setError("Unable to load schemes."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <Link to="/">← Back to Home</Link>
      <h1>Government Schemes for Women</h1>

      {loading && <p>Loading schemes...</p>}
      {error && <p>{error}</p>}

      <div className="category-grid">
        {items.map((item, index) => (
          <div className="category-card" key={item._id || index}>
            <BookOpen />
            <h3>{item.title || item.name}</h3>
            <p>{item.description}</p>
            <p>{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// AWARENESS PAGE
function Awareness() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/awareness`)
      .then(res => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then(data => setItems(data.data || []))
      .catch(() => setError("Unable to load awareness information."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <Link to="/">← Back to Home</Link>
      <h1>Women's Rights & Awareness</h1>

      {loading && <p>Loading awareness information...</p>}
      {error && <p>{error}</p>}

      <div className="category-grid">
        {items.map((item, index) => (
          <div className="category-card" key={item._id || index}>
            <ShieldCheck />
            <h2>{item.title || item.name}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// RESOURCES PAGE
function Resources() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/resources`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch resources");
        }

        const data = await response.json();

        setItems(
          Array.isArray(data)
            ? data
            : Array.isArray(data.resources)
              ? data.resources
              : Array.isArray(data.data)
                ? data.data
                : []
        );
      } catch (err) {
        setError("Unable to load resources. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="page-container">
      <Link to="/">← Back to Home</Link>
      <h1>Women's Support Resources</h1>

      {loading && <p>Loading resources...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && items.length === 0 && (
        <p>No resources available currently.</p>
      )}

      <div className="category-grid">
        {items.map((item, index) => (
          <div className="category-card" key={item._id || index}>
            <Heart />
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p>{item.category}</p>

            {item.contact && (
              <p>Contact: {item.contact}</p>
            )}

            {item.website && (
              <a
                href={item.website}
                target="_blank"
                rel="noreferrer"
              >
                Visit Website
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/helplines" element={<Helplines />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/awareness" element={<Awareness />} />
        <Route path="/resources" element={<Resources />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
