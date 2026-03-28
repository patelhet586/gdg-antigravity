import { PenTool, Code, Briefcase, Camera, Megaphone, Music, Check } from 'lucide-react';
import { mockCourses, heroContent } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import CategoryCard from '../components/CategoryCard';
import PromoCard from '../components/PromoCard';
import Button from '../components/Button';
import './Home.css';

const categories = [
  { icon: PenTool, title: 'Design' },
  { icon: Code, title: 'Development' },
  { icon: Briefcase, title: 'Business' },
  { icon: Camera, title: 'Photography' },
  { icon: Megaphone, title: 'Marketing' },
  { icon: Music, title: 'Music' }
];

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-left">
          <span className="hero-badge">GRAND INTRODUCING</span>
          <h1 className="hero-title">
            Refine Your <br />
            <span className="hero-italic">Intellect.</span>
          </h1>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
          <div className="hero-actions">
            <Button variant="primary">Browse the Atelier</Button>
            <Button variant="outline">Become an Instructor</Button>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-spotlight-card">
            <img src={heroContent.background} alt="Weekly Spotlight" className="spotlight-image" />
            <div className="spotlight-info">
               <span className="spotlight-badge">WEEKLY SPOTLIGHT</span>
               <h3>The Architecture of Modern Strategy</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="categories-section">
        <div className="section-header">
           <div className="header-titles">
             <span className="section-kicker">DISCIPLINES</span>
             <h2>Explore by Category</h2>
           </div>
           <a href="#" className="view-all-link">View all 24 Categories &rarr;</a>
        </div>
        <div className="category-grid">
           {categories.map((cat, idx) => (
             <CategoryCard key={idx} icon={cat.icon} title={cat.title} />
           ))}
        </div>
      </section>

      {/* Curated Collections Section (Bento Grid) */}
      <section className="collections-section">
        <div className="section-title-centered">
          <span className="section-kicker">RECOMMENDED FOR YOU</span>
          <h2>Curated Collections</h2>
          <p>Exceptional knowledge hand-picked for the ambitious professional.</p>
        </div>
        
        <div className="bento-grid">
           <div className="bento-featured">
             <CourseCard course={mockCourses[0]} featured={true} />
           </div>
           <div className="bento-side-top">
             <CourseCard course={mockCourses[1]} />
           </div>
           <div className="bento-bottom-split">
             <CourseCard course={mockCourses[2]} />
             <CourseCard course={mockCourses[3]} />
           </div>
           <div className="bento-promo">
             <PromoCard />
           </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="value-prop-section">
         <div className="value-left">
            <div className="video-placeholder">
               <div className="play-triangle"></div>
               <div className="live-badge">
                 <span className="red-dot"></span> LIVE MASTERCLASS
                 <p className="live-title">Architecting with Typography</p>
                 <div className="attendee-avatars">
                   <div className="av"></div><div className="av"></div><div className="av"></div>
                   <span>+400 others</span>
                 </div>
               </div>
            </div>
         </div>
         <div className="value-right">
            <span className="section-kicker">THE EXPERIENCE</span>
            <h2>Beyond the Screen.</h2>
            <p className="value-desc">Our platform is engineered for deep focus. No ads, no distractions, only high-fidelity educational content designed to respect your time and intellectual curiosity.</p>
            
            <ul className="value-features">
               <li><Check size={18} className="check-icon" /> 4K Cinematic Production Quality</li>
               <li><Check size={18} className="check-icon" /> Exclusive Peer Learning Circles</li>
               <li><Check size={18} className="check-icon" /> Direct Access to Faculty Experts</li>
            </ul>
         </div>
      </section>
    </div>
  );
};

export default Home;
