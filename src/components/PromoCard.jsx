import { GraduationCap } from 'lucide-react';
import Button from './Button';
import './PromoCard.css';

const PromoCard = () => {
  return (
    <div className="promo-card">
      <div className="promo-icon">
        <GraduationCap size={24} color="white" />
      </div>
      <h3>Join 200,000+<br/>Lifelong Scholars</h3>
      <p>Unlock the entire library of 500+ masterclasses with our Annual LEARNIFY PASS.</p>
      <div className="promo-action">
        <Button variant="secondary" style={{ width: '100%' }}>Get Full Access</Button>
      </div>
    </div>
  );
};

export default PromoCard;
