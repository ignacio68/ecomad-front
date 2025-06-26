// apps/frontend/src/adapters/weather/WeatherApiAdapter.ts
// Tipo funcional para el adapter de APIs de tiempo
export type WeatherApiAdapter = {
	getWeather: (
		location: string,
	) => Promise<{ temp: number; description: string }>
}
