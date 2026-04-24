export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lng}&key=${process.env.OPENCAGE_API_KEY}&language=en&countrycode=in`
    )
    const data = await res.json()
    const comp = data.results?.[0]?.components
    if (!comp) return `${lat}, ${lng}`
    
    // Fallbacks to avoid returning purely empty pieces
    const area = comp.suburb || comp.neighbourhood || '';
    const city = comp.city || comp.town || comp.county || '';
    const state = comp.state || '';
    
    const parts = [area, city, state].filter(Boolean);
    if (parts.length === 0) return `${lat}, ${lng}`;
    return parts.join(', ');
  } catch (error) {
    console.error("Reverse geocoding failed", error);
    return `${lat}, ${lng}`;
  }
}
