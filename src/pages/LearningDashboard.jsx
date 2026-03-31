import { useState } from 'react';
import { PlayCircle, CheckCircle, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockCourses } from '../data/mockData';
import Progress from '../components/Progress';
import './LearningDashboard.css';

const LearningDashboard = () => {
  const course = mockCourses[0];
  const [activeLesson, setActiveLesson] = useState(course.lessons[0].id);

  return (
    <div className="player-page">
      <nav className="player-floating-nav">
         <Link to="/learning" className="back-link"><ChevronLeft size={20}/> Back to Dashboard</Link>
         <span className="player-course-title">{course.title}</span>
         <div className="player-nav-right">
            <Progress value={64} total={100} />
         </div>
      </nav>

      <div className="player-container">
        <main className="video-section">
          <div className="video-player-wrapper">
            {/* Tonal overlay placeholder since we don't have actual video files */}
            <div className="video-placeholder">
               <img src={course.thumbnail} alt="Video Thumbnail" />
               <div className="play-button-overlay">
                  <PlayCircle size={64} />
               </div>
            </div>
          </div>
          <div className="video-details">
             <h1 className="display-font">{course.lessons.find(l => l.id === activeLesson)?.title || 'Lesson Title'}</h1>
             <p className="lesson-description">In this module, we dissect the core methodologies required for comprehensive analysis. Ensure you have reviewed the supplementary materials before proceeding.</p>
          </div>
        </main>

        <aside className="playlist-sidebar">
          <h3 className="playlist-header">Course Overview</h3>
          <div className="playlist-lessons">
            {course.lessons?.map((lesson, idx) => (
              <button 
                key={lesson.id} 
                className={`playlist-item ${activeLesson === lesson.id ? 'active' : ''} ${idx === 0 ? 'completed' : ''}`}
                onClick={() => setActiveLesson(lesson.id)}
              >
                <div className="playlist-item-icon">
                   {idx === 0 ? <CheckCircle size={18} /> : <PlayCircle size={18} />}
                </div>
                <div className="playlist-item-content">
                  <h4>{idx + 1}. {lesson.title}</h4>
                  <span>{lesson.duration}</span>
                </div>
              </button>
            ))}
             <button className="playlist-item locked">
                <div className="playlist-item-icon"><PlayCircle size={18} /></div>
                <div className="playlist-item-content">
                  <h4>4. Advanced Mechanics</h4>
                  <span>35:00</span>
                </div>
              </button>
             <button className="playlist-item locked">
                <div className="playlist-item-icon"><PlayCircle size={18} /></div>
                <div className="playlist-item-content">
                  <h4>5. Final Synthesis Project</h4>
                  <span>1:20:00</span>
                </div>
              </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LearningDashboard;
