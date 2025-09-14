export type AirQualityResponse = {
  results: Array<{
    location: string;
    city?: string;
    country?: string;
    coordinates?: { latitude: number; longitude: number };
    measurements?: Array<{ parameter: string; value: number; unit: string; lastUpdated: string }>;
  }>;
};

export async function fetchAirByCoords(latitude: number, longitude: number) {
  const params = new URLSearchParams({
    coordinates: `${latitude},${longitude}`,
    radius: String(10000),
    limit: String(10),
    sort: "desc",
    order_by: "lastUpdated",
  });
  const url = `https://api.openaq.org/v2/latest?${params.toString()}`;
  const res = await fetch(url, { next: { revalidate: 120 } });
  if (!res.ok) throw new Error(`OpenAQ error: ${res.status}`);
  const data: AirQualityResponse = await res.json();
  return data;
}


