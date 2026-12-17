
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await API.get("/resources");
        setResources(
          Array.isArray(response.data)
            ? response.data
            : response.data.resources || []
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

      {!loading && !error && resources.length === 0 && (
        <p>No resources available currently.</p>
      )}

      <div className="resources-list">
        {resources.map((resource) => (
          <div className="resource-card" key={resource._id}>
            <h2>{resource.title}</h2>
            <p>{resource.category}</p>
            <p>{resource.description}</p>

            {resource.contact && (
              <p>Contact: {resource.contact}</p>
            )}

            {resource.website && (
              <a
                href={resource.website}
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

export default Resources;
