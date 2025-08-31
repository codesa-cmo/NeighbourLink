export type LatLng = { lat: number; lng: number }

const R_KM = 6371

export function toRad(deg: number) {
  return (deg * Math.PI) / 180
}

export function haversineKm(a: LatLng, b: LatLng) {
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const sinDLat = Math.sin(dLat / 2)
  const sinDLng = Math.sin(dLng / 2)

  const aa = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng
  const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa))
  return R_KM * c
}

export function roundCoord(value: number, decimals = 3) {
  const p = Math.pow(10, decimals)
  return Math.round(value * p) / p
}

export function roundLatLng(coords: LatLng, decimals = 3): LatLng {
  return { lat: roundCoord(coords.lat, decimals), lng: roundCoord(coords.lng, decimals) }
}
