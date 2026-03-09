import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WebPage from "./Pages/webdev";
import AppDevPage from "./Pages/appdev";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WebPage />} />
        <Route path="/app-development" element={<AppDevPage />} />
      </Routes>
    </Router>
  );
}

export default App;