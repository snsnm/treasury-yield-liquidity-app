import { XMLParser } from 'fast-xml-parser';
import { YieldCurve, YieldPoint, TERMS, TERM_LABELS } from '../types/domain';

const BASE_URL = "https://home.treasury.gov"
const ENDPOINT = "/resource-center/data-chart-center/interest-rates/pages/xml"
const CACHE_MS = 1000 * 60 * 60 * 24; // 24 hours

let cache: { year: number; fetchedAt: number; curve: YieldCurve } | null = null;

export async function fetchLatestTreasuryYieldCurve(): Promise<YieldCurve> {
  const year = new Date().getUTCFullYear();

  if (cache && cache.year === year && Date.now() - cache.fetchedAt < CACHE_MS) {
    console.log(`Returning cached curve for year ${year} because it was fetched less than ${CACHE_MS}ms ago`)
    return cache.curve
  }

  const url = new URL(BASE_URL + ENDPOINT);
  url.searchParams.set("data", "daily_treasury_yield_curve");
  url.searchParams.set("field_tdr_date_value", String(year));

  const resp = await fetch(url.toString(), {
    headers: { "accept": "application/xml,text/xml;q=0.9,*/*;q=0.8" }
  });

  if (!resp.ok) {
    throw new Error(`Treasury feed failed: ${resp.status} ${resp.statusText}`)
  }

  const xml = await resp.text()

  const parser = new XMLParser({
    ignoreAttributes: false,
    removeNSPrefix: true
  })

  const parsed = parser.parse(xml);

  const entries = normalizeToArray(parsed?.feed?.entry)

  if (entries.length === 0) {
    throw new Error("Treasury feed returned no entries")
  }

  // Map each entry into {date, points}, then take the latest date.
  const curves: YieldCurve[] = entries
    .map((entry: any) => {
      const props = entry?.content?.properties;

      if (!props) {
        console.error("No properties found for entry", entry?.id);
        return null;
      }
      const yieldDateTime = props?.NEW_DATE?.['#text'];

      const yieldDate = parseTreasuryDate(yieldDateTime)
      if (!yieldDate) return null

      const points: YieldPoint[] = []
      
      for (const key of TERMS) {        // get the yield value from the property
        const yieldValue = props?.[key]?.['#text'];  
        if (!yieldValue) continue;
        const point = {
          term: TERM_LABELS[key],
          yield: yieldValue
        };  
        points.push(point);
      }

      return {
        asOfDate: yieldDate,
        source: "treasury.gov",
        points
      } satisfies YieldCurve
    })
    .filter(Boolean) as YieldCurve[]

  if (curves.length === 0) {
    throw new Error("Could not parse yield curve entries from Treasury XML")
  }

  curves.sort((a, b) => a.asOfDate.localeCompare(b.asOfDate))
  const latestCurve = curves[curves.length - 1]
  console.log('--------------------------------');
  console.dir(latestCurve, { depth: null, colors: true })

  cache = { year, fetchedAt: Date.now(), curve: latestCurve } //update our cache

  return latestCurve;
}

function normalizeToArray<T>(value: T | T[] | undefined | null): T[] {
  if (!value) return []
  return Array.isArray(value) ? value : [value]
}

function parseTreasuryDate(yieldDateTime: any): string | null {
  if (!yieldDateTime) return null

  // Convert to JS Date
  const date = new Date(yieldDateTime)

  if (isNaN(date.getTime())) return null

  // Return ISO date only (YYYY-MM-DD)
  return date.toISOString().slice(0, 10)
}
