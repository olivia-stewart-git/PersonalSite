export function useClickEffect() {
  function spawnRipple(e: MouseEvent) {
    const ripple = document.createElement('div')
    ripple.className = 'click-ripple'
    ripple.style.left = e.clientX + 'px'
    ripple.style.top = e.clientY + 'px'
    document.body.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
  }

  function install() {
    document.addEventListener('pointerdown', spawnRipple)
  }

  function uninstall() {
    document.removeEventListener('pointerdown', spawnRipple)
  }

  return { install, uninstall }
}
