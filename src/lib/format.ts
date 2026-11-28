// Fuso horário do app: todas as "datas de hoje" e "meses" são os de Brasília,
// independentemente do fuso do servidor ou do navegador.
export const APP_TIMEZONE = "America/Sao_Paulo"

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

export function formatMoney(value: number) {
  return currency.format(value)
}

// A coluna "date" do banco não tem horário. Guardamos sempre meia-noite UTC
// e exibimos em UTC para o dia nunca "voltar" por causa do fuso horário.
export function formatDate(date: Date) {
  return date.toLocaleDateString("pt-BR", { timeZone: "UTC" })
}

// "2026-11-27" (valor do <input type="date">) -> Date em UTC
export function parseDateInput(value: string) {
  return new Date(`${value}T00:00:00.000Z`)
}

// Date -> "2026-11-27"
export function toDateInput(date: Date) {
  return date.toISOString().slice(0, 10)
}

// Data de hoje em Brasília, no formato do <input type="date"> ("2026-11-27").
// Antes usava toISOString() (UTC): depois das 21h em Brasília devolvia "amanhã".
export function todayInput(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: APP_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  return `${get("year")}-${get("month")}-${get("day")}`
}

// Datas aceitas nos formulários (evita valores que o PostgreSQL recusaria).
export function isValidDateInput(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const year = Number(value.slice(0, 4))
  if (year < 1900 || year > 2100) return false
  const date = parseDateInput(value)
  // Rejeita "2026-02-30": o JS "corrige" para março, então comparamos de volta.
  return !Number.isNaN(date.getTime()) && toDateInput(date) === value
}

// Aceita "1.234,56", "50,5", "50.5", "R$ 10". Devolve "1234.56" ou null.
export function parseMoney(raw: string): string | null {
  let text = raw.replace(/R\$|\s/g, "")
  if (text.includes(",")) {
    text = text.replace(/\./g, "").replace(",", ".")
  }
  if (!/^\d{1,12}(\.\d{1,2})?$/.test(text)) return null
  const value = Number(text)
  if (!(value > 0)) return null
  return value.toFixed(2)
}

// 350 -> "350,00" (para preencher o formulário de edição)
export function moneyToInput(value: number) {
  return value.toFixed(2).replace(".", ",")
}

// ---------------------------------------------------------------------------
// Meses ("2026-11") — usados no dashboard
// ---------------------------------------------------------------------------

// Mês atual em Brasília: "2026-11"
export function currentMonthKey(now: Date = new Date()) {
  return todayInput(now).slice(0, 7)
}

export function isValidMonthKey(value: string) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return false
  const year = Number(value.slice(0, 4))
  return year >= 1900 && year <= 2100
}

// "2026-11" + (-2) -> "2026-09" (muda de ano corretamente: "2026-01" - 1 = "2025-12")
export function shiftMonth(key: string, offset: number) {
  const year = Number(key.slice(0, 4))
  const month = Number(key.slice(5, 7))
  const date = new Date(Date.UTC(year, month - 1 + offset, 1))
  return date.toISOString().slice(0, 7)
}

// Primeiro e último dia do mês, como datas UTC (compatíveis com a coluna DATE).
export function monthBounds(key: string) {
  const year = Number(key.slice(0, 4))
  const month = Number(key.slice(5, 7))
  return {
    start: new Date(Date.UTC(year, month - 1, 1)),
    end: new Date(Date.UTC(year, month, 0)), // dia 0 do mês seguinte = último dia
  }
}

// "2026-11" -> "novembro de 2026"
export function monthLabel(key: string) {
  const { start } = monthBounds(key)
  return start.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

// "2026-11" -> "nov"
export function monthShortLabel(key: string) {
  const { start } = monthBounds(key)
  return start.toLocaleDateString("pt-BR", { month: "short", timeZone: "UTC" })
}

// Os últimos N meses terminando em endKey (do mais antigo ao mais recente).
export function lastMonths(count: number, endKey: string) {
  return Array.from({ length: count }, (_, index) =>
    shiftMonth(endKey, index - (count - 1))
  )
}

// Opções do seletor de mês: os últimos 12 meses (+ o escolhido, se for mais antigo).
export function monthOptions(selected: string, now: Date = new Date()) {
  const current = currentMonthKey(now)
  const keys = lastMonths(12, current).reverse() // do mais novo ao mais antigo
  if (!keys.includes(selected)) keys.push(selected)
  return keys.map((key) => ({ key, label: monthLabel(key) }))
}
