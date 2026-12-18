import type { Character, RawCharacter } from './types'

const API_URL = 'https://hp-api.onrender.com/api/characters'

export const HOUSES = ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff']

function toCharacter(raw: RawCharacter): Character {
  return {
    id: raw.id,
    name: raw.name ?? '',
    actor: raw.actor ?? '',
    gender: raw.gender ?? '',
    house: raw.house ?? '',
    wandCore: raw.wand?.core ?? '',
    alive: Boolean(raw.alive),
    image: raw.image ?? '',
  }
}

export async function fetchCharacters(signal?: AbortSignal): Promise<Character[]> {
  const response = await fetch(API_URL, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data: unknown = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format')
  }

  return (data as RawCharacter[]).map(toCharacter)
}
