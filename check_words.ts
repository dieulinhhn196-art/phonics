
import { PHONICS_DATA } from './src/data/phonicsData';
import { GAME_QUESTIONS, MISSING_LETTER_QUESTIONS } from './src/data/gameData';

const allWords = new Set(PHONICS_DATA.flatMap(l => l.words.map(w => w.word)));

const missingInGame = GAME_QUESTIONS.filter(q => !allWords.has(q.answer));
const missingInMissing = MISSING_LETTER_QUESTIONS.filter(q => !allWords.has(q.word));

console.log('Missing in PHONICS_DATA from GAME_QUESTIONS:', missingInGame.map(q => q.answer));
console.log('Missing in PHONICS_DATA from MISSING_LETTER_QUESTIONS:', missingInMissing.map(q => q.word));
