import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const SingleArticle = () => {
  const { id } = useParams(); // Gets the article ID from the URL
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/articles/${id}`);
        setArticle(response.data);
      } catch (err) {
        console.error("Error fetching article", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) return <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>Loading article...</div>;
  if (!article) return <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>Article not found.</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '40px', backgroundColor: '#1e1e1e', color: 'white', borderRadius: '8px', border: '1px solid #333' }}>
      <Link to="/" style={{ color: '#007bff', textDecoration: 'none', marginBottom: '20px', display: 'inline-block', fontWeight: 'bold' }}>
        &larr; Back to Home
      </Link>
      
      <h1 style={{ marginTop: '0', borderBottom: '1px solid #444', paddingBottom: '15px' }}>{article.title}</h1>
      
      {/* Author Details, Category, and Timestamps */}
      <div style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '30px', backgroundColor: '#2a2a2a', padding: '15px', borderRadius: '6px' }}>
        <p style={{ margin: '0 0 8px 0' }}><strong>Author:</strong> <span style={{ color: '#ddd' }}>{article.author}</span></p>
        <p style={{ margin: '0 0 8px 0' }}><strong>Category:</strong> {article.category}</p>
        <p style={{ margin: '0 0 8px 0' }}><strong>Published:</strong> {new Date(article.created_at).toLocaleString()}</p>
        {article.updated_at !== article.created_at && (
          <p style={{ margin: '0 0 8px 0' }}><strong>Last Updated:</strong> {new Date(article.updated_at).toLocaleString()}</p>
        )}
        
        {/* Tags Array */}
        {article.tags && (
          <div style={{ marginTop: '15px' }}>
            {article.tags.split(',').map((tag, index) => (
              <span key={index} style={{ backgroundColor: '#444', color: 'white', padding: '4px 10px', borderRadius: '15px', marginRight: '8px', fontSize: '0.8rem', display: 'inline-block' }}>
                #{tag.trim()}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Render HTML content safely from React-Quill */}
      <div 
        style={{ lineHeight: '1.8', fontSize: '1.1rem', marginTop: '30px', color: '#eaeaea' }}
        dangerouslySetInnerHTML={{ __html: article.content }} 
      />
    </div>
  );
};

export default SingleArticle;