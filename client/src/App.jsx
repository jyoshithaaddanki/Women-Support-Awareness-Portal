import './App.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  Heart,
  Phone,
  BookOpen,
  ShieldCheck,
  Search,
  AlertTriangle,
  MapPin,
  Shield,
  MessageCircle,
  Send,
  Flag,
  RefreshCw
} from "lucide-react";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

const API_BASE_URL =
  "https://women-support-awareness-portal-1-64x7.onrender.com";

const FORUM_API_URL = import.meta.env.DEV
  ? "http://localhost:5000"
  : API_BASE_URL;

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
    },
    {
      title: "SOS Emergency",
      description: "Quick access to emergency assistance.",
      icon: <AlertTriangle />,
      link: "/sos"
    },
    {
      title: "Community Forum",
      description: "Share experiences and support other women.",
      icon: <MessageCircle />,
      link: "/community"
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
          <Link to="/sos">SOS Emergency</Link>{" "}
          <Link to="/community">Community</Link>{" "}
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
                Explore â†’
              </Link>
            ))}
        </div>
      </section>

      <footer>
        <p>Â© 2026 Women Support & Awareness Portal</p>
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
      <Link to="/">â† Back to Home</Link>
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
      <Link to="/">â† Back to Home</Link>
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
      <Link to="/">â† Back to Home</Link>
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

 
function Resources() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/resources`);

        if (!response.ok) throw new Error("Failed to fetch resources");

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

  const categories = [
    "All",
    ...new Set(items.map(item => item.category).filter(Boolean))
  ];

  const filteredItems = items.filter(item => {
    const matchesSearch =
      `${item.title || ""} ${item.description || ""} ${item.category || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="resources-page">
      <nav className="resources-navbar">
        <Link to="/" className="resources-brand">
          <Heart size={25} />
          Women Support Portal
        </Link>
        <Link to="/" className="resources-back">
          â† Back to Home
        </Link>
      </nav>

      <section className="resources-hero">
        <span className="resources-tag">
          SUPPORT â€¢ GUIDANCE â€¢ EMPOWERMENT
        </span>
        <h1>Support & Resource Centre</h1>
        <p>
          Discover trusted support services, helpful information and
          opportunities designed to empower and support women.
        </p>

        <div className="resources-search">
          <Search size={21} />
          <input
            type="text"
            placeholder="Search resources, services or categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </section>

      <main className="resources-content">
        <div className="resources-section-heading">
          <div>
            <span className="resources-small-label">EXPLORE SUPPORT</span>
            <h2>Available Resources</h2>
            <p>Find the support and information you need.</p>
          </div>
          <span className="resources-count">
            {items.length} Resources
          </span>
        </div>

        <div className="resources-filters">
          {categories.map(category => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "resource-filter active"
                  : "resource-filter"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <div className="resources-message">Loading resources...</div>
        )}

        {error && (
          <div className="resources-message">{error}</div>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="resources-empty">
            <Heart size={38} />
            <h3>No resources found</h3>
            <p>
              {items.length === 0
                ? "Resources will appear here when added by the admin."
                : "Try another search term or category."}
            </p>
          </div>
        )}

        {!loading && !error && filteredItems.length > 0 && (
          <div className="resources-grid">
            {filteredItems.map((item, index) => (
              <article className="resource-card" key={item._id || index}>
                <div className="resource-card-top">
                  <div className="resource-icon">
                    <Heart size={24} />
                  </div>
                  <span className="resource-category">
                    {item.category || "General Support"}
                  </span>
                </div>

                <h3>{item.title || "Support Resource"}</h3>

                <p className="resource-description">
                  {item.description || "Helpful support and information."}
                </p>

                {item.contact && (
                  <div className="resource-contact">
                    <Phone size={17} />
                    <span>{item.contact}</span>
                  </div>
                )}

                {item.website && (
                  <a
                    className="resource-visit"
                    href={item.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit Website <span>â†—</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="resources-footer">
        <Heart size={17} />
        <p>Empowering Women. Building a Safer Tomorrow.</p>
      </footer>
    </div>
  );
}

// SOS EMERGENCY PAGE
function SOS() {
  return (
    <div className="page-container sos-page">
      <Link to="/">â† Back to Home</Link>

      <div className="sos-header">
        <AlertTriangle size={55} />
        <h1>Emergency SOS Support</h1>
        <p>Your safety matters. Get emergency assistance quickly.</p>
      </div>

      <div className="sos-alert">
        <Shield size={25} />
        <div>
          <h3>Are you in immediate danger?</h3>
          <p>
            If you are in immediate danger in India, call the national
            emergency number now.
          </p>
        </div>
      </div>

      <div className="sos-call-card">
        <h2>National Emergency Number</h2>
        <div className="sos-number">112</div>
        <p>Police â€¢ Fire â€¢ Ambulance â€¢ Emergency assistance</p>

        <a href="tel:112" className="sos-call-button">
          <Phone size={21} />
          CALL 112 NOW
        </a>
      </div>

      <div className="category-grid">
        <div className="category-card">
          <Phone />
          <h3>Women Helpline</h3>
          <h2>181</h2>
          <p>Women in distress can contact the Women Helpline.</p>
          <a href="tel:181">Call 181</a>
        </div>

        <div className="category-card">
          <Phone />
          <h3>Police Emergency</h3>
          <h2>112</h2>
          <p>Contact emergency services for immediate police assistance.</p>
          <a href="tel:112">Call 112</a>
        </div>

        <div className="category-card">
          <MapPin />
          <h3>Share Your Location</h3>
          <p>
            If safe, share your current location with a trusted person
            using your phone's location-sharing feature.
          </p>
        </div>
      </div>

      <div className="safety-tips">
        <h2>Important Safety Tips</h2>
        <ul>
          <li>Move to a safer public place if possible.</li>
          <li>Contact a trusted family member or friend.</li>
          <li>Keep your phone charged and accessible.</li>
          <li>Do not confront a threatening person if it puts you at risk.</li>
          <li>Share your location with someone you trust when safe.</li>
        </ul>
      </div>

      <p className="sos-note">
        Note: This SOS page provides emergency contact links. It does not
        automatically send your location or notify emergency services.
      </p>
    </div>
  );
}

// COMMUNITY FORUM PAGE
function CommunityForum() {
  const [posts, setPosts] = useState([]);
  const [authorName, setAuthorName] = useState("");
  const [category, setCategory] = useState("Safety");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    "Safety",
    "Education",
    "Career",
    "Health",
    "Women's Rights",
    "Other"
  ];

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${FORUM_API_URL}/api/forum`);

      if (!response.ok) {
        throw new Error("Unable to load community posts.");
      }

      const result = await response.json();
      setPosts(result.data || []);
    } catch (err) {
      setError("Unable to load posts. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!message.trim()) {
      setError("Please enter your message.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`${FORUM_API_URL}/api/forum`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          authorName,
          message,
          category,
          isAnonymous
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to publish your post.");
      }

      setMessage("");
      setAuthorName("");
      setIsAnonymous(false);
      setSuccess("Your post has been published successfully!");

      await fetchPosts();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReport = async (postId) => {
    const confirmed = window.confirm(
      "Are you sure you want to report this post?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${FORUM_API_URL}/api/forum/${postId}/report`,
        { method: "POST" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to report post.");
      }

      alert("Post reported successfully. Thank you.");
      fetchPosts();
    } catch (err) {
      alert(err.message || "Unable to report this post.");
    }
  };

  return (
    <div className="page-container forum-page">
      <Link to="/">â† Back to Home</Link>

      <div className="forum-header">
        <MessageCircle size={48} />
        <h1>Women's Community Forum</h1>
        <p>
          A safe space to share experiences, ideas, knowledge and support.
        </p>
      </div>

      <div className="forum-guidelines">
        <ShieldCheck size={28} />
        <div>
          <h3>Our Community Guidelines</h3>
          <p>
            Be respectful, supportive and kind. Do not share private
            information. Avoid harmful or abusive content.
          </p>
        </div>
      </div>

      <div className="forum-form-card">
        <h2>Share Your Thoughts</h2>
        <p>Your voice matters. Share something that may help others.</p>

        <form onSubmit={handleSubmit} className="forum-form">
          <label>Your Name (Optional)</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            disabled={isAnonymous}
            maxLength={50}
          />

          <label>Select Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Your Message</label>
          <textarea
            placeholder="Write your thoughts or experience here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={2000}
            rows={5}
            required
          />

          <p className="forum-character-count">
            {message.length}/2000 characters
          </p>

          <label className="forum-anonymous">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
            />
            Post anonymously
          </label>

          {error && <p className="forum-error">{error}</p>}
          {success && <p className="forum-success">{success}</p>}

          <button
            type="submit"
            className="forum-submit-button"
            disabled={submitting}
          >
            <Send size={18} />
            {submitting ? "Publishing..." : "Publish Post"}
          </button>
        </form>
      </div>

      <div className="forum-posts-section">
        <div className="forum-posts-heading">
          <div>
            <h2>Community Discussions</h2>
            <p>Read and support other community members.</p>
          </div>

          <button
            type="button"
            className="forum-refresh-button"
            onClick={fetchPosts}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {loading && <p>Loading community posts...</p>}

        {!loading && error && <p className="forum-error">{error}</p>}

        {!loading && posts.length === 0 && !error && (
          <div className="forum-empty">
            <MessageCircle size={45} />
            <h3>No posts yet</h3>
            <p>Be the first to share something with the community!</p>
          </div>
        )}

        <div className="forum-post-list">
          {posts.map(post => (
            <article className="forum-post-card" key={post._id}>
              <div className="forum-post-top">
                <div>
                  <span className="forum-category-tag">
                    {post.category}
                  </span>
                  <h3>{post.authorName}</h3>
                  <small>
                    {post.createdAt
                      ? new Date(post.createdAt).toLocaleString()
                      : ""}
                  </small>
                </div>
                <Heart size={23} />
              </div>

              <p className="forum-post-message">{post.message}</p>

              <button
                type="button"
                className="forum-report-button"
                onClick={() => handleReport(post._id)}
              >
                <Flag size={16} />
                Report Post
              </button>
            </article>
          ))}
        </div>
      </div>

      <p className="forum-privacy-note">
        Privacy reminder: Do not post phone numbers, addresses, passwords
        or other personal information. Anonymous posting hides your
        displayed name, but does not guarantee complete anonymity.
      </p>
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
        <Route path="/sos" element={<SOS />} />
        <Route path="/community" element={<CommunityForum />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

