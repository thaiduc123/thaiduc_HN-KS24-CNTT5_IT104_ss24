
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Contact from "./compoennt/contact";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
