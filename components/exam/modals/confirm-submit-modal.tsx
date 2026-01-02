"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ConfirmSubmitModalProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmSubmitModal({ isOpen, onConfirm, onCancel }: ConfirmSubmitModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
      <Card className="max-w-sm w-full shadow-2xl p-6">
        <div className="text-center space-y-6">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100">
            <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Xác nhận nộp bài?</h3>
            <p className="text-gray-500 text-sm">Hãy kiểm tra kỹ các câu tính toán trước khi nộp.</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={onCancel} variant="outline" className="flex-1 bg-transparent">
              Làm tiếp
            </Button>
            <Button onClick={onConfirm} className="flex-1 bg-red-600 hover:bg-red-700 text-white">
              Nộp ngay
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
