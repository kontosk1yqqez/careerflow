// Address of the CareerFlow API on Render.
// After deploying the backend, replace the URL below with your Render service URL.
window.CF_API_URL = ['localhost', '127.0.0.1'].includes(location.hostname)
  ? 'http://localhost:3000'
  : 'https://careerflow-api-putf.onrender.com';
