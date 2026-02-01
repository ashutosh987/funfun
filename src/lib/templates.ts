export interface QuizTemplate {
  id: string;
  title: string;
  emoji: string;
  forGender: 'girl' | 'boy';
  description: string;
  questions: {
    question: string;
    answer: string;
    type: 'text' | 'multiple-choice';
    options?: string[];
  }[];
}

export const quizTemplates: QuizTemplate[] = [
  // Templates for Girls
  {
    id: 'romantic-guy',
    title: 'The Romantic Guy',
    emoji: '🌹',
    forGender: 'girl',
    description: 'Sweet questions to win her heart',
    questions: [
      {
        question: 'What would be your perfect date with me?',
        answer: '',
        type: 'text',
      },
      {
        question: 'If I could take you anywhere in the world, where would you want to go?',
        answer: '',
        type: 'text',
      },
      {
        question: 'What\'s your favorite flower?',
        answer: '',
        type: 'multiple-choice',
        options: ['Roses', 'Tulips', 'Sunflowers', 'Lilies'],
      },
      {
        question: 'What\'s your love language?',
        answer: '',
        type: 'multiple-choice',
        options: ['Words of Affirmation', 'Quality Time', 'Physical Touch', 'Acts of Service', 'Receiving Gifts'],
      },
      {
        question: 'Coffee or tea?',
        answer: '',
        type: 'multiple-choice',
        options: ['Coffee', 'Tea', 'Both!', 'Neither'],
      },
    ],
  },
  {
    id: 'cute-guy',
    title: 'The Cute Admirer',
    emoji: '🐻',
    forGender: 'girl',
    description: 'Adorable questions with Bubu vibes',
    questions: [
      {
        question: 'What\'s your favorite Disney movie?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Sweet or savory snacks?',
        answer: '',
        type: 'multiple-choice',
        options: ['Sweet', 'Savory', 'Both!'],
      },
      {
        question: 'What\'s your comfort food?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Cats or dogs?',
        answer: '',
        type: 'multiple-choice',
        options: ['Cats 🐱', 'Dogs 🐶', 'Both!', 'Other pets'],
      },
      {
        question: 'What makes you smile the most?',
        answer: '',
        type: 'text',
      },
    ],
  },
  {
    id: 'flirty-guy',
    title: 'The Flirty One',
    emoji: '😏',
    forGender: 'girl',
    description: 'Playful questions to make her blush',
    questions: [
      {
        question: 'What\'s your idea of a cozy night in?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Sunrise or sunset?',
        answer: '',
        type: 'multiple-choice',
        options: ['Sunrise', 'Sunset', 'Both are beautiful'],
      },
      {
        question: 'What song always gets stuck in your head?',
        answer: '',
        type: 'text',
      },
      {
        question: 'What\'s your favorite season?',
        answer: '',
        type: 'multiple-choice',
        options: ['Spring', 'Summer', 'Fall', 'Winter'],
      },
      {
        question: 'If you could describe yourself in 3 emojis, what would they be?',
        answer: '',
        type: 'text',
      },
    ],
  },
  // Templates for Boys
  {
    id: 'sweet-girl',
    title: 'The Sweet Girl',
    emoji: '🌸',
    forGender: 'boy',
    description: 'Cute questions to know him better',
    questions: [
      {
        question: 'What\'s your favorite video game or hobby?',
        answer: '',
        type: 'text',
      },
      {
        question: 'What\'s your go-to movie genre?',
        answer: '',
        type: 'multiple-choice',
        options: ['Action', 'Comedy', 'Horror', 'Romance', 'Sci-Fi'],
      },
      {
        question: 'What\'s your favorite food?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Morning person or night owl?',
        answer: '',
        type: 'multiple-choice',
        options: ['Morning person', 'Night owl', 'Somewhere in between'],
      },
      {
        question: 'What\'s your dream car?',
        answer: '',
        type: 'text',
      },
    ],
  },
  {
    id: 'playful-girl',
    title: 'The Playful Girl',
    emoji: '🐰',
    forGender: 'boy',
    description: 'Fun questions with Dudu energy',
    questions: [
      {
        question: 'What\'s your favorite sport or activity?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Pizza toppings preference?',
        answer: '',
        type: 'multiple-choice',
        options: ['Pepperoni', 'Veggie', 'Hawaiian', 'Meat lovers', 'Just cheese'],
      },
      {
        question: 'What superpower would you choose?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Beach or mountains?',
        answer: '',
        type: 'multiple-choice',
        options: ['Beach', 'Mountains', 'Both!', 'City life'],
      },
      {
        question: 'What\'s your hidden talent?',
        answer: '',
        type: 'text',
      },
    ],
  },
  {
    id: 'romantic-girl',
    title: 'The Romantic Girl',
    emoji: '💕',
    forGender: 'boy',
    description: 'Sweet questions to capture his heart',
    questions: [
      {
        question: 'What\'s your favorite way to spend a Sunday?',
        answer: '',
        type: 'text',
      },
      {
        question: 'What type of music gets you in your feels?',
        answer: '',
        type: 'text',
      },
      {
        question: 'Introvert or extrovert?',
        answer: '',
        type: 'multiple-choice',
        options: ['Introvert', 'Extrovert', 'Ambivert'],
      },
      {
        question: 'What\'s your biggest dream?',
        answer: '',
        type: 'text',
      },
      {
        question: 'How do you like to show you care about someone?',
        answer: '',
        type: 'text',
      },
    ],
  },
];

