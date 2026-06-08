import { useEffect, useState } from 'react'

export function useFetch(fetchFn, dependencies = []) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const result = await fetchFn()
        setData(result.data)
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Greška pri učitavanju')
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, dependencies)

  const refetch = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await fetchFn()
      setData(result.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Greška pri učitavanju')
    } finally {
      setIsLoading(false)
    }
  }

  return { data, isLoading, error, refetch }
}

export default useFetch
