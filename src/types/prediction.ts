export interface WeatherFeatures {
  tempRangeF: number;
  dewpointRangeF: number;
  hasPrecip: number;
  hasSnow: number;
  highWind: number;
}

export interface PredictionResponse {
  prevision: string;
  probabilidad: number;
  clima: WeatherFeatures;
}
