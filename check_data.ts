
import { PHONICS_DATA } from './src/data/phonicsData';
import { GAME_QUESTIONS, MISSING_LETTER_QUESTIONS } from './src/data/gameData';

const phonicsWords = new Set(PHONICS_DATA.flatMap(l => l.words.map(w => w.word.toLowerCase())));
const gameAnswers = new Set(GAME_QUESTIONS.flatMap(q => q.options.map(o => o.toLowerCase())));
const missingLetterWords = new Set(MISSING_LETTER_QUESTIONS.flatMap(q => [q.word.toLowerCase(), ...q.options.map(o => o.toLowerCase())]));

const allGameWords = new Set([...gameAnswers, ...missingLetterWords]);

const missing = [...allGameWords].filter(w => !phonicsWords.has(w) && w.length > 1);
console.log('Missing words in PHONICS_DATA:', missing);
