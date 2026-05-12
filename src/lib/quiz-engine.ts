import { generateRandomNumber } from "./utils";

export type QuestionType = 
  | 'dec-to-bin' | 'bin-to-dec' 
  | 'dec-to-hex' | 'hex-to-dec'
  | 'bin-to-hex' | 'dec-to-oct'
  | 'bitwise-and' | 'bitwise-or' | 'bitwise-xor' | 'bitwise-shift';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  correctAnswer: string;
  options?: string[]; // If it's multiple choice
  explanation: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export function generateQuizQuestions(count: number, topics: string[], difficulty: Difficulty): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  
  for (let i = 0; i < count; i++) {
    // Pick random topic from selected
    const topic = topics[generateRandomNumber(0, topics.length - 1)];
    questions.push(generateQuestionForTopic(topic, difficulty));
  }
  
  return questions;
}

function generateQuestionForTopic(topic: string, difficulty: Difficulty): QuizQuestion {
  let min = 0, max = 15; // easy
  if (difficulty === 'medium') { min = 16; max = 255; }
  if (difficulty === 'hard') { min = 256; max = 4095; }

  const n1 = generateRandomNumber(min, max);
  const n2 = generateRandomNumber(min, max);

  const bitwiseOps = ['&', '|', '^', '<<', '>>'];
  
  // Decide specific question type based on topic
  if (topic === 'binary') {
    const isToBin = Math.random() > 0.5;
    if (isToBin) {
      return {
        id: Math.random().toString(),
        type: 'dec-to-bin',
        prompt: `Convert decimal ${n1} to binary.`,
        correctAnswer: n1.toString(2),
        explanation: `Decimal ${n1} is ${n1.toString(2)} in binary.`
      };
    } else {
      return {
        id: Math.random().toString(),
        type: 'bin-to-dec',
        prompt: `Convert binary 0b${n1.toString(2)} to decimal.`,
        correctAnswer: n1.toString(10),
        explanation: `Binary ${n1.toString(2)} evaluates to ${n1} in decimal.`
      };
    }
  } else if (topic === 'hex') {
    const isToHex = Math.random() > 0.5;
    if (isToHex) {
      return {
        id: Math.random().toString(),
        type: 'dec-to-hex',
        prompt: `Convert decimal ${n1} to hexadecimal.`,
        correctAnswer: n1.toString(16).toUpperCase(),
        explanation: `Decimal ${n1} is ${n1.toString(16).toUpperCase()} in hex.`
      };
    } else {
      return {
        id: Math.random().toString(),
        type: 'hex-to-dec',
        prompt: `Convert hex 0x${n1.toString(16).toUpperCase()} to decimal.`,
        correctAnswer: n1.toString(10),
        explanation: `Hex ${n1.toString(16).toUpperCase()} is ${n1} in decimal.`
      };
    }
  } else if (topic === 'octal') {
    return {
      id: Math.random().toString(),
      type: 'dec-to-oct',
      prompt: `Convert decimal ${n1} to octal.`,
      correctAnswer: n1.toString(8),
      explanation: `Decimal ${n1} is ${n1.toString(8)} in octal.`
    };
  } else {
    // Bitwise
    const op = bitwiseOps[generateRandomNumber(0, bitwiseOps.length - 1)];
    let res = 0;
    let shiftAmt = generateRandomNumber(1, 4);
    let prompt = "";
    
    // Use smaller numbers for bitwise to make it mental-math friendly
    const b1 = generateRandomNumber(1, 15);
    const b2 = generateRandomNumber(1, 15);
    
    switch(op) {
      case '&': res = b1 & b2; prompt = `What is ${b1} & ${b2} ?`; break;
      case '|': res = b1 | b2; prompt = `What is ${b1} | ${b2} ?`; break;
      case '^': res = b1 ^ b2; prompt = `What is ${b1} ^ ${b2} ?`; break;
      case '<<': res = b1 << shiftAmt; prompt = `What is ${b1} << ${shiftAmt} ?`; break;
      case '>>': res = (b1 * 4) >> shiftAmt; prompt = `What is ${b1 * 4} >> ${shiftAmt} ?`; break; // ensure it's divisible
    }

    return {
      id: Math.random().toString(),
      type: 'bitwise-and', // generic
      prompt: prompt,
      correctAnswer: res.toString(10),
      explanation: `The result is ${res}.`
    };
  }
}
