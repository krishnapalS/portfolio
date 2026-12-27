export function scrollToId(id: string, behavior: ScrollBehavior = 'auto') {
  const target = document.getElementById(id)
  if (!target) return false

  const header = document.querySelector('.site-header')
  const offset = header instanceof HTMLElement ? header.offsetHeight + 12 : 84
  const top = target.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top: Math.max(0, top), behavior })
  return true
}
