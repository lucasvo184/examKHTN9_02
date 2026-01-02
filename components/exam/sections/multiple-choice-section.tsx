"use client"

import { Card } from "@/components/ui/card"
import FormulaRenderer from "@/components/formula-renderer"
import InlineMath from "@/components/inline-math"
import TextWithMath from "@/components/text-with-math"
import type { MCQuestion } from "@/lib/exam-types"

interface MultipleChoiceSectionProps {
  questions: MCQuestion[]
  answers: number[]
  onAnswer: (questionIndex: number, answerIndex: number) => void
  isSubmitted: boolean
}

export default function MultipleChoiceSection({
  questions,
  answers,
  onAnswer,
  isSubmitted,
}: MultipleChoiceSectionProps) {
  return (
    <div className="space-y-6">
      <Card className="bg-white p-6 border-l-4 border-blue-500">
        <h2 className="text-lg font-bold text-gray-800">Phần I: Trắc nghiệm khách quan</h2>
        <p className="text-gray-600">
          Chọn phương án đúng nhất. (Lưu ý: Đề nâng cao yêu cầu tính toán và suy luận kỹ hơn).
        </p>
      </Card>

      <div className="space-y-6">
        {questions.map((question, qIndex) => (
          <Card
            key={question.id}
            className={`p-6 transition ${
              isSubmitted && answers[qIndex] === question.correct
                ? "border-green-500 bg-green-50"
                : isSubmitted && answers[qIndex] !== question.correct && answers[qIndex] !== -1
                  ? "border-red-500 bg-red-50"
                  : ""
            }`}
          >
            <h3 className="font-semibold text-gray-800 mb-4">
              <span className="text-red-600 font-bold">Câu {question.id}:</span>
            </h3>
            <FormulaRenderer html={question.question} />

            <div className="space-y-2 mt-4">
              {question.options.map((option, optIndex) => (
                <button
                  key={optIndex}
                  onClick={() => onAnswer(qIndex, optIndex)}
                  disabled={isSubmitted}
                  className={`w-full text-left p-3 rounded-lg border-2 transition ${
                    answers[qIndex] === optIndex ? "border-red-500 bg-red-100" : "border-gray-200 hover:border-gray-300"
                  } ${isSubmitted ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <span className="font-semibold text-gray-700">{String.fromCharCode(65 + optIndex)}.</span>
                  <InlineMath text={option} />
                </button>
              ))}
            </div>

            {isSubmitted && (
              <div
                className={`mt-4 p-4 rounded-lg ${
                  answers[qIndex] === question.correct ? "bg-green-100 border border-green-500" : "bg-gray-100"
                }`}
              >
                <p className="font-semibold text-gray-800 mb-2">Giải thích:</p>
                <TextWithMath text={question.explain} />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
