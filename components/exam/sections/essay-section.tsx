"use client"

import { Card } from "@/components/ui/card"
import FormulaRenderer from "@/components/formula-renderer"
import SolutionRenderer from "@/components/solution-renderer"
import type { EssayQuestion } from "@/lib/exam-types"

interface EssaySectionProps {
  questions: EssayQuestion[]
  answers: string[]
  onAnswer: (questionIndex: number, text: string) => void
  isSubmitted: boolean
}

export default function EssaySection({ questions, answers, onAnswer, isSubmitted }: EssaySectionProps) {
  return (
    <div className="space-y-6">
      <Card className="bg-white p-6 border-l-4 border-green-500">
        <h2 className="text-lg font-bold text-gray-800">Phần III: Tự luận</h2>
        <p className="text-gray-600">Giải chi tiết và đối chiếu đáp án sau khi nộp bài.</p>
      </Card>

      <div className="space-y-8">
        {questions.map((question, qIndex) => (
          <Card key={question.id} className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4 text-lg">
              <span className="text-green-600 font-bold">Câu {question.id}:</span>
            </h3>
            <FormulaRenderer html={question.question} />

            <textarea
              value={answers[qIndex]}
              onChange={(e) => onAnswer(qIndex, e.target.value)}
              disabled={isSubmitted}
              placeholder="Nhập đáp án của bạn tại đây..."
              className="w-full h-32 p-4 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none resize-none mt-4"
            />

            {isSubmitted && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-300 rounded-lg">
                <p className="font-semibold text-gray-800 mb-2">Đáp án:</p>
                <SolutionRenderer solution={question.solution} />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
