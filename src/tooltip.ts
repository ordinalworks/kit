export interface TooltipOptions {
  /** Element whose descendants open the tooltip */
  area: HTMLElement
  /** Item for a target, or null */
  keyOf: (target: EventTarget | null, via: "pointer" | "focus") => string | null
  /** Fills the tooltip for an item */
  fill: (tip: HTMLElement, key: string) => void
  /** Set as data-ow-tip, to scope styles */
  graphic: string
  /** Item shown, or null on close */
  onChange?: (key: string | null) => void
}

export interface Tooltip {
  /** Fills the current item again */
  refresh: () => void
  hide: () => void
}

interface Size {
  width: number
  height: number
}

// Sizes in px
const GAP = 12
const EDGE = 8
const CLOSE_SCROLL = 24
/** Narrower viewports centre the tip across the width */
const CENTRE_UNDER = 576
/** Grace period before closing in ms */
const CLOSE_DELAY = 150

let count = 0

/** Left edge beside the point, flipped near the right edge. Centred on narrow viewports */
function leftOf(x: number, tip: Size, viewport: Size) {
  if (viewport.width < CENTRE_UNDER) return (viewport.width - tip.width) / 2
  return x + GAP + tip.width > viewport.width - EDGE ? x - GAP - tip.width : x + GAP
}

/** Beside a point, flipped and clamped to stay inside viewport, in whole px */
export function place(x: number, y: number, tip: Size, viewport: Size) {
  const left = leftOf(x, tip, viewport)
  const top = y + GAP + tip.height > viewport.height - EDGE ? y - GAP - tip.height : y + GAP
  return {
    left: Math.round(Math.max(EDGE, Math.min(left, viewport.width - EDGE - tip.width))),
    top: Math.round(Math.max(EDGE, Math.min(top, viewport.height - EDGE - tip.height))),
  }
}

export function tooltip({ area, keyOf, fill, graphic, onChange }: TooltipOptions): Tooltip {
  const tip = document.createElement("div")
  tip.className = "vz-tip"
  tip.id = `vz-tip-${(count += 1)}`
  tip.dataset.owTip = graphic
  tip.setAttribute("role", "tooltip")
  tip.hidden = true

  document.body.append(tip)

  let current: string | null = null
  let openedAt = 0
  let described: Element | null = null

  const pointOf = (event: { clientX: number; clientY: number }) =>
    [event.clientX, event.clientY] as const

  function moveTo(x: number, y: number) {
    const { left, top } = place(
      x,
      y,
      { width: tip.offsetWidth, height: tip.offsetHeight },
      { width: document.documentElement.clientWidth, height: innerHeight }
    )
    // Moved as a layer, without layout
    tip.style.translate = `${left}px ${top}px`
  }

  let closing = 0

  function show(key: string, x: number, y: number) {
    clearTimeout(closing)
    closing = 0
    if (key !== current) {
      current = key
      fill(tip, key)
      onChange?.(key)
    }
    if (tip.hidden) openedAt = scrollY
    tip.hidden = false
    moveTo(x, y)
  }

  function hide() {
    clearTimeout(closing)
    closing = 0
    if (current) onChange?.(null)
    current = null
    tip.hidden = true
    described?.removeAttribute("aria-describedby")
    described = null
  }

  /** Close unless the mouse reaches another item first */
  function hideSoon() {
    if (tip.hidden || closing) return
    closing = window.setTimeout(() => {
      closing = 0
      hide()
    }, CLOSE_DELAY)
  }

  area.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return
    const key = keyOf(event.target, "pointer")
    if (key) show(key, ...pointOf(event))
    else hideSoon()
  })
  area.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") hideSoon()
  })

  // Touch and pen: tap to open, tap again or elsewhere to close.
  // Click events lack pointerType before Firefox 129 and Safari 18.2
  let pressedWith = ""
  area.addEventListener("pointerdown", (event) => {
    pressedWith = event.pointerType
  })
  area.addEventListener("click", (event) => {
    if (pressedWith === "mouse") return
    const key = keyOf(event.target, "pointer")
    if (!key || key === current) hide()
    else show(key, ...pointOf(event))
  })
  document.addEventListener("pointerdown", (event) => {
    if (!area.contains(event.target as Node)) hide()
  })

  // Keyboard: open beside the focused item, and describe it
  area.addEventListener("focusin", (event) => {
    const target = event.target as HTMLElement
    const key = keyOf(target, "focus")
    if (!key || !target.matches(":focus-visible")) return
    const { left, top } = target.getBoundingClientRect()
    show(key, left, top)
    described = target
    target.setAttribute("aria-describedby", tip.id)
  })
  area.addEventListener("focusout", hide)
  area.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide()
  })

  window.addEventListener(
    "scroll",
    () => {
      if (!tip.hidden && Math.abs(scrollY - openedAt) > CLOSE_SCROLL) hide()
    },
    { passive: true }
  )

  return {
    refresh: () => {
      if (current) fill(tip, current)
    },
    hide,
  }
}
