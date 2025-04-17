import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Home from './pages/Home/Home';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Education from './pages/Education/Education';
import Timeline from './pages/Timeline/Timeline';
import './styles/global.css';
import AlbumGrid from "./pages/AlbumRanking/AlbumGrid.jsx";
import Trivia from "./pages/Trivia/Trivia.jsx";

export default function App() {
    return (
        <div className="app-container">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/projects/:projectId" element={<Projects />} />
                <Route path="/education" element={<Education />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/trivia" element={<Trivia />} />
                <Route path="/album-ranking" element={<AlbumGrid />} />

            </Routes>
        </div>
    );
}