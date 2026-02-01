export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to fetch locations: ${res.status} ${res.statusText}`);
    }
    const locations = await res.json() as ShallowLocations;
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const res = await fetch(`${PokeAPI.baseURL}/location/${locationName}`);
    if (!res.ok) {
      throw new Error(
        `Failed to fetch location "${locationName}": ${res.status} ${res.statusText}`
      );
    }
    const location = await res.json() as Location;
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