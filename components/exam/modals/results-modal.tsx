"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { ExamResults } from "@/lib/exam-types"

interface ResultsModalProps {
  isOpen: boolean
  results: ExamResults
  onClose: () => void
}

export default function ResultsModal({ isOpen, results, onClose }: ResultsModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
      <Card className="max-w-md w-full shadow-2xl p-8">
        <div className="text-center space-y-6">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h3 className="text-2xl font-bold text-gray-900">Kết quả bài làm</h3>

          <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Trắc nghiệm:</span>
              <span className="font-bold text-blue-600">
                {results.mcCorrect}/{results.mcTotal}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Đúng/Sai:</span>
              <span className="font-bold text-purple-600">
                {results.tfCorrect}/{results.tfTotal} ý
              </span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between">
              <span className="font-bold text-gray-800">Tổng điểm:</span>
              <span className="font-bold text-red-600 text-lg">{results.totalScore.toFixed(1)}</span>
            </div>
          </div>

          <Button onClick={onClose} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3">
            Đóng
          </Button>
        </div>
      </Card>
    </div>
  )
}
