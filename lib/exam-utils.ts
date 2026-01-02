import type { ExamAnswers, ExamResults, MCQuestion, TFQuestion } from "./exam-types"

export function calculateScores(answers: ExamAnswers, mcData: MCQuestion[], tfData: TFQuestion[]): ExamResults {
  // Calculate MC score (each correct answer = 0.75 points, total 9 points)
  let mcCorrect = 0
  answers.mc.forEach((answer, index) => {
    if (answer === mcData[index].correct) {
      mcCorrect++
    }
  })

  // Calculate TF score (each correct answer = 0.25 points, total 2 points)
  let tfCorrect = 0
  let tfTotal = 0
  answers.tf.forEach((tfAnswers, qIndex) => {
    tfAnswers.forEach((answer, itemIndex) => {
      tfTotal++
      const isTrue = tfData[qIndex].items[itemIndex].isTrue
      if ((answer === 1 && isTrue) || (answer === 0 && !isTrue)) {
        tfCorrect++
      }
    })
  })

  // Calculate total score
  const mcScore = (mcCorrect / mcData.length) * 9
  const tfScore = (tfCorrect / tfTotal) * 2
  const totalScore = mcScore + tfScore // essay doesn't contribute to automatic score

  return {
    mcCorrect,
    mcTotal: mcData.length,
    tfCorrect,
    tfTotal,
    totalScore,
  }
}
