import * as z from "zod";

export const CategorySchema = z.enum([
  "Bueno",
  "Moderado",
  "Poco saludable (sensible)",
]);
export type Category = z.infer<typeof CategorySchema>;

export const PhraseSchema = z.enum(["Agradable", "Caluroso", "Muy cálido"]);
export type Phrase = z.infer<typeof PhraseSchema>;

export const UnitSchema = z.enum(["C", "cm", "km/h", "mm", "W/m²"]);
export type Unit = z.infer<typeof UnitSchema>;

export const EnglishSchema = z.enum(["ESE", "SE", "SSE"]);
export type English = z.infer<typeof EnglishSchema>;

export const AirAndPollenSchema = z.object({
  Name: z.string(),
  Value: z.number(),
  Category: CategorySchema,
  CategoryValue: z.number(),
  Type: z.string().optional(),
});
export type AirAndPollen = z.infer<typeof AirAndPollenSchema>;

export const EvapotranspirationSchema = z.object({
  Value: z.number(),
  Unit: UnitSchema,
  UnitType: z.number(),
  Phrase: PhraseSchema.optional(),
});
export type Evapotranspiration = z.infer<typeof EvapotranspirationSchema>;

export const RelativeHumiditySchema = z.object({
  Minimum: z.number(),
  Maximum: z.number(),
  Average: z.number(),
});
export type RelativeHumidity = z.infer<typeof RelativeHumiditySchema>;

export const UvIndexFloatSchema = z.object({
  Minimum: z.number(),
  Maximum: z.number(),
});
export type UvIndexFloat = z.infer<typeof UvIndexFloatSchema>;

export const WetBulbTemperatureSchema = z.object({
  Minimum: EvapotranspirationSchema,
  Maximum: EvapotranspirationSchema,
  Average: EvapotranspirationSchema,
});
export type WetBulbTemperature = z.infer<typeof WetBulbTemperatureSchema>;

export const DirectionSchema = z.object({
  Degrees: z.number(),
  Localized: EnglishSchema,
  English: EnglishSchema,
});
export type Direction = z.infer<typeof DirectionSchema>;

export const DegreeDaySummarySchema = z.object({
  Heating: EvapotranspirationSchema,
  Cooling: EvapotranspirationSchema,
});
export type DegreeDaySummary = z.infer<typeof DegreeDaySummarySchema>;

export const MoonSchema = z.object({
  Rise: z.coerce.date(),
  EpochRise: z.number(),
  Set: z.coerce.date(),
  EpochSet: z.number(),
  Phase: z.string(),
  Age: z.number(),
});
export type Moon = z.infer<typeof MoonSchema>;

export const RealFeelTemperatureSchema = z.object({
  Minimum: EvapotranspirationSchema,
  Maximum: EvapotranspirationSchema,
});
export type RealFeelTemperature = z.infer<typeof RealFeelTemperatureSchema>;

export const SunSchema = z.object({
  Rise: z.coerce.date(),
  EpochRise: z.number(),
  Set: z.coerce.date(),
  EpochSet: z.number(),
});
export type Sun = z.infer<typeof SunSchema>;

export const HeadlineSchema = z.object({
  EffectiveDate: z.coerce.date(),
  EffectiveEpochDate: z.number(),
  Severity: z.number(),
  Text: z.string(),
  Category: z.string(),
  EndDate: z.coerce.date(),
  EndEpochDate: z.number(),
  MobileLink: z.string(),
  Link: z.string(),
});
export type Headline = z.infer<typeof HeadlineSchema>;

export const WindSchema = z.object({
  Speed: EvapotranspirationSchema,
  Direction: DirectionSchema,
});
export type Wind = z.infer<typeof WindSchema>;

export const DaySchema = z.object({
  Icon: z.number(),
  IconPhrase: z.string(),
  HasPrecipitation: z.boolean(),
  PrecipitationType: z.string().optional(),
  PrecipitationIntensity: z.string().optional(),
  ShortPhrase: z.string(),
  LongPhrase: z.string(),
  PrecipitationProbability: z.number(),
  ThunderstormProbability: z.number(),
  RainProbability: z.number(),
  SnowProbability: z.number(),
  IceProbability: z.number(),
  Wind: WindSchema,
  WindGust: WindSchema,
  TotalLiquid: EvapotranspirationSchema,
  Rain: EvapotranspirationSchema,
  Snow: EvapotranspirationSchema,
  Ice: EvapotranspirationSchema,
  HoursOfPrecipitation: z.number(),
  HoursOfRain: z.number(),
  HoursOfSnow: z.number(),
  HoursOfIce: z.number(),
  CloudCover: z.number(),
  Evapotranspiration: EvapotranspirationSchema,
  SolarIrradiance: EvapotranspirationSchema,
  RelativeHumidity: RelativeHumiditySchema,
  WetBulbTemperature: WetBulbTemperatureSchema,
  WetBulbGlobeTemperature: WetBulbTemperatureSchema,
  UVIndexFloat: UvIndexFloatSchema,
});
export type Day = z.infer<typeof DaySchema>;

export const DailyForecastSchema = z.object({
  Date: z.coerce.date(),
  EpochDate: z.number(),
  Sun: SunSchema,
  Moon: MoonSchema,
  Temperature: RealFeelTemperatureSchema,
  RealFeelTemperature: RealFeelTemperatureSchema,
  RealFeelTemperatureShade: RealFeelTemperatureSchema,
  HoursOfSun: z.number(),
  DegreeDaySummary: DegreeDaySummarySchema,
  AirAndPollen: z.array(AirAndPollenSchema),
  Day: DaySchema,
  Night: DaySchema,
  Sources: z.array(z.string()),
  MobileLink: z.string(),
  Link: z.string(),
});
export type DailyForecast = z.infer<typeof DailyForecastSchema>;

export const DailyWeatherResponseSchema = z.object({
  Headline: HeadlineSchema,
  DailyForecasts: z.array(DailyForecastSchema),
});
export type DailyWeatherResponse = z.infer<typeof DailyWeatherResponseSchema>;
