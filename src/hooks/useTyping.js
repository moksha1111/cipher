import { useEffect, useRef, useState } from 'react'

export default function useTyping(words, { typeSpeed = 80, deleteSpeed = 40, pauseMs = 1800 } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)
  const t = useRef(null)

  useEffect(() => {
    const word = words[index % words.length]
    if (paused) {
      t.current = setTimeout(() => { setPaused(false); setDeleting(true) }, pauseMs)
      return () => clearTimeout(t.current)
    }
    if (!deleting) {
      if (displayed.length < word.length) {
        t.current = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), typeSpeed)
      } else {
        setPaused(true)
      }
    } else {
      if (displayed.length > 0) {
        t.current = setTimeout(() => setDisplayed(word.slice(0, displayed.length - 1)), deleteSpeed)
      } else {
        setDeleting(false)
        setIndex(i => (i + 1) % words.length)
      }
    }
    return () => clearTimeout(t.current)
  }, [displayed, deleting, paused, index])

  return displayed
}
