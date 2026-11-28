// Categorias criadas automaticamente para cada novo usuário.
export const DEFAULT_CATEGORIES = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Saúde",
  "Educação",
  "Lazer",
  "Salário",
  "Outros",
]

// Paleta de cores para identificar visualmente cada categoria.
// A cor é calculada a partir do nome, então não precisa de coluna no banco.
export const CATEGORY_COLORS = [
  "#15803d",
  "#0d9488",
  "#2563eb",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#ca8a04",
  "#475569",
]

export function categoryColor(name: string) {
  let hash = 0
  for (const char of name) {
    hash = (hash * 31 + char.charCodeAt(0)) % 100000
  }
  return CATEGORY_COLORS[hash % CATEGORY_COLORS.length]
}

export function categoryInitial(name: string) {
  return name.trim().charAt(0).toUpperCase()
}
