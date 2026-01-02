"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import MultipleChoiceSection from "./sections/multiple-choice-section"
import TrueFalseSection from "./sections/true-false-section"
import EssaySection from "./sections/essay-section"
import ResultsModal from "./modals/results-modal"
import ConfirmSubmitModal from "./modals/confirm-submit-modal"
import { mcData, tfData, essayData } from "@/lib/exam-data"
import { calculateScores } from "@/lib/exam-utils"
import type { ExamAnswers, ExamResults } from "@/lib/exam-types"

type TabType = "part1" | "part2" | "part3"

export default function ExamPage() {
  const [activeTab, setActiveTab] = useState<TabType>("part1")
  const [timeLeft, setTimeLeft] = useState(3600) // 60 minutes in seconds
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showResultsModal, setShowResultsModal] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [results, setResults] = useState<ExamResults | null>(null)

  const [answers, setAnswers] = useState<ExamAnswers>({
    mc: Array(mcData.length).fill(-1),
    tf: tfData.map((q) => Array(q.items.length).fill(-1)),
    essay: essayData.map((q) => ""),
  })

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          finishExam()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleMCAnswer = (questionIndex: number, answerIndex: number) => {
    if (isSubmitted) return
    setAnswers((prev) => ({
      ...prev,
      mc: prev.mc.map((ans, idx) => (idx === questionIndex ? answerIndex : ans)),
    }))
  }

  const handleTFAnswer = (questionIndex: number, itemIndex: number, answer: number) => {
    if (isSubmitted) return
    setAnswers((prev) => ({
      ...prev,
      tf: prev.tf.map((tfAnswers, idx) =>
        idx === questionIndex ? tfAnswers.map((ans, itemIdx) => (itemIdx === itemIndex ? answer : ans)) : tfAnswers,
      ),
    }))
  }

  const handleEssayAnswer = (questionIndex: number, text: string) => {
    if (isSubmitted) return
    setAnswers((prev) => ({
      ...prev,
      essay: prev.essay.map((ans, idx) => (idx === questionIndex ? text : ans)),
    }))
  }

  const finishExam = () => {
    const calculatedResults = calculateScores(answers, mcData, tfData)
    setResults(calculatedResults)
    setIsSubmitted(true)
    setShowConfirmModal(false)
    setShowResultsModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 max-w-4xl flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Đề Luyện Tập KHTN 9 - Đề 2</h1>
            <p className="text-sm text-red-600 font-semibold">Mức độ: Nâng Cao</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-mono font-bold">
              {formatTime(timeLeft)}
            </div>
            <Button
              onClick={() => setShowConfirmModal(true)}
              disabled={isSubmitted}
              className="bg-red-600 hover:bg-red-700 text-white font-medium"
            >
              Nộp Bài
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-4xl">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 sticky top-20 bg-gray-50 z-40 pt-2">
          <button
            onClick={() => setActiveTab("part1")}
            className={`py-2 px-6 transition ${
              activeTab === "part1"
                ? "border-b-4 border-red-600 text-red-600 font-semibold"
                : "text-gray-600 hover:text-red-500"
            }`}
          >
            I. Trắc nghiệm (12 câu)
          </button>
          <button
            onClick={() => setActiveTab("part2")}
            className={`py-2 px-6 transition ${
              activeTab === "part2"
                ? "border-b-4 border-red-600 text-red-600 font-semibold"
                : "text-gray-600 hover:text-red-500"
            }`}
          >
            II. Đúng/Sai (2 câu)
          </button>
          <button
            onClick={() => setActiveTab("part3")}
            className={`py-2 px-6 transition ${
              activeTab === "part3"
                ? "border-b-4 border-red-600 text-red-600 font-semibold"
                : "text-gray-600 hover:text-red-500"
            }`}
          >
            III. Tự luận (3 câu)
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "part1" && (
          <MultipleChoiceSection
            questions={mcData}
            answers={answers.mc}
            onAnswer={handleMCAnswer}
            isSubmitted={isSubmitted}
          />
        )}

        {activeTab === "part2" && (
          <TrueFalseSection
            questions={tfData}
            answers={answers.tf}
            onAnswer={handleTFAnswer}
            isSubmitted={isSubmitted}
          />
        )}

        {activeTab === "part3" && (
          <EssaySection
            questions={essayData}
            answers={answers.essay}
            onAnswer={handleEssayAnswer}
            isSubmitted={isSubmitted}
          />
        )}
      </main>

      {/* Modals */}
      <ConfirmSubmitModal
        isOpen={showConfirmModal}
        onConfirm={finishExam}
        onCancel={() => setShowConfirmModal(false)}
      />

      {results && (
        <ResultsModal isOpen={showResultsModal} results={results} onClose={() => setShowResultsModal(false)} />
      )}
    </div>
  )
}
