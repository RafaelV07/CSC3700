import { useState, useEffect } from 'react'

const useFetch = (url) => {
  const [data, setData] = useState(null)
  const [isPending, setIsPending] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const abortCont = new AbortController()

    const token = localStorage.getItem('accessToken')

    fetch(url, {
      signal: abortCont.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw Error(`Could not fetch the data (status ${res.status})`)
        }
        return res.json()
      })
      .then((json) => {
        setData(json)
        setIsPending(false)
        setError(null)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setIsPending(false)
        setError(err.message)
      })

    return () => abortCont.abort()
  }, [url])

  return { data, isPending, error }
}

export default useFetch
