import { api } from "@/lib/api";
import { env } from "@/lib/env";
import type { DailyWeatherResponse } from "@/lib/models/daily/daily.definition";

export async function fetchDailyWeather() {
  return await api.get<DailyWeatherResponse>({
    path: `/forecasts/v1/daily/5day/${env.NEXT_PUBLIC_ACCU_WEATHER_LOCATION_KEY}`,
  });
}
