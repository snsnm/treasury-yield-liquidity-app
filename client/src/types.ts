export type YieldPoint = { term: string; yield: any }
export type YieldCurve = {
  asOfDate: string
  source: "treasury.gov"
  points: YieldPoint[]
}

export type Order = {
  id: string
  term: string
  amount: number
  createdAt: string
}
