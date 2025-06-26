import { createApp, registerElement } from 'nativescript-vue'
import { createPinia } from 'pinia'
import Map from './views/Map/Map.vue'
import { MapboxView } from '@nativescript-community/ui-mapbox'
import { SVGView } from '@nativescript-community/ui-svg'
// import SVGPlugin from '@nativescript-community/ui-svg/vue'
import { knownFolders } from '@nativescript/core'
console.log('Current app root:', knownFolders.currentApp().path)

const pinia = createPinia()
const app = createApp(Map)

registerElement('Mapbox', () => MapboxView)
registerElement('SVGView', () => SVGView)

// app.use(SVGPlugin as any)

app.use(pinia)
app.start()
