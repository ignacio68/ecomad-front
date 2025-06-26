import type { WeatherApiAdapter } from '../../adapters/weather/WeatherApiAdapter'
import { aemetAdapter } from '../../adapters/weather/AemetAdapter'

const adapter: WeatherApiAdapter = aemetAdapter

export const getWeather = (location: string) => adapter.getWeather(location)
