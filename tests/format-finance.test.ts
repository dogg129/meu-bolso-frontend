// Testes da lógica pura de datas e dinheiro (rodam sem banco e sem navegador):
//   npm test      (Node 22.18+ executa TypeScript diretamente)
import { test } from "node:test"
import assert from "node:assert/strict"
import {
  currentMonthKey,
  isValidDateInput,
  isValidMonthKey,
  lastMonths,
  monthBounds,
  monthOptions,
  parseMoney,
  shiftMonth,
  todayInput,
} from "../src/lib/format.ts"
import { buildMonthlySeries, summarize, toCents } from "../src/lib/finance.ts"

// ---- Datas / fuso America/Sao_Paulo (UTC-3, sem horário de verão desde 2019)
test("todayInput: 23:30 em Brasília ainda é o mesmo dia (UTC já é o dia seguinte)", () => {
  // 2026-11-28T02:30Z = 27/11/2026 23:30 em Brasília
  assert.equal(todayInput(new Date("2026-11-28T02:30:00Z")), "2026-11-27")
})
test("todayInput: 00:30 em Brasília já é o dia seguinte", () => {
  // 2026-11-28T03:30Z = 28/11/2026 00:30 em Brasília
  assert.equal(todayInput(new Date("2026-11-28T03:30:00Z")), "2026-11-28")
})
test("todayInput: virada de mês e de ano", () => {
  assert.equal(todayInput(new Date("2026-12-01T02:59:00Z")), "2026-11-30") // 23:59 de 30/11
  assert.equal(todayInput(new Date("2026-12-01T03:00:00Z")), "2026-12-01")
  assert.equal(todayInput(new Date("2027-01-01T02:59:00Z")), "2026-12-31") // 23:59 de 31/12
  assert.equal(todayInput(new Date("2027-01-01T03:00:00Z")), "2027-01-01")
})
test("currentMonthKey usa o mês de Brasília", () => {
  assert.equal(currentMonthKey(new Date("2026-12-01T02:59:00Z")), "2026-11")
  assert.equal(currentMonthKey(new Date("2026-12-01T03:00:00Z")), "2026-12")
})
test("shiftMonth atravessa o ano", () => {
  assert.equal(shiftMonth("2026-01", -1), "2025-12")
  assert.equal(shiftMonth("2026-12", 1), "2027-01")
  assert.equal(shiftMonth("2026-03", -14), "2025-01")
})
test("lastMonths(6) termina no mês dado e cruza o ano", () => {
  assert.deepEqual(lastMonths(6, "2026-02"), [
    "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02",
  ])
})
test("monthBounds: último dia (fevereiro comum, bissexto e dezembro)", () => {
  assert.equal(monthBounds("2026-02").end.toISOString().slice(0, 10), "2026-02-28")
  assert.equal(monthBounds("2028-02").end.toISOString().slice(0, 10), "2028-02-29")
  assert.equal(monthBounds("2026-12").end.toISOString().slice(0, 10), "2026-12-31")
  assert.equal(monthBounds("2026-12").start.toISOString().slice(0, 10), "2026-12-01")
})
test("monthOptions inclui o mês escolhido mesmo se for antigo", () => {
  const options = monthOptions("2020-05", new Date("2026-11-28T12:00:00Z"))
  assert.equal(options[0].key, "2026-11")
  assert.equal(options.length, 13)
  assert.equal(options.at(-1)?.key, "2020-05")
})
test("validações de data e mês", () => {
  assert.equal(isValidDateInput("2026-11-27"), true)
  assert.equal(isValidDateInput("2026-02-30"), false)
  assert.equal(isValidDateInput("0000-01-01"), false)
  assert.equal(isValidDateInput("2200-01-01"), false)
  assert.equal(isValidDateInput("27/11/2026"), false)
  assert.equal(isValidMonthKey("2026-13"), false)
  assert.equal(isValidMonthKey("2026-11"), true)
})

// ---- Dinheiro
test("parseMoney", () => {
  assert.equal(parseMoney("1.234,56"), "1234.56")
  assert.equal(parseMoney("50,5"), "50.50")
  assert.equal(parseMoney("R$ 10"), "10.00")
  assert.equal(parseMoney("0"), null)
  assert.equal(parseMoney("-10"), null)
  assert.equal(parseMoney("abc"), null)
  assert.equal(parseMoney("1.000"), null)
  assert.equal(parseMoney("1234567890123"), null) // 13 dígitos não cabem em NUMERIC(14,2)
  assert.equal(parseMoney("999999999999,99"), "999999999999.99")
})
test("toCents evita erro de ponto flutuante (0,1 + 0,2)", () => {
  assert.notEqual(0.1 + 0.2, 0.3) // o problema do float
  assert.equal(toCents("0.10") + toCents("0.20"), toCents("0.30"))
  assert.equal(toCents("19.99") * 3, 5997)
  assert.equal(toCents(null), 0)
})

// ---- Cenários financeiros
test("Cenário 1: 2000+500 receitas, 300+200 despesas", () => {
  const r = summarize(toCents("2000.00") + toCents("500.00"), toCents("300.00") + toCents("200.00"))
  assert.deepEqual(r, { income: 2500, expense: 500, balance: 2000 })
})
test("Cenário 2: receita em janeiro e despesa em fevereiro ficam em meses separados", () => {
  const rows = [
    { type: "INCOME" as const, amount: "1000.00", date: new Date("2026-01-15T00:00:00Z") },
    { type: "EXPENSE" as const, amount: "200.00", date: new Date("2026-02-10T00:00:00Z") },
  ]
  const [jan, fev] = buildMonthlySeries(rows, ["2026-01", "2026-02"])
  assert.deepEqual([jan.incomeCents, jan.expenseCents], [100000, 0])
  assert.deepEqual([fev.incomeCents, fev.expenseCents], [0, 20000])
})
test("Cenário 4: sem movimentações = tudo zerado", () => {
  assert.deepEqual(summarize(0, 0), { income: 0, expense: 0, balance: 0 })
  const series = buildMonthlySeries([], lastMonths(6, "2026-11"))
  assert.equal(series.length, 6)
  assert.ok(series.every((m) => m.incomeCents === 0 && m.expenseCents === 0))
})
test("Cenário 5: virada de mês e de ano", () => {
  const rows = [
    { type: "EXPENSE" as const, amount: "10.10", date: new Date("2026-12-31T00:00:00Z") },
    { type: "EXPENSE" as const, amount: "20.20", date: new Date("2027-01-01T00:00:00Z") },
    { type: "INCOME" as const, amount: "5.05", date: new Date("2026-11-30T00:00:00Z") },
  ]
  const [nov, dez, jan] = buildMonthlySeries(rows, ["2026-11", "2026-12", "2027-01"])
  assert.equal(nov.incomeCents, 505)
  assert.equal(dez.expenseCents, 1010)
  assert.equal(jan.expenseCents, 2020)
})
test("Saldo negativo e centavos", () => {
  const r = summarize(toCents("100.10"), toCents("250.35"))
  assert.equal(r.balance, -150.25)
})
