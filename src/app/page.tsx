"use client";
import type { DailyForecast } from "@/lib/models/daily/daily.definition";
import { useDailyWeatherQuery } from "@/lib/services/daily";
import Text from "@/components/ui/text";
import Image from "next/image";
import { useMemo } from "react";
import WeatherMainCard from "@/components/WeatherMainCard";
import WeatherItemCard from "@/components/WeatherItemCard";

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
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        <Text variant={"muted"}>Cargando datos del clima...</Text>
      </div>
    );

  if (isError)
    return (
      <Text variant={"muted"} className="text-red-500">
        Error al cargar: {error?.message || "Error desconocido"}
      </Text>
    );

  return (
    <div className="h-auto flex flex-col gap-10 container mx-auto p-10">
      <div className="grid grid-cols-1 lg:grid-cols-7 flex-1 gap-10">
        <WeatherMainCard
          classes={{ card: "relative lg:col-span-3 h-fit" }}
          forecast={firstDay}
        />
        <div className="lg:col-span-4 flex flex-col gap-10">
          {nextDays?.map((day) => (
            <WeatherItemCard key={day.EpochDate} forecast={day} />
          ))}
        </div>
      </div>

      <div className="w-full flex flex-wrap items-center justify-center gap-5">
        <Text className="md:flex-1" variant={"muted"}>
          Copyright &copy; {new Date().getFullYear()} fudev
        </Text>
        <div className="relative w-2xs h-5 cursor-pointer">
          <Image
            fill
            priority
            alt="AccuWeather"
            className="object-center md:object-right object-contain"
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
