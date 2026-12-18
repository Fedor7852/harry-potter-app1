import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { fetchCharacters, HOUSES } from './api'
import type { Character } from './types'
import Header from './components/Header'
import Filters from './components/Filters'
import CharacterGrid from './components/CharacterGrid'

function App() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters(controller.signal)
      .then((data) => {
        setCharacters(data)
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setError(
          'Could not load the characters. Check your connection and refresh the page.',
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  const visibleCharacters = useMemo(() => {
    const query = name.trim().toLowerCase()

    return characters.filter((character) => {
      const matchesName =
        query === '' || character.name.toLowerCase().includes(query)
      const matchesSchool = school === '' || character.house === school

      return matchesName && matchesSchool
    })
  }, [characters, name, school])

  return (
    <div className="page">
      <div className="container">
        <Header />

        <Filters
          name={name}
          school={school}
          houses={HOUSES}
          onNameChange={setName}
          onSchoolChange={setSchool}
        />

        <main className="content">
          {isLoading && <p className="status">Loading characters...</p>}

          {!isLoading && error && (
            <p className="status status--error">{error}</p>
          )}

          {!isLoading && !error && visibleCharacters.length === 0 && (
            <p className="status">No characters found.</p>
          )}

          {!isLoading && !error && visibleCharacters.length > 0 && (
            <CharacterGrid characters={visibleCharacters} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
