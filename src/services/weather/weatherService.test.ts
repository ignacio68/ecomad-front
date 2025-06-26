import { describe, it, expect } from 'vitest'
import { getWeather } from './weatherService'

describe('weatherService', () => {
	it('should return weather data from the adapter', async () => {
		const result = await getWeather('Madrid')
		expect(result).toEqual({
			temp: 20,
			description: 'Despejado',
		})
	})
})
