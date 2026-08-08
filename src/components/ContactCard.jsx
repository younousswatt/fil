import { FiCalendar, FiClock, FiEdit2, FiPhoneCall, FiTrash2 } from 'react-icons/fi';
import { getDaysSince, getHeatState } from '../utils/dateUtils';

const ContactCard = ({ contact, onEdit, onDelete, onSpeak }) => {
  const daysSinceContact = getDaysSince(contact.lastContact);
  const heat = getHeatState(daysSinceContact ?? 999);

  return (
    <article className="contact-card">
      <div className="contact-top">
        <div>
          <p className="eyebrow">{contact.relation}</p>
          <h3>{contact.name}</h3>
        </div>
        <div className={`heat-pill ${heat.tone}`}>
          <span className="heat-dot" />
          {heat.label}
        </div>
      </div>

      <p className="contact-description">{heat.description}</p>

      <div className="meta-row">
        <div className="meta-pill">
          <FiClock />
          {daysSinceContact === null ? 'Pas encore de contact' : `${daysSinceContact} jours depuis le dernier échange`}
        </div>
        {contact.birthDate ? (
          <div className="meta-pill">
            <FiCalendar />
            {contact.birthDate}
          </div>
        ) : null}
      </div>

      {contact.notes ? <p className="notes-block">{contact.notes}</p> : null}

      <div className="card-actions">
        <button type="button" className="secondary-btn" onClick={() => onSpeak(contact.id)}>
          <FiPhoneCall />
          On s’est parlé
        </button>
        <button type="button" className="icon-btn" onClick={() => onEdit(contact)}>
          <FiEdit2 />
        </button>
        <button type="button" className="icon-btn danger" onClick={() => onDelete(contact.id)}>
          <FiTrash2 />
        </button>
      </div>
    </article>
  );
};

export default ContactCard;
