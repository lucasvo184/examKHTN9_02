"use client"

import { useEffect, useRef } from "react"

interface SolutionRendererProps {
  solution: string
}

export default function SolutionRenderer({ solution }: SolutionRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Set HTML content directly
    containerRef.current.innerHTML = solution

    function renderMath() {
      if (window.MathJax && containerRef.current) {
        window.MathJax.typesetPromise([containerRef.current]).catch((err: Error) => {
          console.error("MathJax rendering error:", err)
        })
      }
    }

    // Load MathJax if not already loaded
    if (!window.MathJax) {
      const script = document.createElement("script")
      script.id = "MathJax-script"
      script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"
      script.async = true
      script.onload = () => {
        if (window.MathJax) {
          window.MathJax.tex = {
            inlineMath: [["$", "$"]],
            displayMath: [["$$", "$$"]],
            processEscapes: true,
            processEnvironments: true,
          }
          renderMath()
        }
      }
      document.head.appendChild(script)
    } else {
      renderMath()
    }
  }, [solution])

  return <div ref={containerRef} />
}

declare global {
  interface Window {
    MathJax?: {
      typesetPromise: (elements: HTMLElement[]) => Promise<void>
      tex: {
        inlineMath: string[][]
        displayMath: string[][]
        processEscapes: boolean
        processEnvironments: boolean
      }
    }
  }
}
