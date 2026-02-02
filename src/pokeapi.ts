import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  public cache: Cache;

  constructor() {
    // Set cache reap interval to 5 minutes (300,000 ms)
    this.cache = new Cache(300_000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = (pageURL && pageURL.trim() !== "") ? pageURL : `${PokeAPI.baseURL}/location`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
    }
    const locations = await res.json() as ShallowLocations;
    this.cache.add(url, locations);

    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(
        `Failed to fetch location "${locationName}": ${res.status} ${res.statusText}`
      );
    }
    const location = await res.json() as Location;
    this.cache.add(url, location);

    return location;
  }
}

export type ShallowLocations = {
  count: number,
  next: string,
  previous: string,
  results: {
    name: string,
    url: string
  }[]
};

export type Location = {
  id: number,
  name: string,
  region: {
    name: string,
    url: string
  },
  areas: {
    name: string,
    url: string
  }[],
  game_indices: {
    game_index: number,
    generation: {
      name: string,
      url: string
    }
  }[],
  names: {
    name: string,
    language: {
      name: string,
      url: string
    }
  }[]
};