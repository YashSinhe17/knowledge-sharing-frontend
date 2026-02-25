import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Requires the Quill CSS

const CreateEditArticle = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Tech', // Default as per PDF categories
    content: '',
    tags: ''
  });
  const [isAiLoading, setIsAiLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams(); // If there's an ID in the URL, we are in Edit mode
  const token = localStorage.getItem('token');

  // If editing, fetch the existing article data
  useEffect(() => {
    if (id) {
      const fetchArticle = async () => {
        try {
          const response = await axios.get(`http://localhost:5000/api/articles/${id}`);
          setFormData({
            title: response.data.title,
            category: response.data.category,
            content: response.data.content,
            tags: response.data.tags
          });
        } catch (err) {
          console.error("Error fetching article", err);
          alert("Failed to load article for editing.");
        }
      };
      fetchArticle();
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContentChange = (value) => {
    setFormData({ ...formData, content: value });
  };

  // --- AI Writing Assistant Functions ---
  const handleAiImprove = async (action) => {
    if (!token) return alert("You must be logged in to use AI features.");
    setIsAiLoading(true);

    // Determine what text to send to the AI based on the action
    const textToSend = action === 'title' ? formData.title : formData.content;

    try {
      const response = await axios.post(
        'http://localhost:5000/api/ai/improve',
        { text: textToSend, action: action },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update the specific field based on the AI response
      if (action === 'title') {
        setFormData({ ...formData, title: response.data.result });
      } else {
        setFormData({ ...formData, content: response.data.result });
      }
    } catch (err) {
      console.error("AI Error", err);
      alert("AI improvement failed.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- Submit & Auto-Summarize ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please login to save articles.");
      return;
    }

    try {
      // Automatically generate a short summary using AI before saving
      const summaryResponse = await axios.post(
        'http://localhost:5000/api/ai/summarize',
        { content: formData.content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      const articleData = {
        ...formData,
        summary: summaryResponse.data.summary
      };

      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (id) {
        // Update existing article
        await axios.put(`http://localhost:5000/api/articles/${id}`, articleData, config);
        alert("Article updated successfully!");
      } else {
        // Create new article
        await axios.post('http://localhost:5000/api/articles', articleData, config);
        alert("Article created successfully!");
      }
      
      navigate('/dashboard'); // Redirect to dashboard after saving
    } catch (err) {
      console.error("Save Error", err);
      alert(err.response?.data?.error || "Failed to save article.");
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', backgroundColor: '#222', color: 'white', borderRadius: '8px' }}>
      <h2>{id ? 'Edit Article' : 'Create New Article'}</h2>
      
      {/* AI Writing Assistant Toolbar */}
      <div style={{ backgroundColor: '#333', padding: '15px', borderRadius: '4px', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <strong style={{ color: '#007bff' }}>✨ Improve with AI:</strong>
        <button type="button" onClick={() => handleAiImprove('rewrite')} disabled={isAiLoading} style={aiButtonStyle}>Rewrite Clearly</button>
        <button type="button" onClick={() => handleAiImprove('grammar')} disabled={isAiLoading} style={aiButtonStyle}>Fix Grammar</button>
        <button type="button" onClick={() => handleAiImprove('concise')} disabled={isAiLoading} style={aiButtonStyle}>Make Concise</button>
        <button type="button" onClick={() => handleAiImprove('title')} disabled={isAiLoading} style={aiButtonStyle}>Suggest Title</button>
        {isAiLoading && <span style={{ fontSize: '0.9rem', color: '#aaa' }}>AI is thinking...</span>}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          name="title" 
          placeholder="Article Title" 
          value={formData.title} 
          onChange={handleChange} 
          required 
          style={inputStyle}
        />
        
        <select name="category" value={formData.category} onChange={handleChange} required style={inputStyle}>
          <option value="Tech">Tech</option>
          <option value="AI">AI</option>
          <option value="Backend">Backend</option>
          <option value="Frontend">Frontend</option>
          <option value="DevOps">DevOps</option>
        </select>

        <input 
          type="text" 
          name="tags" 
          placeholder="Tags (comma-separated e.g., react, node, api)" 
          value={formData.tags} 
          onChange={handleChange} 
          style={inputStyle}
        />

        {/* Rich Text Editor */}
        <div style={{ backgroundColor: 'white', color: 'black', borderRadius: '4px' }}>
          <ReactQuill 
            theme="snow" 
            value={formData.content} 
            onChange={handleContentChange} 
            style={{ height: '300px', marginBottom: '40px' }} // Bottom margin prevents overlapping toolbar
          />
        </div>

        <button type="submit" style={{ padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', marginTop: '10px' }}>
          {id ? 'Update Article' : 'Publish Article'}
        </button>
      </form>
    </div>
  );
};

// Simple reusable styles for this component
const inputStyle = { padding: '10px', borderRadius: '4px', border: 'none', backgroundColor: '#333', color: 'white' };
const aiButtonStyle = { padding: '6px 12px', backgroundColor: '#444', color: 'white', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' };

export default CreateEditArticle;