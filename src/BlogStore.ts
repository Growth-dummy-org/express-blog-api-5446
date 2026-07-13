// Node/Express + TypeScript blog API (build variant 4)

export interface Blog {
  id: number
  name: string
  category?: string
}

const items: Blog[] = []
let seq = 0

export function all(): Blog[] {
  return items
}

export function add(name: string): Blog {
  const item: Blog = { id: ++seq, name }
  items.push(item)
  return item
}
