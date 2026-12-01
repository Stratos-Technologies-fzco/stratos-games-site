// Which tune fits where the player is. Kept apart from the audio code so it can be tested without a browser.

/** Evening music from 18:00 to 05:59 (the player's own clock). */
export const isEvening = (hour = new Date().getHours()) => hour >= 18 || hour < 6;

/** Title music on the home screen, the market tune in the market, the farm tune by day and the evening tune at night. */
export function musicFor(screen: string, marketOpen: boolean, hour = new Date().getHours()): string {
  if (screen !== 'game') return 'music_title';
  if (marketOpen) return 'music_market';
  return isEvening(hour) ? 'music_evening' : 'music_farm_day';
}
