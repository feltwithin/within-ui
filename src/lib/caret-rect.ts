export interface CaretRect {
  x: number
  y: number
  height: number
}

const COPIED = [
  'boxSizing', 'width', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fontFamily', 'fontSize', 'fontWeight',
  'fontStyle', 'fontVariant', 'fontStretch', 'fontFeatureSettings', 'lineHeight', 'letterSpacing',
  'wordSpacing', 'textIndent', 'textTransform', 'tabSize', 'direction',
] as const

let mirror: HTMLDivElement | null = null

/** Viewport position of the caret at `index` in a textarea or text input, measured with a hidden mirror. */
export function caretRect(field: HTMLTextAreaElement | HTMLInputElement, index = field.selectionStart ?? 0): CaretRect {
  mirror ??= document.createElement('div')
  const style = getComputedStyle(field)
  const m = mirror.style
  for (const key of COPIED) m[key] = style[key]
  m.position = 'absolute'
  m.visibility = 'hidden'
  m.top = '0'
  m.left = '-9999px'
  m.overflow = 'hidden'
  m.whiteSpace = field instanceof HTMLTextAreaElement ? 'pre-wrap' : 'pre'
  m.overflowWrap = 'break-word'
  m.height = 'auto'
  mirror.textContent = field.value.slice(0, index)
  const marker = document.createElement('span')
  marker.textContent = '​'
  mirror.appendChild(marker)
  document.body.appendChild(mirror)
  const box = field.getBoundingClientRect()
  const lineHeight = Number.parseFloat(style.lineHeight) || Number.parseFloat(style.fontSize) * 1.2
  const rect = {
    x: box.left + field.clientLeft + marker.offsetLeft - field.scrollLeft,
    y: box.top + field.clientTop + marker.offsetTop - field.scrollTop,
    height: lineHeight,
  }
  mirror.remove()
  return rect
}
