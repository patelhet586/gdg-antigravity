import { useParams, Link } from 'react-router-dom';
import { PlayCircle, Clock, BookOpen, Star, Check } from 'lucide-react';
import { mockCourses } from '../data/mockData';
import Button from '../components/Button';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const course = mockCourses.find(c => c.id === id) || mockCourses[0];

  return (
    <div className="course-detail-page">
      {/* Hero Banner Area */}
      <div className="course-hero-banner" style={{ backgroundImage: `url(${course.thumbnail})` }}>
         <div className="banner-overlay"></div>
      </div>

      {/* Main Content Overlapping Card */}
      <main className="course-main-content">
        <div className="course-header-info">
           <span className="course-category-badge">{course.tags[0]}</span>
           <h1 className="display-font">{course.title}</h1>
           <p className="course-lead-desc">{course.description}</p>
           
           <div className="course-meta-row">
              <div className="meta-item">
                 <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`} alt="" className="instructor-avatar" />
                 <span>{course.instructor}</span>
              </div>
              <div className="meta-item">
                 <Star size={16} fill="currentColor" className="meta-icon star" />
                 <span>{course.rating} ({course.reviews} reviews)</span>
              </div>
              <div className="meta-item">
                 <Clock size={16} className="meta-icon" />
                 <span>12 hours of content</span>
              </div>
           </div>
        </div>

        <div className="course-body-grid">
           <div className="course-curriculum">
              <h2 className="section-title">Curriculum</h2>
              <div className="lesson-list">
                 {course.lessons?.map((lesson, idx) => (
                    <div key={lesson.id} className="lesson-row">
                       <div className="lesson-icon-wrapper">
                         {idx === 0 ? <PlayCircle size={20} className="active-icon" /> : <BookOpen size={20} />}
                       </div>
                       <div className="lesson-details">
                          <h4>{lesson.title}</h4>
                          <span>{lesson.duration}</span>
                       </div>
                    </div>
                 ))}
                 {/* Added dummy lessons to preview the expanded list */}
                 <div className="lesson-row locked">
                    <div className="lesson-icon-wrapper"><BookOpen size={20} /></div>
                    <div className="lesson-details"><h4>Advanced Mechanics</h4><span>35:00</span></div>
                 </div>
                 <div className="lesson-row locked">
                    <div className="lesson-icon-wrapper"><BookOpen size={20} /></div>
                    <div className="lesson-details"><h4>Final Synthesis Project</h4><span>1:20:00</span></div>
                 </div>
              </div>
           </div>

           <div className="course-enroll-card">
              <div className="enroll-sticky">
                 <h2 className="price-tag">${course.price}</h2>
                 <p className="guarantee">30-Day Money-Back Guarantee</p>
                 <Link to="/player">
                    <Button variant="primary" style={{ width: '100%', marginBottom: '16px' }}>Enroll Now</Button>
                 </Link>
                 <Button variant="outline" style={{ width: '100%' }}>Add to Wishlist</Button>

                 <div className="includes-list">
                    <h4>This masterclass includes:</h4>
                    <ul>
                       <li><Check size={16}/> 12 hours on-demand video</li>
                       <li><Check size={16}/> 15 peer-reviewed assignments</li>
                       <li><Check size={16}/> Certificate of completion</li>
                       <li><Check size={16}/> Lifetime access</li>
                    </ul>
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default CourseDetail;
