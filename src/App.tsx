/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  Mic, 
  ChevronLeft, 
  Volume2, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Star,
  Heart,
  Sparkles,
  Trophy,
  Cloud,
  Sun,
  Smile,
  Flower2,
  Music,
  Rocket,
  Zap,
  Ghost,
  Stars,
  Cherry,
  IceCream,
  Candy,
  Rainbow,
  Moon
} from 'lucide-react';
import { PHONICS_DATA, PhonicsLetter, PhonicsWord } from './data/phonicsData';
import { GAME_QUESTIONS, GameQuestion, MISSING_LETTER_QUESTIONS, MissingLetterQuestion } from './data/gameData';

// --- Types ---
type View = 'home' | 'alphabet' | 'alphabet-detail' | 'games' | 'game-1-menu' | 'game-1' | 'game-2-menu' | 'game-2' | 'game-meaning-menu' | 'game-meaning' | 'game-missing-letters-menu' | 'game-missing-letters' | 'game-complete' | 'speaking' | 'guide';

// --- Speech Service ---
const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    utterance.pitch = 1.3; // Extra cute pitch
    window.speechSynthesis.speak(utterance);
  }
};

// --- AI Service ---
// Moved to /api/gemini.ts for Vercel deployment

// --- Components ---

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  color?: string;
  key?: React.Key;
}

const ProgressBar = ({ current, total, color = "bg-blue-400" }: { current: number, total: number, color?: string }) => (
  <div className="w-full h-4 sm:h-6 bg-gray-100 rounded-full overflow-hidden border-2 border-white shadow-inner mb-4">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      className={`h-full ${color} rounded-full`}
    />
  </div>
);

const Card = ({ children, onClick, className = "", color = "bg-white" }: CardProps) => (
  <motion.div
    whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0], y: -8 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`cursor-pointer rounded-[40px] sm:rounded-[48px] p-4 sm:p-6 shadow-[0_12px_0_0_rgba(0,0,0,0.05)] sm:shadow-[0_16px_0_0_rgba(0,0,0,0.05)] border-4 border-white/80 ${color} ${className} relative overflow-hidden h-full flex flex-col transition-all hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] backdrop-blur-sm`}
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-white/30" />
    {children}
  </motion.div>
);

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  variant?: "primary" | "secondary" | "danger" | "success" | "speaking";
  key?: React.Key;
}

