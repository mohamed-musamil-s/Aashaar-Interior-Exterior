/** Runs `work` once the page has loaded and the browser has nothing better to do. Returns a way to cancel it. */
export function whenIdle(work: () => void) {
  let idle = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const wait = () => {
    // Safari has no requestIdleCallback
    if ('requestIdleCallback' in window) idle = requestIdleCallback(work, { timeout: 1500 })
    else timer = setTimeout(work, 300)
  }
  if (document.readyState === 'complete') wait()
  else addEventListener('load', wait, { once: true })
  return () => {
    removeEventListener('load', wait)
    if (idle) cancelIdleCallback(idle)
    clearTimeout(timer)
  }
}
