import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetail from './pages/CourseDetail';
import LearningDashboard from './pages/LearningDashboard';
import StudentDashboard from './pages/StudentDashboard';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<CourseCatalog />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/learning" element={<StudentDashboard />} />
          <Route path="/player" element={<LearningDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
