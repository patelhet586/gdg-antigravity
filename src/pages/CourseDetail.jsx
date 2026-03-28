import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Video, FileText, CheckCircle } from 'lucide-react';
import { mockCourses } from '../data/mockData';
import Button from '../components/Button';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const course = mockCourses.find(c => c.id === id) || mockCourses[0];

  return (
    <div className="course-detail-page">
      {/* Course Header Banner */}
      <section className="course-header" style={{ backgroundImage: `url(${course.thumbnail})` }}>
        <div className="header-overlay">
          <div className="header-content">
            <div className="course-breadcrumbs">
              <Link to="/">Home</Link> &gt; <span>{course.tags[0]}</span> &gt; <span>{course.title}</span>
            </div>
            <h1>{course.title}</h1>
            <p className="course-desc-large">{course.description}</p>
            
            <div className="course-meta">
              <span className="badge">Best Seller</span>
              <div className="rating">
                <span className="rating-value">{course.rating}</span>
                <Star size={16} className="star-icon" fill="currentColor" />
                <span className="reviews">({course.reviews} ratings)</span>
              </div>
              <div className="instructor-meta">Created by <strong>{course.instructor}</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="course-body">
        <div className="course-main">
          <div className="what-you-learn glass-panel">
            <h2>What you'll learn</h2>
            <ul className="learning-list">
              <li><CheckCircle size={20} className="check-icon" /> Build robust scalable applications from scratch</li>
              <li><CheckCircle size={20} className="check-icon" /> Master the fundamentals and advanced topics</li>
              <li><CheckCircle size={20} className="check-icon" /> Deploy your projects to production effortlessly</li>
              <li><CheckCircle size={20} className="check-icon" /> Create visually stunning user interfaces</li>
            </ul>
          </div>

          <div className="course-curriculum">
            <h2>Course Content</h2>
            <div className="curriculum-meta">
              <span>{course.lessons.length} sections</span> • <span>{course.lessons.length * 3} lectures</span> • <span>4h 30m total length</span>
            </div>
            
            <div className="curriculum-list glass-panel">
              {course.lessons.map((lesson, idx) => (
                <div key={lesson.id} className="lesson-item">
                  <div className="lesson-info">
                    <Video size={18} className="lesson-icon" />
                    <span className="lesson-title">{idx + 1}. {lesson.title}</span>
                  </div>
                  <span className="lesson-duration">{lesson.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Sidebar */}
        <div className="course-sidebar-wrapper">
          <div className="course-sidebar glass-panel">
            <div className="sidebar-preview">
              <img src={course.thumbnail} alt={course.title} />
              <div className="play-btn-circle"><Video size={32} /></div>
            </div>
            <div className="sidebar-content">
              <h2 className="price-tag">${course.price}</h2>
              <Link to={`/learn/${course.id}`} style={{textDecoration: 'none'}}>
                <Button variant="primary" style={{ width: '100%', marginBottom: '16px', padding: '16px' }}>
                  Enroll Now
                </Button>
              </Link>
              <Button variant="secondary" style={{ width: '100%', marginBottom: '24px' }}>
                Try for Free
              </Button>
              
              <ul className="course-includes">
                <li><Video size={16} /> 4.5 hours on-demand video</li>
                <li><FileText size={16} /> 12 downloadable resources</li>
                <li><Clock size={16} /> Full lifetime access</li>
                <li><CheckCircle size={16} /> Certificate of completion</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
