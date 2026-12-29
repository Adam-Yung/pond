import { useLayoutEffect } from 'react'
import { isTouch } from '../../lib/isMobile'

// Safari can pan and resize the visible area without changing dvh or media queries.
// Keep dialogs and the launcher in the same coordinate system. Leave pinch zoom alone.
export default function useVisualViewport(body) {
  useLayoutEffect(() => {
    const viewport = window.visualViewport
    const app = body.current.closest('.app')
    if (!isTouch || !viewport || !app) return
    let frame
    function sync() {
      if (viewport.scale !== 1) return
      app.style.setProperty('--visible-height', viewport.height + 'px')
      app.style.setProperty('--visible-top', viewport.offsetTop + 'px')
      app.toggleAttribute('data-short', viewport.height < 480)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const field = document.activeElement
        if (field?.matches('[role=dialog] :is(input,textarea,select)')) field.scrollIntoView({ block: 'nearest' })
      })
    }
    sync()
    viewport.addEventListener('resize', sync)
    viewport.addEventListener('scroll', sync)
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('resize', sync)
      viewport.removeEventListener('scroll', sync)
      app.style.removeProperty('--visible-height')
      app.style.removeProperty('--visible-top')
      app.removeAttribute('data-short')
    }
  }, [body])
}
