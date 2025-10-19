import { formatDate } from "@/lib/date";
import { Card, CardContent } from "./ui/card";
import Image from "next/image";
import Text from "./ui/text";
import type { DailyForecast } from "@/lib/models/daily/daily.definition";
import useWeatherUtils from "./utils/useWeatherUtils";
import { cn } from "@/lib/utils";

interface WeatherItemCardProps {
  classes?: { card?: string };
  forecast?: DailyForecast;
}

function WeatherItemCard({ forecast, classes }: WeatherItemCardProps) {
  const { getPromedioTemperature, getWeatherIcon } = useWeatherUtils();

  if (!forecast) return null;

  return (
    <Card className={cn("p-0", classes?.card)}>
      <CardContent className="flex flex-wrap items-center gap-5 p-3 lg:p-5">
        <div className="relative bg-accent h-16 w-16 border rounded-full">
          <Image
            fill
            priority
            alt={forecast.Day.IconPhrase}
            className="object-contain p-4"
            src={getWeatherIcon(forecast)}
          />
        </div>
        <Text
          className="flex-1 md:flex- text-end md:text-start"
          variant={"title"}
        >
          {getPromedioTemperature(forecast)}°
        </Text>
        <Text
          variant={"muted"}
          className="flex items-center gap-2 flex-1 md:flex-0"
        >
          <span>{forecast.Temperature.Minimum.Value}°</span>
          <span>{"/"}</span>
          <span>{forecast.Temperature.Maximum.Value}°</span>
        </Text>
        <Text className="capitalize" variant={"subtitle"}>
          {formatDate(forecast.Date, "ddd DD")}
        </Text>
      </CardContent>
    </Card>
  );
}

export default WeatherItemCard;
