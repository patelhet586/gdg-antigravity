import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { mockCourses } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import Input from '../components/Input';
import Button from '../components/Button';
import './CourseCatalog.css';

const CourseCatalog = () => {
  return (
    <div className="catalog-page">
      <header className="catalog-header">
         <div className="header-content">
           <span className="section-kicker">CURATION & EXPERTISE</span>
           <h1 className="display-font catalog-title">The Academic Database</h1>
           <p className="catalog-subtitle">Explore a meticulously curated selection of editorial and academic courses designed for the next generation of thought leaders.</p>
         </div>
      </header>

      <div className="catalog-container">
         <aside className="catalog-sidebar">
            <div className="sidebar-section">
               <h3 className="filter-heading">Search</h3>
               <Input icon={Search} placeholder="Keywords, fields..." />
            </div>

            <div className="sidebar-section">
               <h3 className="filter-heading">Disciplines</h3>
               <div className="filter-options">
                  <label className="filter-label"><input type="checkbox" /> Engineering</label>
                  <label className="filter-label"><input type="checkbox" /> Business & Strategy</label>
                  <label className="filter-label"><input type="checkbox" /> Leadership</label>
                  <label className="filter-label"><input type="checkbox" /> Fine Arts & Design</label>
                  <label className="filter-label"><input type="checkbox" /> Philosophy</label>
               </div>
            </div>

            <div className="sidebar-section">
               <h3 className="filter-heading">Format</h3>
               <div className="filter-options">
                  <label className="filter-label"><input type="checkbox" /> Masterclass</label>
                  <label className="filter-label"><input type="checkbox" /> Workshop series</label>
                  <label className="filter-label"><input type="checkbox" /> Live Seminar</label>
               </div>
            </div>

            <Button variant="primary" style={{ width: '100%', marginTop: 'auto' }}>Apply Filters</Button>
         </aside>

         <main className="catalog-main">
            <div className="catalog-toolbar">
               <span className="results-count">Showing {mockCourses.length} results</span>
               <div className="toolbar-actions">
                  <Button variant="outline"><SlidersHorizontal size={16} /> Sort by: Relevance</Button>
               </div>
            </div>
            
            <div className="catalog-grid">
               {mockCourses.map((course) => (
                 <CourseCard key={course.id} course={course} />
               ))}
               {mockCourses.map((course) => (
                 <CourseCard key={course.id + 'dup'} course={course} />
               ))}
            </div>
         </main>
      </div>
    </div>
  );
};

export default CourseCatalog;
