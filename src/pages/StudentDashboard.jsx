import { PlayCircle, Award, Clock, Settings, GraduationCap } from 'lucide-react';
import Progress from '../components/Progress';
import Button from '../components/Button';
import './StudentDashboard.css';

const StudentDashboard = () => {
  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <h2 className="sidebar-title">Learning Space</h2>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active"><PlayCircle size={18}/> My Courses</a>
          <a href="#" className="nav-item"><Award size={18}/> Certificates</a>
          <a href="#" className="nav-item"><Clock size={18}/> Study History</a>
          <a href="#" className="nav-item"><Settings size={18}/> Settings</a>
        </nav>
        
        <div className="upgrade-card">
           <GraduationCap size={24} className="upgrade-icon" />
           <h4>Upgrade to Pro</h4>
           <p>Access 500+ premium editorial courses and peer reviews.</p>
           <Button variant="primary" style={{width: '100%', marginTop: '16px'}}>View Plans</Button>
        </div>
      </aside>
      
      <main className="dashboard-main">
        <header className="dashboard-header">
           <h1 className="display-font">Welcome back, Scholar.</h1>
           <p className="dashboard-subtitle">Pick up where you left off and continue your pursuit of knowledge.</p>
        </header>

        <section className="dashboard-section">
           <div className="active-course-card">
              <div className="active-course-content">
                 <span className="section-kicker">IN PROGRESS</span>
                 <h3>Mastering Decentralized Intelligence</h3>
                 <p className="module-info">Module 4: Cognitive Core Layout</p>
                 <div className="progress-container">
                    <Progress value={64} label="Course Progress" />
                    <p className="progress-hint">You're 64% through this course. Finish the module to unlock your midterm project.</p>
                 </div>
                 <div className="active-course-actions">
                    <Button variant="primary">Resume Course</Button>
                    <Button variant="outline">View Syllabus</Button>
                 </div>
              </div>
              <div className="active-course-image">
                 <img src="/assets/course_cyber.png" alt="Course" />
              </div>
           </div>
        </section>

        <div className="dashboard-grid">
           <section className="dashboard-section goal-section">
              <span className="section-kicker">WEEKLY FOCUS</span>
              <h3>Your Learning Goal</h3>
              <p>You've studied for <strong>8.5 hours</strong> this week. You're just 2 hours away from your personal goal.</p>
              <div className="goal-progress">
                 <Progress value={8.5} total={10.5} />
              </div>
           </section>

           <section className="dashboard-section cert-section">
              <span className="section-kicker">ACHIEVEMENTS</span>
              <h3>3 Certificates Earned</h3>
              <div className="cert-card">
                 <Award size={32} className="cert-icon" />
                 <div>
                    <h4>Editorial Design Principles</h4>
                    <p>Awarded March 2026</p>
                 </div>
              </div>
              <a href="#" className="view-all-link">View all certificates &rarr;</a>
           </section>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
