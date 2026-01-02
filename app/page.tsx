"use client"

import { useState } from "react"
import OnboardingPage from "@/components/exam/onboarding-page"
import ExamPage from "@/components/exam/exam-page"

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false)

  if (!hasStarted) {
    return <OnboardingPage onStart={() => setHasStarted(true)} />
  }

  return <ExamPage />
}
