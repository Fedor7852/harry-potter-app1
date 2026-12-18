import { useState } from 'react'
import type { Character } from '../types'

interface CharacterCardProps {
  character: Character
}

interface FieldProps {
  label: string
  value: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function Field({ label, value }: FieldProps) {
  return (
    <div className="card__field">
      <dt>{label}:</dt>
      <dd>{value === '' ? '—' : value}</dd>
    </div>
  )
}

function CharacterCard({ character }: CharacterCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = character.image !== '' && !imageFailed

  return (
    <article className="card">
      <div className="card__media">
        {showImage ? (
          <img
            className="card__image"
            src={character.image}
            alt={character.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="card__placeholder" aria-hidden="true">
            {getInitials(character.name) || '?'}
          </div>
        )}
      </div>

      <div className="card__body">
        <h2 className="card__name">{character.name}</h2>

        <dl className="card__details">
          <Field label="Actor" value={character.actor} />
          <Field label="Gender" value={character.gender} />
          <Field label="House" value={character.house} />
          <Field label="Wand core" value={character.wandCore} />
          <Field label="Alive" value={character.alive ? 'yes' : 'no'} />
        </dl>
      </div>
    </article>
  )
}

export default CharacterCard
