"use client"

import { useEffect, useRef } from "react"

interface FormulaRendererProps {
  html: string
}

export default function FormulaRenderer({ html }: FormulaRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Check if content has HTML tags
    const hasHtmlTags = /<[a-z][\s\S]*>/i.test(html)
    
    // For plain text, we need to escape HTML but preserve formulas
    // For HTML content, use as-is
    let processedHtml = html
    if (!hasHtmlTags) {
      // Escape HTML entities but preserve formula delimiters
      const placeholder = "___MATHJAX_FORMULA___"
      const formulas: string[] = []
      let formulaIndex = 0
      
      // Extract all formulas and replace with placeholders
      processedHtml = processedHtml.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
        formulas[formulaIndex] = `$$${formula}$$`
        return `${placeholder}${formulaIndex++}${placeholder}`
      })
      
      processedHtml = processedHtml.replace(/(?<!\$)\$(?!\$)([\s\S]*?)\$(?!\$)/g, (match, formula) => {
        formulas[formulaIndex] = `$${formula}$`
        return `${placeholder}${formulaIndex++}${placeholder}`
      })
      
      // Escape HTML entities
      processedHtml = processedHtml
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
      
      // Restore formulas
      formulas.forEach((formula, index) => {
        processedHtml = processedHtml.replace(`${placeholder}${index}${placeholder}`, formula)
      })
    }

    // Set content
    containerRef.current.innerHTML = processedHtml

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
  }, [html])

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
