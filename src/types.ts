export interface RawWand {
  wood?: string
  core?: string
  length?: number | null
}

export interface RawCharacter {
  id: string
  name?: string
  actor?: string
  gender?: string
  house?: string
  alive?: boolean
  image?: string
  wand?: RawWand
}

export interface Character {
  id: string
  name: string
  actor: string
  gender: string
  house: string
  wandCore: string
  alive: boolean
  image: string
}
