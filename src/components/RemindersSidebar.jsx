import { FiCalendar, FiClock, FiMail } from 'react-icons/fi';
import { getNextBirthday } from '../utils/dateUtils';

const RemindersSidebar = ({ contacts, today }) => {
  const upcomingBirthdays = contacts
    .map((contact) => ({ ...contact, birthday: getNextBirthday(contact.birthDate, today) }))
    .filter((contact) => contact.birthday)
    .sort((a, b) => a.birthday.daysUntil - b.birthday.daysUntil)
    .slice(0, 5);

  const toRelance = contacts
    .filter((contact) => {
      const daysSince = contact.lastContact ? Math.floor((today - new Date(contact.lastContact)) / 86400000) : 999;
      return daysSince >= 45;
    })
    .sort((a, b) => {
      const aDays = a.lastContact ? Math.floor((today - new Date(a.lastContact)) / 86400000) : 999;
      const bDays = b.lastContact ? Math.floor((today - new Date(b.lastContact)) / 86400000) : 999;
      return bDays - aDays;
    });

  return (
    <aside className="reminders-sidebar">
      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Rappels</p>
            <h2>Ce qui mérite une attention</h2>
          </div>
        </div>

        <section className="reminder-section">
          <div className="section-title">
            <FiCalendar />
            <h3>Anniversaires à venir</h3>
          </div>
          {upcomingBirthdays.length === 0 ? (
            <p className="muted">Aucun anniversaire dans les prochaines semaines.</p>
          ) : (
            <ul className="reminder-list">
              {upcomingBirthdays.map((contact) => (
                <li key={contact.id}>
                  <strong>{contact.name}</strong>
                  <span>{contact.birthday.daysUntil} jours · {contact.birthday.nextDate.toLocaleDateString('fr-FR', { month: 'long', day: 'numeric' })}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="reminder-section">
          <div className="section-title">
            <FiMail />
            <h3>À relancer</h3>
          </div>
          {toRelance.length === 0 ? (
            <p className="muted">Tout va bien, les conversations restent régulières.</p>
          ) : (
            <ul className="reminder-list">
              {toRelance.map((contact) => {
                const daysSince = contact.lastContact ? Math.floor((today - new Date(contact.lastContact)) / 86400000) : 999;
                return (
                  <li key={contact.id}>
                    <strong>{contact.name}</strong>
                    <span>Il y a {daysSince} jours</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </aside>
  );
};

export default RemindersSidebar;
