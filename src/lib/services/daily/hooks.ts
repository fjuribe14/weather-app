import { useQuery } from "@tanstack/react-query";
import type { DailyWeatherResponse } from "@/lib/models/daily/daily.definition";
import { fetchDailyWeather } from "./queries";

export const useDailyWeatherQuery = () => {
  return useQuery<DailyWeatherResponse | null>({
    queryKey: ["daily-weather"],
    queryFn: fetchDailyWeather,
  });
};
