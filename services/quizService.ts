import { Question, QuizMode } from '../types';

const rawQuestions: Partial<Question>[] = [
  // --- ZONE 1: TO BE (10) ---
  { id: 'z1-1', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'My fluffy cat ______ sleeping on the sofa right now.', answer: 'is' },
  { id: 'z1-2', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'We ______ very excited about the party last night!', answer: 'were' },
  { id: 'z1-3', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'I ______ a student at this school.', answer: 'am' },
  { id: 'z1-4', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'She ______ sad yesterday because she lost her toy.', answer: 'was' },
  { id: 'z1-5', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'They ______ lived in this house for ten years.', answer: 'have' },
  { id: 'z1-6', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'The sky ______ blue and beautiful today.', answer: 'is' },
  { id: 'z1-7', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'John and Sarah ______ cooking dinner at the moment.', answer: 'are' },
  { id: 'z1-8', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'It ______ raining heavily when I woke up.', answer: 'was' },
  { id: 'z1-9', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'He ______ sick all week, so he didn\'t go to school.', answer: 'has been' },
  { id: 'z1-10', zone: 'Zone 1', type: 'FILL_IN', displayPrompt: 'You ______ my best friend!', answer: 'are' },

  // --- ZONE 2: ACTION VS OBJECT (10) ---
  { id: 'z2-1', zone: 'Zone 2', type: 'MATCHING', prompt: 'Her favorite hobby is ______', answer: 'drawing', options: ['draw', 'drawing', 'drawed', 'draws'] },
  { id: 'z2-2', zone: 'Zone 2', type: 'MATCHING', prompt: 'She bought a beautiful ______ at the market.', answer: 'drawing', options: ['draw', 'drawing', 'drawed', 'draws'] },
  { id: 'z2-3', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: '______ (Swimming / Swim) is good for your health.', answer: 'Swimming' },
  { id: 'z2-4', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'We went for a quick ______ (swim / swimming) in the pool.', answer: 'swim' },
  { id: 'z2-5', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'Stop ______ (talk / talking) so loud!', answer: 'talking' },
  { id: 'z2-6', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'We had a serious ______ (talk / talking) about the future.', answer: 'talk' },
  { id: 'z2-7', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'I love ______ (read / reading) mystery books.', answer: 'reading' },
  { id: 'z2-8', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'Can you pass me that ______ (read / reading)?', answer: 'reading' },
  { id: 'z2-9', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: '______ (Cook / Cooking) is difficult but fun.', answer: 'Cooking' },
  { id: 'z2-10', zone: 'Zone 2', type: 'FILL_IN', displayPrompt: 'He is a professional ______ (cook / cooking).', answer: 'cook' },

  // --- ZONE 3: TO BE CONSTRUCTOR (10) ---
  { id: 'z3-1', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Adjective: The movies ______ very scary! (were/are)', answer: 'were' },
  { id: 'z3-2', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Passive: The car ______ washed by my dad every Sunday.', answer: 'is' },
  { id: 'z3-3', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Continuous: Look! The baby ______ walking!', answer: 'is' },
  { id: 'z3-4', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Noun: She ______ a talented singer.', answer: 'is' },
  { id: 'z3-5', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Adjective: They ______ hurtful with their words yesterday.', answer: 'were' },
  { id: 'z3-6', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Passive: The cake ______ eaten by the dog!', answer: 'was' },
  { id: 'z3-7', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Continuous: We ______ watching TV when the phone rang.', answer: 'were' },
  { id: 'z3-8', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Noun: I ______ a doctor.', answer: 'am' },
  { id: 'z3-9', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Passive: The homework must ______ done by 5 PM.', answer: 'be' },
  { id: 'z3-10', zone: 'Zone 3', type: 'FILL_IN', displayPrompt: 'Adjective: Her smile ______ beautiful.', answer: 'is' },

  // --- ZONE 4: FEELINGS & EMOTIONS (10) ---
  { id: 'z4-1', zone: 'Zone 4', type: 'MATCHING', prompt: 'I was so ______ during the class.', answer: 'bored', options: ['bored', 'boring'] },
  { id: 'z4-2', zone: 'Zone 4', type: 'MATCHING', prompt: 'The class was very ______.', answer: 'boring', options: ['bored', 'boring'] },
  { id: 'z4-3', zone: 'Zone 4', type: 'MATCHING', prompt: 'She is ______ in history.', answer: 'interested', options: ['interested', 'interesting'] },
  { id: 'z4-4', zone: 'Zone 4', type: 'MATCHING', prompt: 'This book is very ______.', answer: 'interesting', options: ['interested', 'interesting'] },
  { id: 'z4-5', zone: 'Zone 4', type: 'MATCHING', prompt: 'We were ______ about the trip.', answer: 'excited', options: ['excited', 'exciting'] },
  { id: 'z4-6', zone: 'Zone 4', type: 'MATCHING', prompt: 'The rollercoaster was ______!', answer: 'terrifying', options: ['terrified', 'terrifying'] },
  { id: 'z4-7', zone: 'Zone 4', type: 'MATCHING', prompt: 'He was ______ after the long run.', answer: 'tired', options: ['tired', 'tiring'] },
  { id: 'z4-8', zone: 'Zone 4', type: 'MATCHING', prompt: 'My job is very ______.', answer: 'tiring', options: ['tired', 'tiring'] },
  { id: 'z4-9', zone: 'Zone 4', type: 'MATCHING', prompt: 'I was ______ by the gift.', answer: 'surprised', options: ['surprised', 'surprising'] },
  { id: 'z4-10', zone: 'Zone 4', type: 'MATCHING', prompt: 'The news was ______.', answer: 'shocking', options: ['shocked', 'shocking'] },

  // --- ZONE 5: ARTICLES & WH-WORDS (10) ---
  { id: 'z5-1', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: 'She is ______ smart student.', answer: 'a' },
  { id: 'z5-2', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: 'I saw ______ elephant at the zoo.', answer: 'an' },
  { id: 'z5-3', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ sun is very hot today.', answer: 'The' },
  { id: 'z5-4', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: 'I want to go to ______ Paris. (X)', answer: 'X' },
  { id: 'z5-5', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: 'He is eating ______ apple.', answer: 'an' },
  { id: 'z5-6', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ is your birthday?', answer: 'When' },
  { id: 'z5-7', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ color do you like: Red or Blue?', answer: 'Which' },
  { id: 'z5-8', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ is that tall man?', answer: 'Who' },
  { id: 'z5-9', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ are my keys?', answer: 'Where' },
  { id: 'z5-10', zone: 'Zone 5', type: 'FILL_IN', displayPrompt: '______ are you doing right now?', answer: 'What' },

  // --- ZONE 7: MODALS REARRANGE (5) ---
  { id: 'r1', zone: 'Zone 7', type: 'REARRANGE', prompt: 'swim can she', answer: 'she can swim' },
  { id: 'r2', zone: 'Zone 7', type: 'REARRANGE', prompt: 'hard study must you', answer: 'you must study hard' },
  { id: 'r3', zone: 'Zone 7', type: 'REARRANGE', prompt: 'now home should we go', answer: 'we should go home now' },
  { id: 'r4', zone: 'Zone 7', type: 'REARRANGE', prompt: 'later rain might it', answer: 'it might rain later' },
  { id: 'r5', zone: 'Zone 7', type: 'REARRANGE', prompt: 'you help could he', answer: 'he could help you' },

  // --- ZONE 8A: POSSESSIVES MATCHING (20 pairs mapped to 10 questions) ---
  { id: 'pos1', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is my cat. → This cat is ______.', answer: 'mine' },
  { id: 'pos2', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is your pen. → This pen is ______.', answer: 'yours' },
  { id: 'pos3', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is his car. → This car is ______.', answer: 'his' },
  { id: 'pos4', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is her bag. → This bag is ______.', answer: 'hers' },
  { id: 'pos5', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is our house. → This house is ______.', answer: 'ours' },
  { id: 'pos6', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'This is their dog. → This dog is ______.', answer: 'theirs' },
  { id: 'pos7', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'That is my phone. → That phone is ______.', answer: 'mine' },
  { id: 'pos8', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'That is your seat. → That seat is ______.', answer: 'yours' },
  { id: 'pos9', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'It is our victory. → This victory is ______.', answer: 'ours' },
  { id: 'pos10', zone: 'Zone 8A', type: 'FILL_IN', displayPrompt: 'That is my idea. → That idea is ______.', answer: 'mine' },

  // --- ZONE 8B: "MAKE" STRUCTURE (5) ---
  { id: 'mk1', zone: 'Zone 8B', type: 'FILL_IN', displayPrompt: 'The sad movie made me ______ (cry / to cry).', answer: 'cry' },
  { id: 'mk2', zone: 'Zone 8B', type: 'FILL_IN', displayPrompt: 'She made him ______ (clean / cleaned) the room.', answer: 'clean' },
  { id: 'mk3', zone: 'Zone 8B', type: 'FILL_IN', displayPrompt: 'The clown made the children ______ (happy / happiness).', answer: 'happy' },
  { id: 'mk4', zone: 'Zone 8B', type: 'FILL_IN', displayPrompt: 'Don\'t make me ______ (angry / anger).', answer: 'angry' },
  { id: 'mk5', zone: 'Zone 8B', type: 'FILL_IN', displayPrompt: 'Please make him ______ (go / to go).', answer: 'go' },

  // --- ZONE 8C: AGREEMENT (10) ---
  { id: 'ag1', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I am hungry." → "So ______ I."', answer: 'am' },
  { id: 'ag2', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I was tired." → "So ______ I."', answer: 'was' },
  { id: 'ag3', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I like pizza." → "So ______ I."', answer: 'do' },
  { id: 'ag4', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I went to the beach." → "So ______ I."', answer: 'did' },
  { id: 'ag5', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I can swim." → "So ______ I."', answer: 'can' },
  { id: 'ag6', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I have finished." → "So ______ I."', answer: 'have' },
  { id: 'ag7', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I will go." → "So ______ I."', answer: 'will' },
  { id: 'ag8', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I should study." → "So ______ I."', answer: 'should' },
  { id: 'ag9', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I play soccer." → "So ______ I."', answer: 'do' },
  { id: 'ag10', zone: 'Zone 8C', type: 'FILL_IN', displayPrompt: '"I watched the movie." → "So ______ I."', answer: 'did' },

  // --- ZONE 6A: IRREGULAR VERBS - MATCHING (1-15) ---
  { id: 'v-match-1', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BE', answer: 'was/were', options: ['was/were', 'been', 'am', 'is'] },
  { id: 'v-match-2', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BECOME', answer: 'became', options: ['became', 'become', 'becomes', 'becoming'] },
  { id: 'v-match-3', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BEGIN', answer: 'began', options: ['began', 'begun', 'begins', 'beginning'] },
  { id: 'v-match-4', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BREAK', answer: 'broke', options: ['broke', 'broken', 'breaking', 'breaks'] },
  { id: 'v-match-5', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BRING', answer: 'brought', options: ['brought', 'bringed', 'brang', 'bringing'] },
  { id: 'v-match-6', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BUILD', answer: 'built', options: ['built', 'builded', 'builds', 'building'] },
  { id: 'v-match-7', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: BUY', answer: 'bought', options: ['bought', 'buyed', 'buying', 'buys'] },
  { id: 'v-match-8', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: CATCH', answer: 'caught', options: ['caught', 'catched', 'catches', 'catching'] },
  { id: 'v-match-9', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: CHOOSE', answer: 'chose', options: ['chose', 'chosen', 'choosed', 'choosing'] },
  { id: 'v-match-10', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: COME', answer: 'came', options: ['came', 'come', 'comes', 'coming'] },
  { id: 'v-match-11', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: DO', answer: 'did', options: ['did', 'done', 'doing', 'does'] },
  { id: 'v-match-12', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: DRAW', answer: 'drew', options: ['drew', 'drawn', 'draws', 'drawing'] },
  { id: 'v-match-13', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: DRINK', answer: 'drank', options: ['drank', 'drunk', 'drinking', 'drinks'] },
  { id: 'v-match-14', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: DRIVE', answer: 'drove', options: ['drove', 'driven', 'driving', 'drives'] },
  { id: 'v-match-15', zone: 'Zone 6', type: 'MATCHING', prompt: 'Past of: EAT', answer: 'ate', options: ['ate', 'eaten', 'eating', 'eats'] },

  // --- ZONE 6B: IRREGULAR VERBS - FILL IN (16-30) ---
  { id: 'v-fill-16', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The autumn leaves ______ (fall) from the tree.', answer: 'fell' },
  { id: 'v-fill-17', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'I ______ (feel) very tired after the run yesterday.', answer: 'felt' },
  { id: 'v-fill-18', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The brave soldier ______ (fight) for his country.', answer: 'fought' },
  { id: 'v-fill-19', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'Look! I ______ (find) a dollar on the street!', answer: 'found' },
  { id: 'v-fill-20', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The bird ______ (fly) away when I got close.', answer: 'flew' },
  { id: 'v-fill-21', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'Oh no, I ______ (forget) to bring my keys.', answer: 'forgot' },
  { id: 'v-fill-22', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'She ______ (get) a perfect score on the test.', answer: 'got' },
  { id: 'v-fill-23', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'My grandma ______ (give) me this necklace.', answer: 'gave' },
  { id: 'v-fill-24', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'We ______ (go) to the beach last summer.', answer: 'went' },
  { id: 'v-fill-25', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The small puppy ______ (grow) into a big dog.', answer: 'grew' },
  { id: 'v-fill-26', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'They ______ (have) a great time at the party.', answer: 'had' },
  { id: 'v-fill-27', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'I ______ (hear) a strange noise downstairs.', answer: 'heard' },
  { id: 'v-fill-28', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The cat ______ (hide) under the sofa.', answer: 'hid' },
  { id: 'v-fill-29', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'The baseball player ______ (hit) the ball hard.', answer: 'hit' },
  { id: 'v-fill-30', zone: 'Zone 6', type: 'FILL_IN', displayPrompt: 'I thought I ______ (know) the answer.', answer: 'knew' },
  
  // --- BONUS: V3 CONTEXT FILL-IN (20) ---
  { id: 'v3-1', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'I have ______ (write) a letter to my friend.', answer: 'written' },
  { id: 'v3-2', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'The window was ______ (break) by the ball.', answer: 'broken' },
  { id: 'v3-3', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'She has ______ (eat) all the cake!', answer: 'eaten' },
  { id: 'v3-4', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'Have you ______ (see) my keys?', answer: 'seen' },
  { id: 'v3-5', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'The homework is ______ (do) by the students.', answer: 'done' },
  { id: 'v3-6', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'He has ______ (drink) three glasses of water.', answer: 'drunk' },
  { id: 'v3-7', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'The song was ______ (sing) beautifully.', answer: 'sung' },
  { id: 'v3-8', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'They have ______ (go) to the supermarket.', answer: 'gone' },
  { id: 'v3-9', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'I have ______ (know) him for ten years.', answer: 'known' },
  { id: 'v3-10', zone: 'Bonus', type: 'FILL_IN', displayPrompt: 'The picture was ______ (draw) by a famous artist.', answer: 'drawn' }
];

// Hydrate full list with shuffle logic for options
const questionBank: Question[] = rawQuestions.map(q => {
  let options = q.options || [];
  if (q.type === 'REARRANGE') {
    options = q.prompt!.split(' ').sort(() => Math.random() - 0.5);
  } else if (q.type === 'MATCHING') {
    options = options.sort(() => Math.random() - 0.5);
  }
  return {
    ...q,
    options,
  } as Question;
});

class QuizManager {
  private usedIds: Set<string>;
  private currentModeIndex: number = 0;
  // This defines the order: Matching first -> Fill In -> Rearrange
  private modes: QuizMode[] = ['MATCHING', 'FILL_IN', 'REARRANGE'];

  constructor() {
    // 1. Load progress from memory on startup
    const saved = localStorage.getItem('puff_used_questions');
    const savedMode = localStorage.getItem('puff_quiz_mode_index');
    
    if (saved) {
      this.usedIds = new Set(JSON.parse(saved));
    } else {
      this.usedIds = new Set();
    }

    if (savedMode) {
      this.currentModeIndex = parseInt(savedMode, 10);
    }
  }

  // --- THIS HELPER METHOD WAS MISSING, CAUSING THE CRASH ---
  private saveProgress() {
    localStorage.setItem('puff_used_questions', JSON.stringify(Array.from(this.usedIds)));
    localStorage.setItem('puff_quiz_mode_index', this.currentModeIndex.toString());
  }
  // ---------------------------------------------------------

  getNextQuestion(): Question | null {
    const currentMode = this.modes[this.currentModeIndex];
    
    // Filter out ANY question ID that is in the usedIds Set
    let available = questionBank.filter(q => q.type === currentMode && !this.usedIds.has(q.id));

    // If we ran out of questions in this mode...
    if (available.length === 0) {
      if (this.currentModeIndex < this.modes.length - 1) {
        // Move to next Level/Mode
        this.currentModeIndex++;
        this.saveProgress(); // Save the new mode
        return this.getNextQuestion();
      } else {
        // GAME BEATEN! Return null to trigger Victory Screen
        return null;
      }
    }

    // Pick a random question from the remaining ones
    const selected = available[Math.floor(Math.random() * available.length)];
    
    // Mark it as used immediately
    this.usedIds.add(selected.id);
    this.saveProgress(); // This saves the list to memory!
    
    return selected;
  }

  resetProgress() {
    this.usedIds.clear();
    this.currentModeIndex = 0;
    this.saveProgress();
  }
}

export const quizManager = new QuizManager();