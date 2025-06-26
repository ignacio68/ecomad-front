import { describe, it, expect } from 'vitest'
import { aemetAdapter } from './AemetAdapter'

describe('aemetAdapter', () => {
	it('should return mock weather data', async () => {
		const result = await aemetAdapter.getWeather('Madrid')
		expect(result).toEqual({
			temp: 20,
			description: 'Despejado',
		})
	})
})
