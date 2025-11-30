export class CDInfoLoader {
  static async fromDiscID(discID: string) {
    const url = `https://musicbrainz.org/ws/2/discid/${discID}?fmt=json&inc=`;

    const result = await fetch(url, {
      headers: {
        'User-Agent': `BrainzToCDDB/0.0.1 (${import.meta.env.VITE_EMAIL})`
      }
    });
    
    return await result.json();
  }
}
