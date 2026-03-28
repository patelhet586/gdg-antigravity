import './CategoryCard.css';

const CategoryCard = ({ icon: Icon, title }) => {
  return (
    <div className="category-card">
      <div className="cat-icon-wrapper">
        <Icon size={20} />
      </div>
      <span className="cat-title">{title}</span>
    </div>
  );
};

export default CategoryCard;
