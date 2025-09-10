
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./component/home";
import NotFound from "./component/notFound";
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Các route hợp lệ */}
        <Route path="/" element={<Home />} />

        {/* Bắt mọi đường dẫn không khớp -> 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
