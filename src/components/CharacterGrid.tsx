import type { Character } from '../types'
import CharacterCard from './CharacterCard'

interface CharacterGridProps {
  characters: Character[]
}

function CharacterGrid({ characters }: CharacterGridProps) {
  return (
    <section className="cards" aria-label="Characters">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </section>
  )
}

export default CharacterGrid
