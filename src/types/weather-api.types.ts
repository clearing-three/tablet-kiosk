/**
 * TypeScript interfaces for OpenWeatherMap One Call 3.0 API
 *
 * These interfaces define the structure of weather data received from
 * the OpenWeatherMap One Call 3.0 API, including current conditions,
 * daily forecasts, and weather descriptions.
 */

import { z } from 'zod'
import { REQUIRED_FORECAST_DAYS } from '../constants/weather.constants'

// Individual weather condition object
const WeatherConditionSchema = z.object({
  id: z.number(),
  main: z.string(),
  description: z.string(),
  icon: z.string(),
})

// Temperature object for daily forecasts
const DailyTemperatureSchema = z.object({
  day: z.number(),
  min: z.number(),
  max: z.number(),
  night: z.number(),
  eve: z.number(),
  morn: z.number(),
})

// Feels like temperature object for daily forecasts
const DailyFeelsLikeSchema = z.object({
  day: z.number(),
  night: z.number(),
  eve: z.number(),
  morn: z.number(),
})

// Current weather conditions
const CurrentWeatherSchema = z.object({
  dt: z.number(),
  sunrise: z.number(),
  sunset: z.number(),
  temp: z.number(),
  feels_like: z.number(),
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  uvi: z.number(),
  clouds: z.number(),
  visibility: z.number().optional(),
  wind_speed: z.number(),
  wind_deg: z.number(),
  wind_gust: z.number().optional(),
  weather: z.array(WeatherConditionSchema).nonempty(),
})

// Daily weather forecast
const DailyWeatherSchema = z.object({
  dt: z.number(),
  sunrise: z.number(),
  sunset: z.number(),
  moon_phase: z.number(),
  temp: DailyTemperatureSchema,
  feels_like: DailyFeelsLikeSchema,
  pressure: z.number(),
  humidity: z.number(),
  dew_point: z.number(),
  wind_speed: z.number(),
  wind_deg: z.number(),
  wind_gust: z.number().optional(),
  weather: z.array(WeatherConditionSchema).nonempty(),
  clouds: z.number(),
  pop: z.number(),
  rain: z.number().optional(),
  snow: z.number().optional(),
  uvi: z.number(),
})

// Complete API response structure
export const WeatherApiDataSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),
  current: CurrentWeatherSchema,
  daily: z.array(DailyWeatherSchema).min(REQUIRED_FORECAST_DAYS),
})

export type WeatherApiData = z.infer<typeof WeatherApiDataSchema>
export type DailyWeather = z.infer<typeof DailyWeatherSchema>

// API error response
export interface WeatherApiError {
  cod: string | number
  message: string
}
