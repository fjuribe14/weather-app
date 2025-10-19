import type { DailyForecast } from "@/lib/models/daily/daily.definition";

function useWeatherUtils() {
  function getPromedioTemperature(day: DailyForecast) {
    return (
      (day.Temperature.Maximum.Value + day.Temperature.Minimum.Value) /
      2
    ).toFixed(0);
  }

  function getWeatherIcon(day: DailyForecast) {
    return `https://www.accuweather.com/assets/images/weather-icons/v2a/${day.Day.Icon}.svg`;
  }

  return { getPromedioTemperature, getWeatherIcon };
}

export default useWeatherUtils;
