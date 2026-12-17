
 // RESOURCES PAGE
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
        setError("Unable to load resources. Please try again later.");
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
          ← Back to Home
        </Link>
      </nav>

      <section className="resources-hero">
        <span className="resources-tag">SUPPORT • GUIDANCE • EMPOWERMENT</span>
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
          <div className="resources-message">
            Loading resources...
          </div>
        )}

        {error && (
          <div className="resources-message">
            {error}
          </div>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="resources-empty">
            <Heart size={38} />
            <h3>No resources found</h3>
            <p>
              {items.length === 0
                ? "Resources will appear here when they are added by the admin."
                : "Try another search term or category."}
            </p>
          </div>
        )}

        {!loading && !error && filteredItems.length > 0 && (
          <div className="resources-grid">
            {filteredItems.map((item, index) => (
              <article
                className="resource-card"
                key={item._id || index}
              >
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
                    Visit Website <span>↗</span>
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
