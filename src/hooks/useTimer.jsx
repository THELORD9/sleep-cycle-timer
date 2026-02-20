import { useState, useEffect, useRef } from "react"
import alarm from '../assets/alarm.mp3'

export function useTimer(initialTime) {
  const [time, setTime] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return

    intervalRef.current = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          setIsRunning(false)
          const audio = new Audio(alarm); // Path from public folder
          audio.play();
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  function start() {
    setIsRunning(true)
  }

  function stop() {
    clearInterval(intervalRef.current)
    setIsRunning(false)
  }

  function reset() {
    clearInterval(intervalRef.current)
    setTime(initialTime)
    setIsRunning(false)
  }

  return { time, start, stop, reset, isRunning }
}
