export const RELATION_TYPES = ['Famille', 'Ami·e', 'Collègue', 'Partenaire', 'Autre'];

export const getHeatState = (daysSinceContact) => {
  if (daysSinceContact <= 14) {
    return { label: 'Récemment', tone: 'warm', description: 'La relation est encore bien vivante.' };
  }

  if (daysSinceContact <= 45) {
    return { label: 'À garder en tête', tone: 'soft', description: 'Un petit signe ferait du bien.' };
  }

  return { label: 'À relancer', tone: 'cool', description: 'Le temps s’est écoulé sans échange.' };
};

export const getDaysSince = (dateString) => {
  if (!dateString) return null;
  const lastContact = new Date(dateString);
  const today = new Date();
  const diff = today.setHours(0, 0, 0, 0) - lastContact.setHours(0, 0, 0, 0);
  return Math.max(0, Math.floor(diff / 86400000));
};

export const getNextBirthday = (birthDate, now = new Date()) => {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  const currentYear = now.getFullYear();
  const candidate = new Date(currentYear, birth.getMonth(), birth.getDate());

  if (candidate < now) {
    candidate.setFullYear(currentYear + 1);
  }

  return {
    nextDate: candidate,
    daysUntil: Math.ceil((candidate - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000)
  };
};
