/**
 * Convert MathJax format to KaTeX format
 * MathJax: $formula$ for inline, $$formula$$ for display
 * KaTeX: $formula$ for inline, $$formula$$ for display
 */
export function convertFormulaFormat(text: string): string {
  if (!text) return text

  let result = text

  // First, handle escaped dollars: \$ -> (temporary placeholder)
  // We'll restore them later
  result = result.replace(/\\\$/g, "___ESCAPED_DOLLAR___")

  // Process display math blocks ($$...$$) - these should remain as display math
  // Use a more robust regex that handles nested content
  result = result.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
    // Clean up escaped backslashes: \\ becomes \ inside formulas
    const cleaned = formula.replace(/\\\\/g, "\\")
    return `$$${cleaned}$$`
  })

  // Process inline math ($...$) - ensure they're properly formatted
  // Use negative lookbehind/lookahead to avoid matching $$ pairs
  result = result.replace(/(?<!\$)\$(?!\$)([\s\S]*?)\$(?!\$)/g, (match, formula) => {
    // Skip if this looks like it might be part of a $$ block
    if (formula.trim().length === 0) return match
    const cleaned = formula.replace(/\\\\/g, "\\")
    return `$${cleaned}$`
  })

  // Restore escaped dollars
  result = result.replace(/___ESCAPED_DOLLAR___/g, "\\$")

  return result
}

/**
 * Convert formulas for inline context - converts $$...$$ to $...$
 * This is used when formulas need to be displayed inline (e.g., in options)
 */
export function convertInlineFormulaFormat(text: string): string {
  if (!text) return text

  let result = text

  // First, handle escaped dollars: \$ -> (temporary placeholder)
  result = result.replace(/\\\$/g, "___ESCAPED_DOLLAR___")

  // Convert display math ($$...$$) to inline math ($...$) for inline context
  result = result.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
    // Clean up escaped backslashes: \\ becomes \ inside formulas
    const cleaned = formula.replace(/\\\\/g, "\\")
    return `$${cleaned}$`
  })

  // Process existing inline math ($...$) - ensure they're properly formatted
  result = result.replace(/(?<!\$)\$(?!\$)([\s\S]*?)\$(?!\$)/g, (match, formula) => {
    if (formula.trim().length === 0) return match
    const cleaned = formula.replace(/\\\\/g, "\\")
    return `$${cleaned}$`
  })

  // Restore escaped dollars
  result = result.replace(/___ESCAPED_DOLLAR___/g, "\\$")

  return result
}
