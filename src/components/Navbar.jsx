import { Link } from 'react-router-dom';
import { Search, Bell, ShoppingCart, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logo-text">
          The Academic Editorial
        </Link>
      </div>

      <div className="navbar-links hidden-mobile">
        <Link to="/categories">Categories</Link>
        <Link to="/learning">My Learning</Link>
        <Link to="/teach">Teach</Link>
        <Link to="/resources">Resources</Link>
      </div>

      <div className="navbar-search hidden-mobile">
        <div className="search-bar">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search for anything..." />
        </div>
      </div>

      <div className="navbar-actions">
        <button className="icon-button"><Bell size={18} /></button>
        <button className="icon-button"><ShoppingCart size={18} /></button>
        <button className="icon-button profile-btn"><User size={18} /></button>
      </div>
    </nav>
  );
};

export default Navbar;
