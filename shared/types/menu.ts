export interface Meal {
  id: number
  name: string
  description: string
  priceCents: number
}

export interface WindowMenu {
  id: number
  name: string
  meals: Meal[]
}
