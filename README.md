# Frontend - Knowledge Sharing Platform

This is the React frontend for the Knowledge Sharing Platform. It allows users to read, search, and author technical articles using a rich text editor and AI-assisted writing tools.

**Author:** Yash Sinhe

## 1. Approach

### Architecture Overview
This project was scaffolded using Vite with the React SWC plugin for faster local development. 
* **State & Routing:** Used react-router-dom for client-side routing. Authentication state (JWT token) is stored in localStorage to manage navigation visibility.
* **Rich Text Editor:** Integrated react-quill as the rich text editor. 
* **UI/UX:** The styling uses inline React styles and a global CSS reset with a dark-mode layout for high readability and clarity. Implemented real-time search filtering on the frontend.

### Folder Structure
* `src/components/`: Reusable UI parts (Navbar.jsx)
* `src/pages/`: Main views (Home, Login, Dashboard, CreateEditArticle, etc.)
* `src/App.jsx`: Route configuration
* `src/main.jsx`: React DOM entry

## 2. AI Usage

I used AI developer tools for assistance on the frontend UI and API connections.

* **Where AI helped:**
  * **UI Ideas:** I used AI to help me quickly draft the CSS styles for the dark mode layout and the grid system for the article cards on the Home page.
  * **API Design:** It provided a good starting point for mapping the axios HTTP requests to my custom backend endpoints.
* **What I manually reviewed and corrected:**
  * **Refactoring:** I completely refactored the routing structure. I had to manually clear out Vite's default CSS files to fix a visual bug where the layout was restricted to a weird max-width.
  * I manually resolved a major peer dependency conflict by downgrading the React version to 18.x via the terminal to get the react-quill editor working properly, as it does not yet support React 19.

## 3. Setup Instructions

### Prerequisites
* Node.js

### Frontend Setup
1. Make sure the backend server is already running on port 5000.
2. Navigate to the frontend directory: `cd frontend/vite-project`.
3. Install the dependencies: `npm install --legacy-peer-deps` (Note: we use React 18 for Quill compatibility).
4. Start the Vite server: `npm run dev`.
5. The app will open at `http://localhost:5173`.

---
**Demo Link:** https://drive.google.com/file/d/1Zy6fT-ZZT6BdT850T_dVd1Z2gDGActJE/view?usp=sharing