
export interface Keyword {
  word: string;
  definition: string;
}

export interface QuizItem {
  question: string;
  answer: string;
}

export interface Entities {
  characters: string[];
  locations: string[];
}

export interface ChapterResult {
  summary: string;
  keywords: Keyword[];
  discussionQuestions: string[];
  quiz: QuizItem[];
  entities: Entities;
}

export interface ProcessedBook {
  title: string;
  chapters: ChapterResult[];
}
