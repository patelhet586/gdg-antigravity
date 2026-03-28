import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import './CourseCard.css';

const CourseCard = ({ course, featured = false }) => {
  return (
    <div className={`course-card ${featured ? 'featured-card' : ''}`}>
      <Link to={`/course/${course.id}`} className="course-card-link">
        <div className="course-thumbnail">
          <img src={course.thumbnail} alt={course.title} />
          {featured && <div className="featured-overlay-title">{course.tags[0].replace('_', ' ')}</div>}
        </div>
        
        <div className="course-content">
          <div className="card-top-meta">
             <span className="card-badge">{course.tags[0]}</span>
             {featured && (
                <div className="rating">
                  <Star size={12} fill="currentColor" /> {course.reviews} reviews
                </div>
             )}
          </div>
          <h3 className="course-title">{course.title}</h3>
          <p className="course-desc">{course.description}</p>
          
          <div className="course-footer">
            <div className="instructor-info">
               <div className="instructor-avatar">
                 <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`} alt="" />
               </div>
               <span>{course.instructor || 'Instructor'}</span>
            </div>
            <span className="course-price">${course.price}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
