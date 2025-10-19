import Image from "next/image";

import type { DailyForecast } from "@/lib/models/daily/daily.definition";
import { formatDate } from "@/lib/date";
import { Card, CardContent } from "./ui/card";
import Text from "./ui/text";
import { ToggleThemeButton } from "./ToggleThemeButton";
import useWeatherUtils from "./utils/useWeatherUtils";

interface WeatherMainCardProps {
  classes?: { card?: string };
  forecast?: DailyForecast;
}

function WeatherMainCard({ forecast, classes }: WeatherMainCardProps) {
  const { getPromedioTemperature, getWeatherIcon } = useWeatherUtils();

  return (
    <Card className={classes?.card}>
      <ToggleThemeButton className="absolute top-5 right-5" />
      <CardContent className="flex flex-col items-center justify-center gap-5 p-3 lg:p-10">
        {forecast && (
          <>
            <div className="relative h-[15vh] w-[15vh] lg:h-[20vh] lg:w-[20vh] mt-auto lg:mb-5">
              <Image
                fill
                className="object-contain"
                alt={forecast.Day.IconPhrase}
                src={getWeatherIcon(forecast)}
              />
            </div>
            <Text variant={"title"} className="lg:text-8xl text-6xl">
              {getPromedioTemperature(forecast)}°
            </Text>
            <Text variant={"muted"} className="flex items-center gap-2">
              <span>{forecast.Temperature.Minimum.Value}°</span>
              <span>{"/"}</span>
              <span>{forecast.Temperature.Maximum.Value}°</span>
            </Text>
            <Text
              variant={"muted"}
              className="text-center max-w-3/5 lg:mb-10 mb-5"
            >
              {forecast.Day.LongPhrase}.
            </Text>

            <Text variant={"subtitle"}>Caracas, Venezuela.</Text>
            <Text variant={"small"} className="leading-0">
              {formatDate(forecast.Date, "LLLL")}
            </Text>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default WeatherMainCard;
