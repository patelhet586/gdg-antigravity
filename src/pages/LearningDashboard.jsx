import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, ChevronLeft } from 'lucide-react';
import { mockCourses } from '../data/mockData';
import './LearningDashboard.css';

const LearningDashboard = () => {
  const { id } = useParams();
  const course = mockCourses.find(c => c.id === id) || mockCourses[0];

  return (
    <div className="learning-dashboard">
      <div className="learning-header glass-panel">
        <Link to={`/course/${course.id}`} className="back-link">
          <ChevronLeft size={20} /> Back to Course
        </Link>
        <h2>{course.title}</h2>
        <div className="progress-bar-container">
          <div className="progress-fill" style={{ width: '33%' }}></div>
        </div>
        <div className="progress-text">1 of 3 completed</div>
      </div>

      <div className="learning-body">
        <div className="video-section">
          <div className="video-player">
            {/* Mock Video Placeholder */}
            <div className="mock-video-content">
              <PlayCircle size={64} className="mock-play" />
              <p>Lesson Video Running: {course.lessons[0].title}</p>
            </div>
          </div>
          <div className="lesson-overview">
            <h2>{course.lessons[0].title}</h2>
            <p className="instructor-badge">Instructor: {course.instructor}</p>
            <p className="lesson-desc">
              In this module, we will explore the core concepts of this subject. You will learn the theoretical foundations and follow along with practical examples to build real-world competency.
            </p>
          </div>
        </div>

        <div className="sidebar-lessons glass-panel">
          <h3>Course Content</h3>
          <div className="lessons-list">
            {course.lessons.map((lesson, idx) => (
              <div 
                key={lesson.id} 
                className={`sidebar-lesson-item ${idx === 0 ? 'active' : ''}`}
              >
                <div className="lesson-status">
                  {idx === 0 ? <PlayCircle size={18} className="active-icon" /> : <CheckCircle size={18} className={idx < 0 ? 'completed-icon' : 'pending-icon'} />}
                </div>
                <div className="lesson-content-text">
                  <h4>{idx + 1}. {lesson.title}</h4>
                  <span className="lesson-dur">{lesson.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningDashboard;
