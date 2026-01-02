"use client"

import { useEffect, useRef } from "react"

interface InlineMathProps {
  text: string
}

export default function InlineMath({ text }: InlineMathProps) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Set text content - MathJax will handle both $ and $$ delimiters
    containerRef.current.textContent = text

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
  }, [text])

  return <span ref={containerRef}>{text}</span>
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
