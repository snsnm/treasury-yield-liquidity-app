export const TERMS = [
  "BC_1MONTH",
  "BC_2MONTH",
  "BC_3MONTH",
  "BC_4MONTH",
  "BC_5MONTH",
  "BC_6MONTH",
  "BC_7MONTH",
  "BC_8MONTH",
  "BC_9MONTH",
  "BC_1YEAR",
  "BC_2YEAR",
  "BC_3YEAR",
  "BC_4YEAR",
  "BC_5YEAR",
  "BC_6YEAR",
] as const;

export type Term = typeof TERMS[number]

export const TERM_LABELS: Record<Term, string> = {
  BC_1MONTH: "1M",
  BC_2MONTH: "2M",
  BC_3MONTH: "3M",
  BC_4MONTH: "4M",
  BC_5MONTH: "5M",
  BC_6MONTH: "6M",
  BC_7MONTH: "7M",
  BC_8MONTH: "8M",
  BC_9MONTH: "9M",
  BC_1YEAR: "1Y",
  BC_2YEAR: "2Y",
  BC_3YEAR: "3Y",
  BC_4YEAR: "4Y",
  BC_5YEAR: "5Y",
  BC_6YEAR: "6Y",
}

  
export type YieldPoint = { term: string; yield: any }; 

export type YieldCurve = {
  asOfDate: string // YYYY-MM-DD
  source: "treasury.gov"
  points: YieldPoint[]
}

export type Order = {
  id: string,
  term: string,
  amount: number,
  createdAt: string // YYYY-MM-DD
}