const Button = ({ children, onClick, className = "", variant = "primary" }: ButtonProps) => {
  const variants = {
    primary: "bg-gradient-to-b from-yellow-300 to-yellow-400 hover:from-yellow-200 hover:to-yellow-300 text-gray-800 shadow-[0_6px_0_0_#D1A000] sm:shadow-[0_8px_0_0_#D1A000] active:shadow-none active:translate-y-[6px] border-2 border-white/50",
    secondary: "bg-gradient-to-b from-blue-400 to-blue-500 hover:from-blue-300 hover:to-blue-400 text-white shadow-[0_6px_0_0_#1E40AF] sm:shadow-[0_8px_0_0_#1E40AF] active:shadow-none active:translate-y-[6px] border-2 border-white/30",
    danger: "bg-gradient-to-b from-red-400 to-red-500 hover:from-red-300 hover:to-red-400 text-white shadow-[0_6px_0_0_#991B1B] sm:shadow-[0_8px_0_0_#991B1B] active:shadow-none active:translate-y-[6px] border-2 border-white/30",
    success: "bg-gradient-to-b from-green-400 to-green-500 hover:from-green-300 hover:to-green-400 text-white shadow-[0_6px_0_0_#166534] sm:shadow-[0_8px_0_0_#166534] active:shadow-none active:translate-y-[6px] border-2 border-white/30",
    speaking: "bg-gradient-to-b from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white shadow-[0_6px_0_0_#581C87] sm:shadow-[0_8px_0_0_#581C87] active:shadow-none active:translate-y-[6px] border-2 border-white/30",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-6 py-3 sm:px-8 sm:py-4 rounded-3xl font-black text-lg sm:text-xl transition-all ${variants[variant]} ${className} flex items-center justify-center gap-2 uppercase tracking-wider`}
    >
      {children}
    </motion.button>
  );
};

const DecorativeBackground = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
    <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-10 left-10 text-blue-200/40"><Cloud size={120} /></motion.div>
    <motion.div animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute top-40 right-20 text-yellow-200/40"><Sun size={100} /></motion.div>
    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity }} className="absolute bottom-20 left-20 text-pink-200/40"><Heart size={80} /></motion.div>
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute bottom-40 right-40 text-purple-200/40"><Star size={60} /></motion.div>
    <motion.div animate={{ x: [0, 30, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-1/2 left-1/4 text-green-200/40"><Flower2 size={40} /></motion.div>
    <div className="bubble w-64 h-64 bg-blue-400 -top-20 -left-20" />
    <div className="bubble w-96 h-96 bg-purple-400 -bottom-32 -right-32" />
    <div className="bubble w-48 h-48 bg-yellow-400 top-1/2 -right-10" />
  </div>
);



export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedLetter, setSelectedLetter] = useState<PhonicsLetter | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameQuestions, setGameQuestions] = useState<any[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [gameQuestion, setGameQuestion] = useState<any>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [gameStartTime, setGameStartTime] = useState(0);

  const allPhonicsWords = useMemo(() => PHONICS_DATA.flatMap(l => l.words), []);
  const getPhonicsWord = (word: string) => {
    const found = allPhonicsWords.find(w => w.word.toLowerCase() === word.toLowerCase());
    if (found) return found;

    // Common mappings for Icons8 fluency icons
    const mappings: Record<string, string> = {
      'ax': 'axe',
      'ink': 'ink-bottle',
      'jet': 'fighter-jet',
      'quiz': 'test',
      'quilt': 'blanket',
      'uncle': 'man',
      'umpire': 'referee',
      'web': 'spider-web',
      'wax': 'candle',
      'zero': 'number-0',
      'six': 'number-6',
      'seven': 'number-7',
      'eight': 'number-8',
      'up': 'up',
      'down': 'down',
      'left': 'left',
      'iguana': 'lizard',
      'insect': 'bug',
      'yak': 'ox',
      'hot dog': 'hot-dog',
      'yo-yo': 'yo-yo',
      'vet': 'veterinarian',
      'nut': 'peanut',
      'olive': 'olives',
      'quiz-test': 'test',
      'blanket-quilt': 'blanket',
      'alligator': 'alligator',
      'ostrich': 'ostrich',
      'gorilla': 'gorilla',
      'burger': 'hamburger',
      'plane': 'airplane',
      'toy': 'teddy-bear',
      'letter': 'envelope',
      'park': 'forest',
      'bag': 'backpack',
      'boy': 'child-male',
      'shoe': 'shoes',
      'shop': 'store',
      'animal': 'dog',
      'coat': 'jacket',
      'light': 'light-bulb',
      'fruit': 'fruits',
      'game': 'game-controller',
      'answer': 'checkmark',
      'shampoo': 'shampoo',
      'student': 'schoolboy',
      'father': 'man',
      'brother': 'boy',
      'player': 'football-player',
      'coach': 'referee',
      'phone': 'iphone',
      'oil': 'oil-can',
      'knee': 'leg',
      'hand': 'hand',
      'ear': 'ear',
      'eye': 'eye',
      'nose': 'nose',
      'elbow': 'arm',
      'prince': 'prince',
      'princess': 'princess',
      'king': 'king',
      'queen': 'queen',
      'cap': 'baseball-cap',
      'ball': 'basketball',
      'door': 'door',
      'star': 'star',
      'moon': 'moon',
      'sun': 'sun',
      'orange': 'orange',
      'map': 'map',
      'bus': 'bus',
      'chair': 'chair',
      'frog': 'frog',
      'chicken': 'chicken',
      'spoon': 'spoon',
      'knife': 'knife',
      'cow': 'cow',
      'sheep': 'sheep',
      'baby': 'baby',
      'shirt': 'shirt',
      'school': 'school',
      'pizza': 'pizza',
      'book': 'book',
      'tent': 'tent',
      'snake': 'snake',
      'bread': 'bread',
      'flower': 'flower',
      'tree': 'tree',
      'cake': 'cake',
      'crab': 'crab',
      'pear': 'pear',
      'pencil': 'pencil',
      'whale': 'whale',
      'doctor': 'doctor',
      'rain': 'rain',
      'nurse': 'nurse',
      'guitar': 'guitar',
      'piano': 'piano',
      'rope': 'rope',
      'clock': 'clock',
      'basket': 'basket',
      'boat': 'boat',
      'ship': 'ship'
    };

    const iconName = mappings[word.toLowerCase()] || word.toLowerCase().replace(/\s+/g, '-');
    return { 
      word, 
      image: `https://images.weserv.nl/?url=img.icons8.com/fluency/400/${iconName}.png` 
    };
  };
  
  // Speaking state
  const [isListening, setIsListening] = useState(false);
  const [speakingFeedback, setSpeakingFeedback] = useState<string | null>(null);
  const [speakingScore, setSpeakingScore] = useState<number | null>(null);
  const [speakingWord, setSpeakingWord] = useState<PhonicsWord | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        setIsListening(false);
        await evaluateSpeaking(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        setSpeakingFeedback("I didn't hear you. Try again! 🎤");
      };
    }
  }, []);

  const evaluateSpeaking = async (transcript: string) => {
    if (!speakingWord) return;
    
    setSpeakingFeedback("Thinking... ✨");
    setSpeakingScore(null);
    
    try {
      const prompt = `You are a friendly preschool English teacher. A child just tried to say the word "${speakingWord.word}". They said something that sounded like "${transcript}". 
      Evaluate their pronunciation and provide feedback and a score.`;

      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to call Gemini API');
      }

      const result = await response.json();
      const responseText = result.text || "";
      let data = { feedback: "Wow! You are doing great! 🌟", score: 5 };
      
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.error("JSON Parse Error", e);
      }

      setSpeakingFeedback(data.feedback);
      setSpeakingScore(data.score);
      speak(data.feedback);
      
      if (data.score >= 4) {
        setGameScore(prev => prev + 10);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setSpeakingFeedback("Great job! You are a superstar! 🌟");
      setSpeakingScore(5);
      speak("Great job! You are a superstar!");
    }
  };

  const startListening = () => {
    if (!recognitionRef.current) {
      setSpeakingFeedback("Speech recognition not supported in this browser. 😢");
      return;
    }
    setSpeakingFeedback(null);
    setIsListening(true);
    recognitionRef.current.start();
  };

