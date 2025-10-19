"use client";
import type { DailyForecast } from "@/lib/models/daily/daily.definition";
import { useDailyWeatherQuery } from "@/lib/services/daily";
import Text from "@/components/ui/text";
import { Card, CardContent } from "@/components/ui/card";
import { useMemo } from "react";
import Image from "next/image";
import { formatDate } from "@/lib/date";

export default function Home() {
  const { data, isLoading, isError, error } = useDailyWeatherQuery();

  const firstDay: DailyForecast | undefined = useMemo(
    () => data?.DailyForecasts?.[0],
    [data],
  );

  const nextDays: DailyForecast[] = useMemo(
    () => data?.DailyForecasts?.slice(1) || [],
    [data],
  );

  if (isLoading)
    return <Text variant={"muted"}>Cargando datos del clima...</Text>;

  if (isError)
    return (
      <Text variant={"muted"} className="text-red-500">
        Error al cargar: {error?.message || "Error desconocido"}
      </Text>
    );

  function getPromedioTemperature(day: DailyForecast) {
    return (
      (day.Temperature.Maximum.Value + day.Temperature.Minimum.Value) /
      2
    ).toFixed(0);
  }

  return (
    <div className="h-auto flex flex-col gap-10 container mx-auto pt-10 px-10">
      <span>
        <Text variant={"title"}>Clima</Text>
        <Text variant={"subtitle"}>
          Consulta el clima actual y el historial de días anteriores
        </Text>
      </span>

      <div className="grid grid-cols-1 lg:grid-cols-7 flex-1 gap-10">
        <Card className="lg:col-span-3 h-fit">
          <CardContent className="flex flex-col items-center justify-center gap-5 p-10">
            {firstDay && (
              <>
                <div className="relative h-[20vh] w-[20vh] mt-auto mb-5">
                  <Image
                    fill
                    alt={firstDay.Day.IconPhrase}
                    className="object-contain"
                    src={`https://www.accuweather.com/assets/images/weather-icons/v2a/${firstDay.Day.Icon}.svg`}
                  />
                </div>
                <Text variant={"title"} className="text-8xl">
                  {getPromedioTemperature(firstDay)}°
                </Text>
                <Text variant={"muted"} className="flex items-center gap-2">
                  <span>{firstDay.Temperature.Minimum.Value}°</span>
                  <span>{"/"}</span>
                  <span>{firstDay.Temperature.Maximum.Value}°</span>
                </Text>
                <Text variant={"muted"} className="text-center max-w-3/5 mb-10">
                  {firstDay.Day.LongPhrase}.
                </Text>

                <Text variant={"subtitle"}>Caracas, Venezuela.</Text>
                <Text variant={"small"} className="leading-0">
                  {formatDate(firstDay.Date, "LLLL")}
                </Text>
              </>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-4 flex flex-col gap-10">
          {/* <Text variant={"subtitle"}>Caracas, Venezuela.</Text> */}
          {nextDays?.map((day) => (
            <Card key={day.EpochDate} className="">
              <CardContent className="flex items-center gap-5">
                <div className="relative bg-accent h-16 w-16 border rounded-full">
                  <Image
                    fill
                    alt={day.Day.IconPhrase}
                    className="object-contain p-4"
                    src={`https://www.accuweather.com/assets/images/weather-icons/v2a/${day.Day.Icon}.svg`}
                  />
                </div>
                <Text variant={"title"}>{getPromedioTemperature(day)}°</Text>
                <Text
                  variant={"muted"}
                  className="flex items-center gap-2 flex-1"
                >
                  <span>{day.Temperature.Minimum.Value}°</span>
                  <span>{"/"}</span>
                  <span>{day.Temperature.Maximum.Value}°</span>
                </Text>
                <Text className="capitalize" variant={"subtitle"}>
                  {formatDate(day.Date, "ddd DD")}
                </Text>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="w-full flex items-center">
        <Text className="flex-1" variant={"muted"}>
          Copyright &copy; {new Date().getFullYear()} fudev
        </Text>
        <div className="relative w-2xs h-5 cursor-pointer">
          <Image
            fill
            alt="AccuWeather"
            className="object-right object-contain"
            onClick={() =>
              window.open("https://www.accuweather.com/", "_blank")
            }
            src={`https://dka575ofm4ao0.cloudfront.net/pages-transactional_logos/retina/53702/awx-logo.png`}
          />
        </div>
      </div>
    </div>
  );
}
