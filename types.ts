
export interface PredictionResponse {
  year: string;
  solarSystemState: string;
  humanStatus: string;
  technologicalMilestones: string[];
  cosmicThreats: string[];
  summary: string;
}

export interface PlanetData {
  id: string;
  name: string;
  color: string;
  distance: number;
  duration: string;
  description: string;
}

export enum TimelineEra {
  NEAR_FUTURE = "2100 - 2500",
  COLONIZATION = "2500 - 10000",
  GALACTIC = "10000 - 1000000",
  STELLAR_DEATH = "1 Billion+",
}

export interface PredictionState {
  loading: boolean;
  data: PredictionResponse | null;
  error: string | null;
}
