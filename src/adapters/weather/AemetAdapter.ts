// import type { WeatherApiAdapter } from './WeatherApiAdapter'

// export const aemetAdapter: WeatherApiAdapter = {
// 	async getWeather(location: string) {
// 		// TODO: Implementar llamada real a la API de AEMET
// 		// Ejemplo ficticio:
// 		const response = await fetch(
// 			`https://opendata.aemet.es/opendata/api/observacion/convencional/datos/estacion/3195/?api_key=eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJqcm9ja2V0QGdtYWlsLmNvbSIsImp0aSI6IjIwMjUtMDYtMjRUMTQ6MjA6MjYrMDA6MDAiLCJpc3MiOiJBU1lOUE9SVCIsImlhdCI6MTczNzYyNjQyNiwiaWF0IjoxMzg0NjY2NDI2fQ.0000000000000000000000000000000000000000`,
// 		)
//     const data = await response.json()
//     console.log(data)
//     return data
// 		// return {
// 		//   temp: data.temp,
// 		//   description: data.weather
// 		// }
// 		// return {
// 		// 	temp: 20,
// 		// 	description: 'Despejado',
// 		// }
// 	},
// }

// interface Observacion {
// 	fint: string // fecha en ISO
// 	idema: string
// 	ta?: number // temperatura
// 	hr?: number // humedad relativa
// 	pres?: number // presión
// 	vv?: number // viento (velocidad media)
// 	vmax?: number // viento máx
// 	// Puedes ampliar según lo que devuelva la API
// }

// const API_KEY = 'tu_api_key_aquí' // reemplaza con tu API key real
// const API_URL = `https://opendata.aemet.es/opendata/api/observacion/convencional/datos/estacion/3195?api_key=${API_KEY}`

interface Observacion {
	fint: string
	ta?: number
	estadoCielo?: string // código del cielo
	idema: string
}

const API_KEY = 'tu_api_key'
const API_URL = `https://opendata.aemet.es/opendata/api/observacion/convencional/datos/estacion/3195?api_key=${API_KEY}`

const estadoCieloIconos: Record<string, { label: string; icon: string }> = {
	'11': { label: 'Despejado', icon: '☀️' },
	'12': { label: 'Poco nuboso', icon: '🌤️' },
	'13': { label: 'Nuboso', icon: '⛅' },
	'14': { label: 'Muy nuboso', icon: '🌥️' },
	'15': { label: 'Cubierto', icon: '☁️' },
	'16': { label: 'Niebla', icon: '🌫️' },
	'17': { label: 'Lluvia', icon: '🌧️' },
  '24': { label: 'Tormenta', icon: '⛈️' },
  '43': { label: 'Lluvia débil', icon: '🌦️' },
  '44': { label: 'Lluvia moderada', icon: '🌧️' },
  '45': { label: 'Lluvia fuerte', icon: '🌨️' },
  '46': { label: 'Lluvia intensa', icon: '🌩️' },
  '47': { label: 'Lluvia torrencial', icon: '🌪️' },
  '48': { label: 'Lluvia torrencial', icon: '🌪️' },
  '49': { label: 'Lluvia torrencial', icon: '🌪️' },
	// puedes completar con más códigos según documentación AEMET
}

fetch(API_URL)
	.then(res => res.json())
	.then(aemetRes => fetch(aemetRes.datos))
	.then(res => res.json() as Promise<Observacion[]>)
	.then(observaciones => {
		const ultima = observaciones.at(-1) // la más reciente
		if (!ultima || ultima.ta === undefined) throw new Error('No hay datos')

		const { ta, estadoCielo } = ultima
		const info = estadoCieloIconos[estadoCielo ?? ''] ?? {
			label: 'Desconocido',
			icon: '❓',
		}

		// Mostrar resultado en pantalla
		// const div = document.getElementById('weather')
		// if (div) {
		// 	div.innerHTML = `
    //     <p>Temperatura actual: <strong>${ta.toFixed(1)} ºC</strong></p>
    //     <p>Estado del cielo: <strong>${info.label}</strong> ${info.icon}</p>
    //   `
		// }
	})
	.catch(err => console.error('Error:', err))
