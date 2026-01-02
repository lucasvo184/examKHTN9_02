"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface OnboardingPageProps {
  onStart: () => void
}

export default function OnboardingPage({ onStart }: OnboardingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <Card className="max-w-2xl w-full shadow-2xl">
        <div className="p-12 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">Đề Luyện Tập KHTN 9</h1>
            <p className="text-2xl font-semibold text-red-600">Đề 2 - Mức độ: Nâng Cao</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200 space-y-3 text-left">
            <h2 className="font-bold text-gray-800 text-lg">Thông tin bài thi:</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Phần I:</strong> 12 câu trắc nghiệm khách quan
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Phần II:</strong> 2 câu Đúng/Sai (8 ý)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Phần III:</strong> 3 câu tự luận
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>
                  <strong>Thời gian:</strong> 60 phút
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 space-y-2 text-left">
            <h2 className="font-bold text-gray-800">Lưu ý:</h2>
            <p className="text-gray-700 text-sm">
              Hãy đọc kỹ từng câu hỏi. Kiểm tra lại các câu trắc nghiệm trước khi nộp bài. Đáp án tự luận sẽ được công
              bố sau khi nộp.
            </p>
          </div>

          <Button
            onClick={onStart}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-12 py-6 rounded-lg shadow-lg"
          >
            Bắt đầu làm bài
          </Button>
        </div>
      </Card>
    </div>
  )
}
