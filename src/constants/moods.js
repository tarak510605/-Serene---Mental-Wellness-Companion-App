export const moods = [
  {
    id: 'calm',
    emoji: '💙',
    label: 'Calm',
    color: '#A8C7E8',
    description: 'Peaceful and relaxed',
  },
  {
    id: 'happy',
    emoji: '😊',
    label: 'Happy',
    color: '#C8D5B9',
    description: 'Joyful and content',
  },
  {
    id: 'anxious',
    emoji: '😰',
    label: 'Anxious',
    color: '#F7E7A8',
    description: 'Worried or nervous',
  },
  {
    id: 'stressed',
    emoji: '😓',
    label: 'Stressed',
    color: '#F4B8A8',
    description: 'Overwhelmed or tense',
  },
  {
    id: 'sad',
    emoji: '😢',
    label: 'Sad',
    color: '#8F9EB0',
    description: 'Down or melancholic',
  },
  {
    id: 'grateful',
    emoji: '🙏',
    label: 'Grateful',
    color: '#F9D4C8',
    description: 'Thankful and appreciative',
  },
];

export const getMoodById = (id) => {
  return moods.find(mood => mood.id === id);
};

export const getMoodEmoji = (id) => {
  const mood = getMoodById(id);
  return mood ? mood.emoji : '😊';
};

export const getMoodColor = (id) => {
  const mood = getMoodById(id);
  return mood ? mood.color : '#C8D5B9';
};
