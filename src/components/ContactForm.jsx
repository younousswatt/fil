import { useEffect, useState } from 'react';
import { FiCheck, FiPlusCircle } from 'react-icons/fi';
import { RELATION_TYPES } from '../utils/dateUtils';

const emptyForm = {
  name: '',
  relation: 'Ami·e',
  birthDate: '',
  notes: ''
};

const ContactForm = ({ contact, onSubmit, onCancel }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name || '',
        relation: contact.relation || 'Ami·e',
        birthDate: contact.birthDate || '',
        notes: contact.notes || ''
      });
    } else {
      setForm(emptyForm);
    }
  }, [contact]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    onSubmit({ ...contact, ...form, name: form.name.trim(), notes: form.notes.trim() });
  };

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{contact ? 'Éditer' : 'Nouvelle personne'}</p>
          <h2>{contact ? 'Modifier une relation' : 'Ajouter quelqu’un à garder près de soi'}</h2>
        </div>
        <div className="pill">{contact ? 'Mise à jour' : 'Nouveau'}</div>
      </div>

      <label>
        Nom
        <input name="name" value={form.name} onChange={handleChange} placeholder="Prénom ou nom" required />
      </label>

      <label>
        Relation
        <select name="relation" value={form.relation} onChange={handleChange}>
          {RELATION_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label>
        Date de naissance
        <input type="date" name="birthDate" value={form.birthDate} onChange={handleChange} />
      </label>

      <label>
        Notes
        <textarea name="notes" value={form.notes} onChange={handleChange} rows="4" placeholder="Goûts, allergies, sujets de conversation, souvenirs…" />
      </label>

      <div className="actions-row">
        <button type="submit" className="primary-btn">
          <FiCheck />
          {contact ? 'Enregistrer' : 'Ajouter'}
        </button>
        {contact ? (
          <button type="button" className="secondary-btn" onClick={onCancel}>
            Annuler
          </button>
        ) : (
          <button type="button" className="secondary-btn" onClick={() => setForm(emptyForm)}>
            <FiPlusCircle />
            Effacer
          </button>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
