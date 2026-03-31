import './Input.css';

const Input = ({ label, type = "text", placeholder, value, onChange, icon: Icon }) => {
  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <div className="input-container">
        {Icon && <Icon size={18} className="input-icon" />}
        <input 
          type={type} 
          className="ghost-input" 
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default Input;
