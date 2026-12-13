import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Reveal({ children, delay = 0, y = 40 }) {
  const ref = useRef(null)

  useGSAP(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduit) return

gsap.from(ref.current, {
  y,
  opacity: 0,
  duration: 1.4,
  delay,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: ref.current,
    start: 'top 85%',
    once: true,
  },
})
  }, { scope: ref })

  return <div ref={ref}>{children}</div>
}

export default Reveal