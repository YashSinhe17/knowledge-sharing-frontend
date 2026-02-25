import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  // Fetch articles from the backend whenever the search or category changes
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/articles?search=${search}&category=${category}`);
        setArticles(response.data);
      } catch (err) {
        console.error("Error fetching articles", err);
      }
    };

    // Add a slight delay (debounce) so it doesn't spam the server on every keystroke
    const delayDebounceFn = setTimeout(() => {
      fetchArticles();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, category]);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ borderBottom: '1px solid #444', paddingBottom: '10px' }}>Discover Articles</h2>
      
      {/* Search & Filter Controls */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', marginTop: '20px' }}>
        <input 
          type="text" 
          placeholder="Search by title, content, or tags..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: '12px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#222', color: 'white' }}
        />
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: '12px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#222', color: 'white', minWidth: '150px' }}
        >
          <option value="">All Categories</option>
          <option value="Tech">Tech</option>
          <option value="AI">AI</option>
          <option value="Backend">Backend</option>
          <option value="Frontend">Frontend</option>
          <option value="DevOps">DevOps</option>
        </select>
      </div>

      {/* Article Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {articles.length > 0 ? (
          articles.map(article => (
            <div key={article.id} style={{ backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '8px', border: '1px solid #333', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginTop: '0', marginBottom: '10px' }}>{article.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#aaa', margin: '0 0 15px 0' }}>
                By <strong style={{color: '#ddd'}}>{article.author}</strong> • {article.category} • {new Date(article.created_at).toLocaleDateString()}
              </p>
              
              {/* This is where the AI Summary Generator requirement comes in */}
              <p style={{ flexGrow: 1, lineHeight: '1.5', color: '#ccc' }}>
                {article.summary || "Read the full article to learn more."}
              </p>
              
              <Link to={`/article/${article.id}`} style={{ display: 'inline-block', marginTop: '15px', color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>
                Read Full Article &rarr;
              </Link>
            </div>
          ))
        ) : (
          <p style={{ color: '#aaa' }}>No articles found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Home;