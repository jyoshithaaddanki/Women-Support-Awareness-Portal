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
          <Link to="/home">Home</Link>{" "}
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
            {item.number && <strong className="support-more">Helpline: {item.number}</strong>}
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

// Shared details for Helplines, Schemes and Awareness
function SupportDetails({ item, type, onClose }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const title = item.title || item.name || "Support Information";
  const key = title.toLowerCase();
  const cards = [
    [/emergency response/, "☎", "Emergency",
      "Call 112 for an immediate emergency in India.",
      "Share your location and explain what help you need."],
    [/beti bachao/, "📚", "Education",
      "Promotes education and protection of girl children.",
      "Encourages equal opportunities for girls to learn."],
    [/sukanya/, "🏦", "Savings",
      "A savings scheme for eligible girl children.",
      "A parent or guardian can open an account for an eligible girl."],
    [/matru vandana/, "🤱", "Maternity",
      "Provides maternity benefits to eligible women.",
      "Ask a local Anganwadi or health worker about eligibility."],
    [/rights/, "⚖", "Legal Rights",
      "Learn about legal rights and equality.",
      "Legal aid services can help you understand your options."],
    [/safety/, "🛡", "Safety",
      "Know how to reach emergency support.",
      "For immediate danger in India, call 112."],
    [/government schemes/, "🏛", "Welfare Schemes",
      "Explore government programmes for women.",
      "Check official eligibility and application details."]
  ];
  const card = cards.find(([pattern]) => pattern.test(key)) ||
    [null, "ℹ", "Support", item.description || "Find support information.",
      "Visit the official resource for more details."];

  return (
    <div className="support-overlay" onClick={onClose}>
      <section className="support-modal" role="dialog"
        aria-modal="true" aria-label={title}
        onClick={e => e.stopPropagation()}>
        <button type="button" className="support-close"
          aria-label="Close details" onClick={onClose} autoFocus>{"\u00d7"}</button>
        <div style={{background: "linear-gradient(135deg, #7c3aed, #24143d)",
          borderRadius: 16, minHeight: 160, display: "flex",
          alignItems: "center", justifyContent: "center",
          flexDirection: "column", gap: 8, color: "white"}}>
          <span style={{fontSize: 58}}>{card[1]}</span>
          <strong>{card[2]}</strong>
        </div>
        <h2>{title}</h2>
        {item.description && <p>{item.description}</p>}
        {item.number && <a href={"tel:" + item.number}>Call {item.number}</a>}
        {item.website && /^https?:\/\//i.test(item.website) && (
          <p><a href={item.website} target="_blank" rel="noreferrer">Official website</a></p>
        )}
        <ul style={{paddingLeft: 24, lineHeight: 1.7}}>
          <li>{card[3]}</li>
          <li>{card[4]}</li>
        </ul>
      </section>
    </div>
  );
}
function SupportPage({ type, heading, icon }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const extraHelplines = [
    { name: "Women Helpline", number: "181", description: "24-hour support and information for women in distress." },
    { name: "Women Police Helpline", number: "1091", description: "Police assistance for women facing harassment or danger." },
    { name: "Child Helpline", number: "1098", description: "Help and protection for children in need." },
    { name: "Cyber Crime Helpline", number: "1930", description: "Report online financial fraud and cybercrime." },
    { name: "NCW Women Helpline", number: "14490", description: "Contact the National Commission for Women for assistance." },
    { name: "Free Legal Aid", number: "15100", description: "Get information and assistance for free legal services." }
  ];

  const displayItems = type === "helplines"
    ? [...items, ...extraHelplines.filter(extra =>
        !items.some(existing => existing.number === extra.number)
      )]
    : items;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch(`${API_BASE_URL}/api/${type}`, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(data => {
        const list = Array.isArray(data) ? data : data.data;
        setItems(Array.isArray(list) ? list : []);
      })
      .catch(err => {
        if (err.name !== "AbortError") setError("Unable to load information.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [type]);

  return (
    <div className="page-container">
      <Link to="/home">Back to Home</Link>
      <h1>{heading}</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && displayItems.length === 0 && <p>No information available yet.</p>}
      <div className="category-grid">
        {displayItems.map((item, index) => (
          <button type="button" className="category-card support-card"
            key={item._id || index} onClick={() => setSelected(item)}>
            {icon}
            <h3>{item.title || item.name || "Support Information"}</h3>
            <p>{item.description}</p>
            {item.number && <strong className="support-more">Helpline: {item.number}</strong>}
            <span className="support-more">View Details →</span>
          </button>
        ))}
      </div>
      {selected && <SupportDetails item={selected} type={type}
        onClose={() => setSelected(null)} />}
    </div>
  );
}

function Helplines() {
  return <SupportPage type="helplines" heading="Emergency Helplines" icon={<Phone />} />;
}

function Schemes() {
  return <SupportPage type="schemes" heading="Government Schemes for Women" icon={<BookOpen />} />;
}

function Awareness() {
  return <SupportPage type="awareness" heading="Women's Rights & Awareness" icon={<ShieldCheck />} />;
}
function Resources() {
  const [activeResource, setActiveResource] = useState(null);

  const getArt = (item) => {
    const category = (item.category || "").toLowerCase();
    if (/legal|law|right|safety|emergency/.test(category)) return "shield";
    if (/health|medical|mental|counsel/.test(category)) return "heart";
    if (/education|skill|scheme|finance/.test(category)) return "book";
    return "people";
  };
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

                <button
                  type="button"
                  className="resource-details-button"
                  onClick={() => setActiveResource(item)}
                >
                  View Details →
                </button>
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

      {activeResource && (
        <div
          className="resource-detail-overlay"
          onClick={() => setActiveResource(null)}
        >
          <section
            className="resource-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeResource.title || "Resource details"}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="resource-detail-close"
              aria-label="Close details"
              onClick={() => setActiveResource(null)}
            >×</button>

            <div className="resource-detail-art">
              <svg viewBox="0 0 600 220" width="100%" aria-hidden="true">
                <rect width="600" height="220" fill="#f4e4f5" />
                <circle cx="110" cy="45" r="80" fill="#e7c4e9" />
                <circle cx="520" cy="190" r="105" fill="#ddbae6" />
                <circle cx="300" cy="110" r="82" fill="#fff7fc" />
                {getArt(activeResource) === "shield" ? (
                  <g fill="#9955a6">
                    <path d="M300 43 L355 65 V111 Q350 150 300 177 Q250 150 245 111 V65 Z" />
                    <path d="M272 109 L292 129 L330 88" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ) : getArt(activeResource) === "heart" ? (
                  <path d="M300 166 C280 148 245 124 245 91 C245 58 282 50 300 78 C318 50 355 58 355 91 C355 124 320 148 300 166Z" fill="#c75c91" />
                ) : getArt(activeResource) === "book" ? (
                  <g fill="#9955a6" stroke="#fff7fc" strokeWidth="3">
                    <path d="M300 78 Q275 60 245 68 V145 Q275 138 300 156Z" />
                    <path d="M300 78 Q325 60 355 68 V145 Q325 138 300 156Z" />
                  </g>
                ) : (
                  <g fill="#9955a6">
                    <circle cx="300" cy="80" r="23" />
                    <path d="M260 151 Q260 108 300 108 Q340 108 340 151Z" />
                    <circle cx="250" cy="98" r="15" />
                    <circle cx="350" cy="98" r="15" />
                  </g>
                )}
              </svg>
            </div>

            <div className="resource-detail-body">
              <span className="resource-category">
                {activeResource.category || "General Support"}
              </span>
              <h2>{activeResource.title || "Support Resource"}</h2>
              <p>{activeResource.description || "Helpful support and information."}</p>
              {activeResource.contact && (
                <p><strong>Contact:</strong> {activeResource.contact}</p>
              )}
              {activeResource.website && (
                <a
                  className="resource-visit"
                  href={activeResource.website}
                  target="_blank"
                  rel="noreferrer"
                >Visit Website ↗</a>
              )}
            </div>
          </section>
        </div>
      )}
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

function Welcome() {
  return (
    <main className="welcome-page">
      <div className="welcome-content">
        <p className="welcome-label">WOMEN EMPOWERMENT</p>
        <h1>Women Support &amp; Awareness Portal</h1>
        <p>Safety, support and awareness — all in one place.</p>
        <Link to="/home" className="welcome-button">Explore Portal →</Link>
      </div>
    </main>
  );
}
// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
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

