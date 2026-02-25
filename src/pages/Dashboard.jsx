import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [myArticles, setMyArticles] = useState([]);
  const navigate = useNavigate();
  
  // Get the logged-in user's data and token from localStorage
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    // If not logged in, redirect to login page
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchMyArticles = async () => {
      try {
        // Fetch all articles
        const response = await axios.get('http://localhost:5000/api/articles');
        // Filter to only show articles where the author matches the logged-in user
        const userArticles = response.data.filter(article => article.author === user?.username);
        setMyArticles(userArticles);
      } catch (err) {
        console.error("Error fetching articles", err);
      }
    };

    fetchMyArticles();
  }, [navigate, token, user?.username]);

  // Handle the Delete action
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this article? This cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:5000/api/articles/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Remove the deleted article from the screen without refreshing the page
        setMyArticles(myArticles.filter(article => article.id !== id));
        alert("Article deleted successfully.");
      } catch (err) {
        console.error("Delete Error", err);
        alert("Failed to delete article. Make sure you are the author.");
      }
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', color: 'white' }}>
      <h2 style={{ borderBottom: '1px solid #444', paddingBottom: '10px' }}>My Dashboard</h2>
      <p style={{ color: '#aaa', marginBottom: '30px' }}>Manage your published articles here.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {myArticles.length > 0 ? (
          myArticles.map(article => (
            <div key={article.id} style={{ backgroundColor: '#1e1e1e', padding: '15px', borderRadius: '8px', border: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>{article.title}</h3>
                <span style={{ fontSize: '0.85rem', color: '#888' }}>
                  {article.category} • {new Date(article.created_at).toLocaleDateString()}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <Link 
                  to={`/edit/${article.id}`} 
                  style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9rem' }}
                >
                  Edit
                </Link>
                <button 
                  onClick={() => handleDelete(article.id)} 
                  style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#1e1e1e', borderRadius: '8px' }}>
            <p style={{ color: '#aaa' }}>You haven't written any articles yet.</p>
            <Link to="/new" style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>Create your first article &rarr;</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;