// --- Navigation Helpers ---
  const shuffle = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const goTo = (view: View) => {
    setCurrentView(view);
    setFeedback(null);
    setSpeakingFeedback(null);
    setSpeakingScore(null);
  };

  const goBack = () => {
    if (currentView === 'alphabet-detail') goTo('alphabet');
    else if (currentView === 'game-1-menu' || currentView === 'game-2-menu' || currentView === 'game-meaning-menu' || currentView === 'game-missing-letters-menu') goTo('games');
    else if (currentView === 'game-1') goTo('game-1-menu');
    else if (currentView === 'game-2') goTo('game-2-menu');
    else if (currentView === 'game-meaning') goTo('game-meaning-menu');
    else if (currentView === 'game-missing-letters') goTo('game-missing-letters-menu');
    else if (currentView === 'guide') goTo('home');
    else goTo('home');
  };

  // --- Game Logic ---
  const generateGame1 = (letter?: string, isNewSession = false) => {
    const targetLetter = letter || selectedLetter?.letter;
    if (!targetLetter) return;

    let questions = gameQuestions;
    let index = currentQuestionIndex;

    if (isNewSession) {
      const letterData = PHONICS_DATA.find(l => l.letter === targetLetter);
      if (!letterData) return;

      // Use all 4 words from the letter, repeated twice for 8 questions
      const baseWords = shuffle(letterData.words);
      const sessionQuestions = shuffle([...baseWords, ...baseWords]).map(w => ({
        answer: w.word,
        audio: w.word
      }));
      questions = sessionQuestions;

      setGameQuestions(questions);
      setGameScore(0);
      setGameStartTime(Date.now());
      index = 0;
      setCurrentQuestionIndex(0);
    }

    if (index >= questions.length) {
      goTo('game-complete');
      return;
    }

    const randomQ = questions[index];
    const correctWord = getPhonicsWord(randomQ.answer);
    
    const allWords = PHONICS_DATA.flatMap(l => l.words);
    const distractors = shuffle(allWords.filter(w => w.word.toLowerCase() !== randomQ.answer.toLowerCase())).slice(0, 2);
    const options = shuffle([correctWord, ...distractors]);
    
    setGameQuestion({ 
      correctWord, 
      options,
      audio: randomQ.answer 
    });
    setFeedback(null);
    speak(randomQ.answer);
  };

  const generateGame2 = (letter?: string, isNewSession = false) => {
    const targetLetter = letter || selectedLetter?.letter;
    if (!targetLetter) return;

    let questions = gameQuestions;
    let index = currentQuestionIndex;

    if (isNewSession) {
      const letterData = PHONICS_DATA.find(l => l.letter === targetLetter);
      if (!letterData) return;

      // Use all 4 words from the letter, repeated twice for 8 questions
      const baseWords = shuffle(letterData.words);
      const sessionQuestions = shuffle([...baseWords, ...baseWords]).map(w => ({
        answer: w.word,
        audio: w.word
      }));
      questions = sessionQuestions;

      setGameQuestions(questions);
      setGameScore(0);
      setGameStartTime(Date.now());
      index = 0;
      setCurrentQuestionIndex(0);
    }

    if (index >= questions.length) {
      goTo('game-complete');
      return;
    }

    const randomQ = questions[index];
    const correctWord = getPhonicsWord(randomQ.answer);
    const displayLetter = targetLetter.toUpperCase();

    const allWords = PHONICS_DATA.flatMap(l => l.words);
    const distractors = shuffle(allWords.filter(w => !w.word.toLowerCase().startsWith(targetLetter.toLowerCase()))).slice(0, 2);
    const options = shuffle([correctWord, ...distractors]);

    setGameQuestion({ 
      letter: displayLetter, 
      correctWord, 
      options,
      audio: randomQ.answer
    });
    setFeedback(null);
    speak(displayLetter);
  };

  const generateMeaningGame = (letter?: string, isNewSession = false) => {
    const targetLetter = letter || selectedLetter?.letter;
    if (!targetLetter) return;

    let questions = gameQuestions;
    let index = currentQuestionIndex;

    if (isNewSession) {
      const letterData = PHONICS_DATA.find(l => l.letter === targetLetter);
      if (!letterData) return;

      const baseWords = shuffle(letterData.words);
      const sessionQuestions = shuffle([...baseWords, ...baseWords]);
      questions = sessionQuestions;

      setGameQuestions(questions);
      setGameScore(0);
      setGameStartTime(Date.now());
      index = 0;
      setCurrentQuestionIndex(0);
    }

    if (index >= questions.length) {
      goTo('game-complete');
      return;
    }

    const correctWord = questions[index];
    const allWords = PHONICS_DATA.flatMap(l => l.words);
    const distractors = shuffle(allWords.filter(w => w.meaning !== correctWord.meaning)).slice(0, 3);
    const options = shuffle([correctWord.meaning, ...distractors.map(d => d.meaning)]);

    setGameQuestion({ 
      correctWord, 
      options,
      question: correctWord.word
    });
    setFeedback(null);
    speak(correctWord.word);
  };

  const generateMissingLettersGame = (letter?: string, isNewSession = false) => {
    const targetLetter = letter || selectedLetter?.letter;
    if (!targetLetter) return;

    let questions = gameQuestions;
    let index = currentQuestionIndex;

    if (isNewSession) {
      const letterData = PHONICS_DATA.find(l => l.letter === targetLetter);
      if (!letterData) return;

      // Generate 8 missing letter questions (2 for each of the 4 words)
      const baseWords = [...letterData.words, ...letterData.words];
      const sessionQuestions = shuffle(baseWords).map(w => {
        const word = w.word;
        // Pick a random index to hide, but prefer the first letter or a vowel
        const vowels = ['a', 'e', 'i', 'o', 'u'];
        let hideIdx = 0;
        const vowelIndices = word.split('').map((char, i) => vowels.includes(char.toLowerCase()) ? i : -1).filter(i => i !== -1);
        
        if (vowelIndices.length > 0) {
          hideIdx = vowelIndices[Math.floor(Math.random() * vowelIndices.length)];
        } else {
          hideIdx = Math.floor(Math.random() * word.length);
        }

        const answer = word[hideIdx].toLowerCase();
        const question = word.substring(0, hideIdx) + '_' + word.substring(hideIdx + 1);
        
        // Generate options
        const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
        const distractors = shuffle(alphabet.filter(l => l !== answer)).slice(0, 2);
        const options = shuffle([answer, ...distractors]);

        return {
          word,
          question,
          answer,
          options
        };
      });
      
      questions = sessionQuestions;

      setGameQuestions(questions);
      setGameScore(0);
      setGameStartTime(Date.now());
      index = 0;
      setCurrentQuestionIndex(0);
    }

    if (index >= questions.length) {
      goTo('game-complete');
      return;
    }

    const randomQ = questions[index];
    setGameQuestion(randomQ);
    setFeedback(null);
    speak("Fill in the missing letter!");
  };

  useEffect(() => {
    if (currentView === 'game-1') generateGame1(undefined, true);
    if (currentView === 'game-2') generateGame2(undefined, true);
    if (currentView === 'game-meaning') generateMeaningGame(undefined, true);
    if (currentView === 'game-missing-letters') generateMissingLettersGame(undefined, true);
    if (currentView === 'speaking' && !speakingWord) {
      setSpeakingWord(PHONICS_DATA[0].words[0]);
    }
  }, [currentView]);

  const handleAnswer = (answer: string) => {
    const isCorrect = currentView === 'game-missing-letters' 
      ? answer === gameQuestion.answer 
      : currentView === 'game-meaning'
      ? answer === gameQuestion.correctWord.meaning
      : answer === gameQuestion.correctWord.word;

    if (isCorrect) {
      setFeedback('correct');
      setGameScore(s => s + 1);
      speak("Great job!");
      
      setTimeout(() => {
        const nextIndex = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIndex);
        
        if (nextIndex >= gameQuestions.length) {
          goTo('game-complete');
          speak("You finished the game! Great job!");
        } else {
          if (currentView === 'game-1') generateGame1();
          else if (currentView === 'game-2') generateGame2();
          else if (currentView === 'game-meaning') generateMeaningGame();
          else generateMissingLettersGame();
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      speak("Try again!");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  // --- Views ---

  const HomeView = () => (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12 pt-4 sm:pt-8 relative">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-block bg-white/80 backdrop-blur-sm px-6 py-2 rounded-full border-2 border-blue-100 shadow-sm mb-6"
        >
          <span className="text-blue-500 font-black tracking-wide uppercase text-sm sm:text-base flex items-center gap-2">
            <Sparkles size={18} className="text-yellow-400" />
            Welcome to Phonics Fun!
            <Sparkles size={18} className="text-yellow-400" />
          </span>
        </motion.div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-gray-800 tracking-tight mb-4 leading-tight text-shadow-cute">
          What do you want to <br />
          <span className="text-[#4D96FF] relative">
            learn
            <motion.div 
              animate={{ width: ["0%", "100%"] }} 
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-2 left-0 h-2 bg-yellow-300 rounded-full -z-10" 
            />
          </span> today?
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 p-4 sm:p-6 md:p-8">
        <Card color="bg-[#FFD93D]" onClick={() => goTo('alphabet')} className="flex flex-col items-center justify-center min-h-[240px]">
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }} 
            transition={{ repeat: Infinity, duration: 3 }}
            className="bg-white/40 p-6 rounded-[32px] mb-4 shadow-inner"
          >
            <BookOpen size={64} className="text-white" />
          </motion.div>
          <span className="text-2xl sm:text-3xl font-black text-white uppercase tracking-widest drop-shadow-md">ABC</span>
          <p className="text-white/80 font-bold mt-2 uppercase text-sm">Learn Letters</p>
        </Card>
        <Card color="bg-[#6BCB77]" onClick={() => goTo('games')} className="flex flex-col items-center justify-center min-h-[240px]">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="bg-white/40 p-6 rounded-[32px] mb-4 shadow-inner"
          >
            <Gamepad2 size={64} className="text-white" />
          </motion.div>
          <span className="text-2xl sm:text-3xl font-black text-white uppercase tracking-widest drop-shadow-md">Play</span>
          <p className="text-white/80 font-bold mt-2 uppercase text-sm">Fun Games</p>
        </Card>
        <Card color="bg-[#4D96FF]" onClick={() => goTo('speaking')} className="flex flex-col items-center justify-center min-h-[240px]">
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="bg-white/40 p-6 rounded-[32px] mb-4 shadow-inner"
          >
            <Mic size={64} className="text-white" />
          </motion.div>
          <span className="text-2xl sm:text-3xl font-black text-white uppercase tracking-widest drop-shadow-md">Speak</span>
          <p className="text-white/80 font-bold mt-2 uppercase text-sm">AI Teacher</p>
        </Card>
        <Card color="bg-[#A084DC]" onClick={() => goTo('guide')} className="flex flex-col items-center justify-center min-h-[240px]">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="bg-white/40 p-6 rounded-[32px] mb-4 shadow-inner"
          >
            <Sparkles size={64} className="text-white" />
          </motion.div>
          <span className="text-2xl sm:text-3xl font-black text-white uppercase tracking-widest drop-shadow-md">Guide</span>
          <p className="text-white/80 font-bold mt-2 uppercase text-sm">How to Play</p>
        </Card>
      </div>
    </div>
  );

  const AlphabetView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <ProgressBar current={PHONICS_DATA.length} total={PHONICS_DATA.length} color="bg-blue-400" />
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-5xl font-black text-[#4D96FF] uppercase tracking-tight mb-2 text-shadow-cute">The Alphabet</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-400 uppercase">Tap a letter to start learning! 🚀</p>
      </div>
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.03 }
          }
        }}
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 sm:gap-4 md:gap-6"
      >
        {PHONICS_DATA.map((item) => (
          <motion.div
            key={item.letter}
            variants={{
              hidden: { y: 20, opacity: 0, scale: 0.5 },
              visible: { y: 0, opacity: 1, scale: 1 }
            }}
          >
            <Card 
              color="bg-white" 
              className="flex items-center justify-center aspect-square p-1 sm:p-2 border-dashed border-4 border-blue-100 hover:border-blue-400"
              onClick={() => {
                setSelectedLetter(item);
                goTo('alphabet-detail');
                speak(item.letter);
              }}
            >
              <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#4D96FF] drop-shadow-sm">{item.letter}</span>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );

  const AlphabetDetailView = () => {
    if (!selectedLetter) return null;

    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 sm:mb-12 gap-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-[40px] flex items-center justify-center border-8 border-blue-100 shadow-xl">
              <span className="text-5xl sm:text-7xl font-black text-[#4D96FF]">{selectedLetter.letter}</span>
            </div>
            <div>
              <h2 className="text-3xl sm:text-5xl font-black text-gray-800 uppercase tracking-tight text-shadow-cute">Letter {selectedLetter.letter}</h2>
              <p className="text-lg sm:text-xl font-bold text-blue-400 uppercase tracking-widest">Vocabulary Words</p>
            </div>
          </div>
          <Button onClick={() => speak(`Words starting with ${selectedLetter.letter}`)} variant="secondary" className="w-full sm:w-auto">
            <Volume2 size={24} /> Listen All
          </Button>
        </div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          {selectedLetter.words.map((w) => (
            <motion.div
              key={w.word}
              variants={{
                hidden: { scale: 0.8, opacity: 0, y: 20 },
                visible: { scale: 1, opacity: 1, y: 0 }
              }}
            >
              <Card color="bg-white" className="flex flex-col items-center group p-6 justify-center min-h-[180px] border-8 border-blue-50 hover:border-blue-200" onClick={() => speak(w.word)}>
                <span className={`font-black capitalize text-gray-700 group-hover:text-blue-500 transition-colors uppercase text-center whitespace-nowrap overflow-hidden text-ellipsis w-full mb-1 
                  ${w.word.length > 12 ? 'text-sm sm:text-base md:text-lg' : 
                    w.word.length > 8 ? 'text-base sm:text-lg md:text-xl' : 
                    'text-lg sm:text-xl md:text-2xl lg:text-3xl'}`}>
                  {w.word} {w.emoji && <span className="ml-1">{w.emoji}</span>}
                </span>
                <span className="text-xs sm:text-sm font-bold text-gray-400 font-mono text-center whitespace-nowrap overflow-hidden text-ellipsis w-full mb-1 tracking-widest">{w.ipa}</span>
                <div className="bg-blue-50 px-4 py-1 rounded-full mt-2">
                  <span className="text-xs sm:text-sm font-black text-blue-500 text-center uppercase">{w.meaning}</span>
                </div>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Volume2 size={24} className="text-blue-400" />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  };

  const GamesView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-5xl font-black text-[#6BCB77] uppercase tracking-tight mb-2 text-shadow-cute">Fun Games</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-400 uppercase">Play and learn at the same time! 🎮</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <Card color="bg-[#FF8B13]" onClick={() => goTo('game-1-menu')} className="flex flex-col items-center text-center p-8">
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="bg-white/30 p-6 rounded-[40px] mb-6 shadow-inner">
            <Volume2 size={64} className="text-white" />
          </motion.div>
          <h3 className="text-2xl font-black text-white uppercase mb-2">Listen & Pick</h3>
          <p className="text-white/80 font-bold text-sm uppercase">Hear the word, find the word!</p>
        </Card>
        <Card color="bg-[#A084DC]" onClick={() => goTo('game-2-menu')} className="flex flex-col items-center text-center p-8">
          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="bg-white/30 p-6 rounded-[40px] mb-6 shadow-inner">
            <Star size={64} className="text-white" />
          </motion.div>
          <h3 className="text-2xl font-black text-white uppercase mb-2">Letter Match</h3>
          <p className="text-white/80 font-bold text-sm uppercase">Match letters to words!</p>
        </Card>
        <Card color="bg-[#6BCB77]" onClick={() => goTo('game-missing-letters-menu')} className="flex flex-col items-center text-center p-8">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="bg-white/30 p-6 rounded-[40px] mb-6 shadow-inner">
            <Sparkles size={64} className="text-white" />
          </motion.div>
          <h3 className="text-2xl font-black text-white uppercase mb-2">Missing Letters</h3>
          <p className="text-white/80 font-bold text-sm uppercase">Fill in the blanks!</p>
        </Card>
        <Card color="bg-[#FF4D4D]" onClick={() => goTo('game-meaning-menu')} className="flex flex-col items-center text-center p-8">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }} className="bg-white/30 p-6 rounded-[40px] mb-6 shadow-inner">
            <BookOpen size={64} className="text-white" />
          </motion.div>
          <h3 className="text-2xl font-black text-white uppercase mb-2">Choose Meaning</h3>
          <p className="text-white/80 font-bold text-sm uppercase">Pick the right meaning!</p>
        </Card>
      </div>
    </div>
  );

  const Game1View = () => {
    if (!gameQuestion) return null;
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto">
        <ProgressBar current={(currentQuestionIndex % gameQuestions.length) + 1} total={gameQuestions.length} color="bg-orange-400" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FF8B13] uppercase">Listen & Pick!</h2>
            <p className="text-gray-400 font-bold uppercase text-sm sm:text-base">Question {(currentQuestionIndex % gameQuestions.length) + 1} / {gameQuestions.length}</p>
          </div>
          <div className="bg-orange-100 px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-orange-600 font-black text-lg sm:text-xl md:text-2xl border-4 border-orange-200 uppercase">
            Score: {gameScore}
          </div>
        </div>
        
        <div className="flex justify-center mb-8 sm:mb-12 md:mb-16">
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Button onClick={() => speak(gameQuestion.audio)} variant="primary" className="p-6 sm:p-8 md:p-12 rounded-full border-4 sm:border-8 border-white shadow-xl">
              <Volume2 size={48} className="sm:hidden" />
              <Volume2 size={64} className="hidden sm:block md:hidden" />
              <Volume2 size={80} className="hidden md:block" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {gameQuestion.options.map((w: PhonicsWord, idx: number) => (
            <Card 
              key={idx} 
              color="bg-white" 
              onClick={() => handleAnswer(w.word)}
              className={`relative overflow-hidden border-4 sm:border-8 flex flex-col items-center justify-center min-h-[220px] p-4 ${feedback === 'correct' && w.word === gameQuestion.correctWord.word ? 'border-green-400' : 'border-transparent'}`}
            >
              <p className="text-center text-xl sm:text-2xl md:text-3xl font-black uppercase text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis w-full">
                {w.word} {w.emoji && <span className="ml-1">{w.emoji}</span>}
              </p>
              {feedback === 'correct' && w.word === gameQuestion.correctWord.word && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 bg-green-400/30 flex items-center justify-center">
                  <CheckCircle2 size={48} className="text-green-600 sm:hidden" />
                  <CheckCircle2 size={64} className="text-green-600 hidden sm:block md:hidden" />
                  <CheckCircle2 size={80} className="text-green-600 hidden md:block" />
                </motion.div>
              )}
              {feedback === 'wrong' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-red-400/20 flex items-center justify-center">
                  <XCircle size={48} className="text-red-600 opacity-50 sm:hidden" />
                  <XCircle size={64} className="text-red-600 opacity-50 hidden sm:block md:hidden" />
                  <XCircle size={80} className="text-red-600 opacity-50 hidden md:block" />
                </motion.div>
              )}
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const Game2View = () => {
    if (!gameQuestion) return null;
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-3xl mx-auto">
        <ProgressBar current={(currentQuestionIndex % gameQuestions.length) + 1} total={gameQuestions.length} color="bg-purple-400" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#A084DC] uppercase">Letter Match!</h2>
            <p className="text-gray-400 font-bold uppercase text-sm sm:text-base">Question {(currentQuestionIndex % gameQuestions.length) + 1} / {gameQuestions.length}</p>
          </div>
          <div className="bg-purple-100 px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-purple-600 font-black text-lg sm:text-xl md:text-2xl border-4 border-purple-200 uppercase">
            Score: {gameScore}
          </div>
        </div>

        <div className="flex flex-col items-center mb-8 sm:mb-12 md:mb-16">
          <motion.span 
            animate={{ y: [0, -20, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-[6rem] sm:text-[8rem] md:text-[10rem] lg:text-[12rem] font-black text-[#A084DC] drop-shadow-2xl leading-none uppercase"
          >
            {gameQuestion.letter}
          </motion.span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
          {gameQuestion.options.map((w: PhonicsWord, idx: number) => (
            <Card 
              key={idx} 
              color="bg-white" 
              onClick={() => handleAnswer(w.word)}
              className={`flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 border-4 sm:border-8 ${feedback === 'correct' && w.word === gameQuestion.correctWord.word ? 'border-green-400' : 'border-transparent'}`}
            >
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black capitalize text-gray-700 uppercase text-center whitespace-nowrap overflow-hidden text-ellipsis w-full">
                {w.word} {w.emoji && <span className="ml-1">{w.emoji}</span>}
              </span>
              {feedback === 'correct' && w.word === gameQuestion.correctWord.word && (
                <div className="ml-4">
                  <CheckCircle2 size={32} className="text-green-500 sm:hidden" />
                  <CheckCircle2 size={48} className="text-green-500 hidden sm:block md:hidden" />
                  <CheckCircle2 size={64} className="text-green-500 hidden md:block" />
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const Game1MenuView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-5xl font-black text-[#FF8B13] uppercase tracking-tight mb-2">Listen & Pick</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-500 text-balance uppercase">Choose a letter to start the game! 🎧</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 sm:gap-4 md:gap-6">
        {PHONICS_DATA.map((item) => (
          <Card 
            key={item.letter}
            color="bg-white" 
            className="flex items-center justify-center aspect-square p-1 sm:p-2 border-dashed border-2 sm:border-4 border-orange-200"
            onClick={() => {
              setSelectedLetter(item);
              goTo('game-1');
              speak(`Listen and pick for ${item.letter}`);
            }}
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#FF8B13] uppercase">{item.letter}</span>
          </Card>
        ))}
      </div>
    </div>
  );

  const Game2MenuView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-5xl font-black text-[#A084DC] uppercase tracking-tight mb-2">Letter Match</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-500 text-balance uppercase">Choose a letter to start the game! ✨</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 sm:gap-4 md:gap-6">
        {PHONICS_DATA.map((item) => (
          <Card 
            key={item.letter}
            color="bg-white" 
            className="flex items-center justify-center aspect-square p-1 sm:p-2 border-dashed border-2 sm:border-4 border-purple-200"
            onClick={() => {
              setSelectedLetter(item);
              goTo('game-2');
              speak(`Letter match for ${item.letter}`);
            }}
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#A084DC] uppercase">{item.letter}</span>
          </Card>
        ))}
      </div>
    </div>
  );

  const MeaningMenuView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-5xl font-black text-[#FF4D4D] uppercase tracking-tight mb-2">Choose Meaning</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-500 text-balance uppercase">Choose a letter to start the game! 📖</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 sm:gap-4 md:gap-6">
        {PHONICS_DATA.map((item) => (
          <Card 
            key={item.letter}
            color="bg-white" 
            className="flex items-center justify-center aspect-square p-1 sm:p-2 border-dashed border-2 sm:border-4 border-red-200"
            onClick={() => {
              setSelectedLetter(item);
              goTo('game-meaning');
              speak(`Choose meaning for ${item.letter}`);
            }}
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#FF4D4D] uppercase">{item.letter}</span>
          </Card>
        ))}
      </div>
    </div>
  );

  const MeaningGameView = () => {
    if (!gameQuestion) return null;
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-3xl mx-auto">
        <ProgressBar current={(currentQuestionIndex % gameQuestions.length) + 1} total={gameQuestions.length} color="bg-red-400" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FF4D4D] uppercase">Choose Meaning!</h2>
            <p className="text-gray-400 font-bold uppercase text-sm sm:text-base">Question {(currentQuestionIndex % gameQuestions.length) + 1} / {gameQuestions.length}</p>
          </div>
          <div className="bg-red-100 px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-red-600 font-black text-lg sm:text-xl md:text-2xl border-4 border-red-200 uppercase">
            Score: {gameScore}
          </div>
        </div>

        <div className="flex flex-col items-center mb-8 sm:mb-12 md:mb-16">
          <Card color="bg-white" className="p-6 sm:p-10 md:p-14 border-4 sm:border-8 border-red-100 flex flex-col items-center w-full max-w-md justify-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black capitalize text-gray-800 text-center tracking-tight uppercase whitespace-nowrap overflow-hidden text-ellipsis w-full">
              {gameQuestion.question}
            </h3>
            <Button onClick={() => speak(gameQuestion.question)} variant="secondary" className="mt-6 p-4 rounded-full">
              <Volume2 size={32} />
            </Button>
          </Card>
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-500 mt-4 sm:mt-6 uppercase text-center">What does this word mean?</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {gameQuestion.options.map((opt: string, idx: number) => (
            <Button 
              key={idx} 
              variant={feedback === 'correct' && opt === gameQuestion.correctWord.meaning ? 'success' : feedback === 'wrong' ? 'danger' : 'primary'}
              onClick={() => handleAnswer(opt)}
              className="py-3 sm:py-4 md:py-6 text-lg sm:text-xl md:text-2xl uppercase font-black px-4 text-balance leading-tight"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    );
  };

  const MissingLettersMenuView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-5xl font-black text-[#6BCB77] uppercase tracking-tight mb-2">Missing Letters</h2>
        <p className="text-lg sm:text-xl font-bold text-gray-500 text-balance uppercase">Choose a letter to start the game! 🔤</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 sm:gap-4 md:gap-6">
        {PHONICS_DATA.map((item) => (
          <Card 
            key={item.letter}
            color="bg-white" 
            className="flex items-center justify-center aspect-square p-1 sm:p-2 border-dashed border-2 sm:border-4 border-green-200"
            onClick={() => {
              setSelectedLetter(item);
              goTo('game-missing-letters');
              speak(`Missing letters for ${item.letter}`);
            }}
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#6BCB77] uppercase">{item.letter}</span>
          </Card>
        ))}
      </div>
    </div>
  );

  const MissingLettersGameView = () => {
    if (!gameQuestion) return null;
    const wordData = getPhonicsWord(gameQuestion.word);
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-3xl mx-auto">
        <ProgressBar current={(currentQuestionIndex % gameQuestions.length) + 1} total={gameQuestions.length} color="bg-green-400" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-10 md:mb-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#6BCB77] uppercase">Missing Letters!</h2>
            <p className="text-gray-400 font-bold uppercase text-sm sm:text-base">Question {(currentQuestionIndex % gameQuestions.length) + 1} / {gameQuestions.length}</p>
          </div>
          <div className="bg-green-100 px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-green-600 font-black text-lg sm:text-xl md:text-2xl border-4 border-green-200 uppercase">
            Score: {gameScore}
          </div>
        </div>

        <div className="flex flex-col items-center mb-8 sm:mb-10 md:mb-12">
          <Card color="bg-white" className="p-6 sm:p-10 md:p-14 border-4 sm:border-8 border-green-100 flex flex-col items-center w-full max-w-lg justify-center overflow-x-auto">
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black capitalize text-gray-800 text-center tracking-normal uppercase flex flex-nowrap items-center justify-center gap-1 sm:gap-2">
              {gameQuestion.question.split('').map((char: string, i: number) => (
                <span key={i} className={`inline-flex items-center justify-center shrink-0 ${char === '_' ? 'w-10 h-14 sm:w-14 sm:h-18 md:w-16 md:h-20 bg-green-50 border-4 border-dashed border-green-300 rounded-xl text-transparent' : ''}`}>
                  {char === '_' ? '?' : char}
                </span>
              ))}
            </h3>
          </Card>
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-500 mt-4 sm:mt-6 uppercase text-center">Find the missing letter!</p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {shuffle(gameQuestion.options).map((opt: string, idx: number) => (
            <Button 
              key={idx} 
              variant={feedback === 'correct' && opt === gameQuestion.answer ? 'success' : feedback === 'wrong' ? 'danger' : 'primary'}
              onClick={() => handleAnswer(opt)}
              className="py-3 sm:py-4 md:py-6 text-2xl sm:text-3xl md:text-4xl uppercase font-black"
            >
              {opt}
            </Button>
          ))}
        </div>
      </div>
    );
  };

  const GameCompleteView = () => (
    <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[40px] p-8 sm:p-12 shadow-2xl border-4 border-yellow-100"
      >
        <div className="flex justify-center mb-6">
          <div className="bg-yellow-100 p-6 rounded-full">
            <Trophy size={80} className="text-yellow-500" />
          </div>
        </div>
        <h2 className="text-4xl sm:text-5xl font-black text-gray-800 mb-4 uppercase">Well Done!</h2>
        <p className="text-xl sm:text-2xl font-bold text-gray-500 mb-8 uppercase">You finished all {gameQuestions.length} questions!</p>
        
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-green-50 p-6 rounded-3xl border-2 border-green-100">
            <p className="text-green-600 font-black text-3xl sm:text-4xl">{gameScore}</p>
            <p className="text-green-400 font-bold text-sm uppercase">Correct</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-100">
            <p className="text-blue-600 font-black text-3xl sm:text-4xl">
              {Math.floor((Date.now() - gameStartTime) / 1000)}s
            </p>
            <p className="text-blue-400 font-bold text-sm uppercase">Time</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button onClick={() => goTo('games')} variant="primary" className="w-full">
            Play More Games
          </Button>
          <Button onClick={() => goTo('home')} variant="secondary" className="w-full">
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );

  const SpeakingView = () => {
    const allWords = useMemo(() => PHONICS_DATA.flatMap(l => l.words), []);
    const currentWordIndex = useMemo(() => speakingWord ? allWords.findIndex(w => w.word === speakingWord.word) : -1, [speakingWord, allWords]);
    
    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto flex flex-col items-center">
        <ProgressBar current={currentWordIndex + 1} total={allWords.length} color="bg-purple-400" />
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-purple-600 mb-2 uppercase tracking-tight text-shadow-cute">AI Teacher</h2>
          <p className="text-lg sm:text-xl font-bold text-gray-400 uppercase">Repeat after me to earn points! 🎤</p>
        </div>

        <AnimatePresence mode="wait">
          {speakingWord && (
            <motion.div
              key={speakingWord.word}
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="w-full mb-8 sm:mb-12 relative flex flex-col items-center"
            >
              <div className="absolute -inset-10 bg-purple-100/50 rounded-full blur-3xl -z-10" />
              <Card color="bg-white" className="flex flex-col items-center p-8 sm:p-12 md:p-16 border-8 border-purple-50 justify-center min-h-[240px] w-full max-w-lg" onClick={() => speak(speakingWord.word)}>
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="mb-6">
                  <h3 className="text-4xl sm:text-6xl md:text-7xl font-black capitalize text-gray-800 tracking-tight uppercase text-center">{speakingWord.word} {speakingWord.emoji}</h3>
                </motion.div>
                <p className="text-2xl sm:text-3xl font-bold text-purple-400 font-mono mb-8 sm:mb-12 text-center tracking-widest">{speakingWord.ipa}</p>
                <div className="flex gap-6 sm:gap-8">
                  <Button onClick={(e) => { e.stopPropagation(); speak(speakingWord.word); }} variant="secondary" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-xl">
                    <Volume2 size={40} />
                  </Button>
                  <Button 
                    onClick={(e) => { e.stopPropagation(); startListening(); }} 
                    variant="speaking" 
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-xl relative ${isListening ? 'animate-pulse' : ''}`}
                  >
                    <Mic size={40} />
                    {isListening && (
                      <motion.div 
                        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }} 
                        transition={{ repeat: Infinity, duration: 1.2 }}
                        className="absolute inset-0 bg-purple-400 rounded-full -z-10"
                      />
                    )}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {speakingFeedback && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-[32px] shadow-xl border-4 border-purple-100 text-center mb-10 sm:mb-16 w-full"
          >
            {speakingScore && (
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={32} 
                    className={i < speakingScore ? "text-yellow-400 fill-yellow-400" : "text-gray-200"} 
                  />
                ))}
              </div>
            )}
            <p className="text-xl sm:text-2xl font-black text-purple-600 leading-relaxed drop-shadow-sm uppercase">{speakingFeedback}</p>
          </motion.div>
        )}

        <div className="w-full">
          <p className="text-gray-400 font-black uppercase tracking-widest text-sm mb-4 ml-2">Pick a word to practice:</p>
          <div className="flex gap-3 sm:gap-4 overflow-x-auto w-full pb-6 no-scrollbar snap-x">
            {allWords.map((w) => (
              <motion.button 
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                key={w.word}
                onClick={() => {
                  setSpeakingWord(w);
                  setSpeakingFeedback(null);
                  setSpeakingScore(null);
                  speak(w.word);
                }}
                className={`flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-[32px] border-4 transition-all snap-center bg-white flex flex-col items-center justify-center p-2 ${speakingWord?.word === w.word ? 'border-purple-500 scale-110 shadow-xl' : 'border-gray-100 shadow-sm hover:border-purple-200'}`}
              >
                <span className="text-xs sm:text-sm font-black uppercase text-gray-700 truncate w-full text-center">
                  {w.word} {w.emoji}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const GuideView = () => {
    const steps = [
      {
        title: "Learn ABCs",
        desc: "Tap letters to hear their sounds and see fun words!",
        icon: <BookOpen size={32} className="md:w-12 md:h-12" />,
        color: "bg-[#FFD93D]"
      },
      {
        title: "Play Games",
        desc: "Test your skills with fun listening and matching games!",
        icon: <Gamepad2 size={32} className="md:w-12 md:h-12" />,
        color: "bg-[#6BCB77]"
      },
      {
        title: "Speak with AI",
        desc: "Repeat words and get feedback from your AI Teacher!",
        icon: <Mic size={32} className="md:w-12 md:h-12" />,
        color: "bg-[#4D96FF]"
      }
    ];

    return (
      <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#A084DC] mb-2 sm:mb-4 uppercase tracking-tight">How to Play</h2>
          <p className="text-lg sm:text-xl font-bold text-gray-500 text-balance">Follow these steps to become a Phonics Star! ⭐</p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6">
                <div className={`${step.color} p-3 sm:p-4 rounded-2xl sm:rounded-3xl text-white shadow-lg shrink-0`}>
                  {step.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-gray-800 truncate">{step.title}</h3>
                  <p className="text-base sm:text-lg font-bold text-gray-500 leading-tight">{step.desc}</p>
                </div>
                <div className="shrink-0 bg-gray-100 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-black text-gray-400 text-sm sm:text-base">
                  {idx + 1}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 flex justify-center">
          <Button onClick={() => goTo('home')} variant="primary" className="w-full sm:w-auto px-8 sm:px-12">
            Got it! Let's Go!
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] font-sans text-gray-900 relative overflow-hidden bg-pattern">
      <DecorativeBackground />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl p-4 sm:p-6 sticky top-0 z-50 flex items-center justify-between shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] border-b-4 border-yellow-100">
        <div className="flex items-center gap-3 sm:gap-4">
          {currentView !== 'home' && (
            <motion.button
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={goBack}
              className="p-2 sm:p-3 bg-white rounded-2xl text-blue-500 shadow-[0_4px_0_0_#DBEAFE] border-2 border-blue-50 hover:bg-blue-50 transition-all"
            >
              <ArrowLeft size={24} className="sm:hidden" />
              <ArrowLeft size={32} className="hidden sm:block" />
            </motion.button>
          )}
          <h1 className="text-2xl sm:text-4xl font-black text-[#4D96FF] tracking-tighter flex items-center gap-2 drop-shadow-sm text-shadow-cute">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Sparkles className="text-yellow-400 sm:hidden" size={24} />
              <Sparkles className="text-yellow-400 hidden sm:block" size={32} />
            </motion.div>
            Phonics Fun
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-white/90 px-3 py-1 sm:px-6 sm:py-2 rounded-full flex items-center gap-2 border-4 border-yellow-200 shadow-lg"
          >
            <Trophy className="text-yellow-500 sm:hidden" size={20} />
            <Trophy className="text-yellow-500 hidden sm:block" size={24} />
            <span className="text-yellow-600 font-black text-lg sm:text-xl">{gameScore}</span>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 md:px-8 pb-12 max-w-7xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
          >
            {currentView === 'home' && <HomeView />}
            {currentView === 'alphabet' && <AlphabetView />}
            {currentView === 'alphabet-detail' && <AlphabetDetailView />}
            {currentView === 'games' && <GamesView />}
            {currentView === 'game-1-menu' && <Game1MenuView />}
            {currentView === 'game-1' && <Game1View />}
            {currentView === 'game-2-menu' && <Game2MenuView />}
            {currentView === 'game-2' && <Game2View />}
            {currentView === 'game-meaning-menu' && <MeaningMenuView />}
            {currentView === 'game-meaning' && <MeaningGameView />}
            {currentView === 'game-missing-letters-menu' && <MissingLettersMenuView />}
            {currentView === 'game-missing-letters' && <MissingLettersGameView />}
            {currentView === 'game-complete' && <GameCompleteView />}
            {currentView === 'speaking' && <SpeakingView />}
            {currentView === 'guide' && <GuideView />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

