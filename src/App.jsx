import { useEffect, useMemo, useState } from 'react';
import { FiFilter, FiHeart, FiPlusCircle, FiRefreshCw } from 'react-icons/fi';
import ContactCard from './components/ContactCard';
import ContactForm from './components/ContactForm';
import EmptyState from './components/EmptyState';
import RemindersSidebar from './components/RemindersSidebar';
import { RELATION_TYPES } from './utils/dateUtils';

const STORAGE_KEY = 'fil-contacts';

const createContact = (data, id) => ({
  id,
  name: data.name,
  relation: data.relation,
  birthDate: data.birthDate,
  notes: data.notes,
  lastContact: data.lastContact || ''
});

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [filter, setFilter] = useState('Tout');
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setContacts(parsed);
        }
      }
    } catch (error) {
      setStorageError('Le stockage local est indisponible. Les changements seront conservés tant que la page reste ouverte.');
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch (error) {
      setStorageError('Impossible d’écrire dans le stockage local.');
    }
  }, [contacts, isHydrated]);

  const visibleContacts = useMemo(() => {
    if (filter === 'Tout') return contacts;
    return contacts.filter((contact) => contact.relation === filter);
  }, [contacts, filter]);

  const editingContact = contacts.find((contact) => contact.id === editingId) || null;
  const showForm = isFormOpen || Boolean(editingContact);

  const openForm = (contactId = null) => {
    setEditingId(contactId);
    setIsFormOpen(true);
    setSuccessMessage('');
  };

  const closeForm = () => {
    setEditingId(null);
    setIsFormOpen(false);
    setSuccessMessage('');
  };

  const handleCreate = (data) => {
    const contact = createContact(data, crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`);
    setContacts((current) => [contact, ...current]);
    setEditingId(null);
    setIsFormOpen(false);
    setSuccessMessage(`${contact.name} a été ajouté(e) et la fiche est fermée. Tu peux l’ouvrir à nouveau si tu veux ajouter quelqu’un d’autre.`);
  };

  const handleUpdate = (data) => {
    setContacts((current) => current.map((contact) => (contact.id === data.id ? { ...contact, ...data } : contact)));
    setEditingId(null);
    setIsFormOpen(false);
  };

  const handleSubmit = (data) => {
    if (data.id) {
      handleUpdate(data);
    } else {
      handleCreate(data);
    }
  };

  const handleDelete = (id) => {
    setContacts((current) => current.filter((contact) => contact.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setIsFormOpen(false);
    }
  };

  const handleSpeak = (id) => {
    setContacts((current) => current.map((contact) => (contact.id === id ? { ...contact, lastContact: new Date().toISOString() } : contact)));
  };

  const handleReset = () => {
    setContacts([]);
    setEditingId(null);
    setIsFormOpen(false);
    setSuccessMessage('');
    setFilter('Tout');
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Relations</p>
          <h1>Fil</h1>
          <p className="hero-copy">Un carnet de relations à la fois doux, utile et discret pour ne rien oublier.</p>
        </div>
        <div className="hero-badge">
          <FiHeart />
          <span>À l’écoute de vos liens</span>
        </div>
      </header>

      {storageError ? <div className="storage-warning">{storageError}</div> : null}

      <div className="layout">
        <main className="main-column">
          <section className="panel controls-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Relations</p>
                <h2>Vos personnes importantes</h2>
              </div>
              <button type="button" className="secondary-btn" onClick={handleReset}>
                <FiRefreshCw />
                Réinitialiser
              </button>
            </div>

            <div className="filter-row">
              <div className="filter-chip-group">
                <FiFilter />
                <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                  <option value="Tout">Tout</option>
                  {RELATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {successMessage ? <div className="success-banner">{successMessage}</div> : null}

            <div className="list-header">
              <h3>{visibleContacts.length} personne{visibleContacts.length > 1 ? 's' : ''}</h3>
              <button type="button" className="secondary-btn" onClick={() => openForm(null)}>
                <FiPlusCircle />
                Ajouter une personne
              </button>
            </div>

            {showForm ? <ContactForm contact={editingContact} onSubmit={handleSubmit} onCancel={closeForm} /> : null}

            {visibleContacts.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="contact-list">
                {visibleContacts.map((contact) => (
                  <ContactCard
                    key={contact.id}
                    contact={contact}
                    onEdit={() => openForm(contact.id)}
                    onDelete={handleDelete}
                    onSpeak={handleSpeak}
                  />
                ))}
              </div>
            )}
          </section>
        </main>

        <RemindersSidebar contacts={contacts} today={new Date()} />
      </div>
    </div>
  );
};

export default App;
