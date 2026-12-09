import { useEffect, useState } from 'react'

// An <img> that retries when a request fails or is cut off (common on a guest's first visit
// over mobile data), instead of giving up for the whole session.
export default function SmartImg({ src, onFail, retries = 3, ...rest }) {
  const [attempt, setAttempt] = useState(0)
  useEffect(() => { setAttempt(0) }, [src])
  const url = attempt ? `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}` : src
  const handleError = () => {
    if (attempt < retries) setTimeout(() => setAttempt((a) => a + 1), 500 * (attempt + 1))
    else onFail?.()
  }
  return <img key={attempt} src={url} onError={handleError} {...rest} />
}
