import { FiStar } from 'react-icons/fi';

const EmptyState = () => (
  <div className="empty-state">
    <div className="empty-icon">
      <FiStar />
    </div>
    <h3>Commencez à tisser votre carnet de relations</h3>
    <p>Ajoutez une personne pour garder en tête ses goûts, ses anniversaires et les moments à relancer.</p>
  </div>
);

export default EmptyState;
