export interface MCQuestion {
  id: number
  question: string
  options: string[]
  correct: number
  explain: string
}

export interface TFItem {
  text: string
  isTrue: boolean
  explain: string
}

export interface TFQuestion {
  id: number
  statement: string
  items: TFItem[]
}

export interface EssayQuestion {
  id: number
  question: string
  solution: string
}

export interface ExamAnswers {
  mc: number[]
  tf: number[][]
  essay: string[]
}

export interface ExamResults {
  mcCorrect: number
  mcTotal: number
  tfCorrect: number
  tfTotal: number
  totalScore: number
}
