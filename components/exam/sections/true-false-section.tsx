"use client"

import { Card } from "@/components/ui/card"
import type { TFQuestion } from "@/lib/exam-types"

interface TrueFalseSectionProps {
  questions: TFQuestion[]
  answers: number[][]
  onAnswer: (questionIndex: number, itemIndex: number, answer: number) => void
  isSubmitted: boolean
}

export default function TrueFalseSection({ questions, answers, onAnswer, isSubmitted }: TrueFalseSectionProps) {
  return (
    <div className="space-y-6">
      <Card className="bg-white p-6 border-l-4 border-purple-500">
        <h2 className="text-lg font-bold text-gray-800">Phần II: Câu hỏi Đúng/Sai</h2>
        <p className="text-gray-600">Phân tích kỹ các mệnh đề dưới đây.</p>
      </Card>

      <div className="space-y-8">
        {questions.map((question, qIndex) => (
          <Card key={question.id} className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4 text-lg">
              <span className="text-purple-600 font-bold">Câu {question.id}:</span> {question.statement}
            </h3>

            <div className="space-y-3">
              {question.items.map((item, itemIndex) => (
                <div key={itemIndex} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="font-semibold text-gray-700 flex-shrink-0">
                      {String.fromCharCode(97 + itemIndex)})
                    </span>
                    <p className="text-gray-800">{item.text}</p>
                  </div>

                  <div className="flex gap-3 ml-6">
                    <button
                      onClick={() => onAnswer(qIndex, itemIndex, 1)}
                      disabled={isSubmitted}
                      className={`px-4 py-2 rounded font-semibold transition ${
                        answers[qIndex][itemIndex] === 1
                          ? "bg-green-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      } ${isSubmitted ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      Đúng
                    </button>
                    <button
                      onClick={() => onAnswer(qIndex, itemIndex, 0)}
                      disabled={isSubmitted}
                      className={`px-4 py-2 rounded font-semibold transition ${
                        answers[qIndex][itemIndex] === 0
                          ? "bg-red-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      } ${isSubmitted ? "cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      Sai
                    </button>
                  </div>

                  {isSubmitted && (
                    <div
                      className={`mt-3 p-3 rounded text-sm ${
                        (answers[qIndex][itemIndex] === 1 && item.isTrue) ||
                        (answers[qIndex][itemIndex] === 0 && !item.isTrue)
                          ? "bg-green-100 text-green-800 border border-green-300"
                          : "bg-red-100 text-red-800 border border-red-300"
                      }`}
                    >
                      {item.explain}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
