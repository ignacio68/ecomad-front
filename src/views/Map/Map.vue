<script lang="ts" setup>
import { ref, onMounted } from 'nativescript-vue'
import Map from '@/components/Map/MapContainer.vue'
import { DEFAULT_DYNAMIC_MAP_OPTIONS } from '@/constants/map'
import type { DynamicMapOptions } from '@/types/map'
import { MapStyle } from '@nativescript-community/ui-mapbox'
import SVGButton from '@/components/UI/SVGButton.vue'
import { check } from '@nativescript-community/perms'
import { openApplicationsSettings } from '@/services/permissionsService'
import { showAndroidPermissionsModal } from '@/modals/AndroidPermissionsModal'
import { showPermissionsModal } from '@/modals/LocationPermissionsModal'
import { isAndroid } from '@nativescript/core/platform'
import { localize } from '@nativescript/localize'
import type { PermissionsModalProps } from '@/types/modals'

// Usamos el tipo importado
const mapOptions = ref<DynamicMapOptions>({ ...DEFAULT_DYNAMIC_MAP_OPTIONS })
const isUserLocation = ref(false)

onMounted(() => {
	console.log(localize('test'))
})

const navigateToUserLocation = async () => {
	const permissionStatus = await check('location', { precise: true })
	const isAuthorized = permissionStatus === 'authorized'

	if (isAuthorized) {
		// Aquí iría la lógica para centrar el mapa en la localización del usuario
		console.log('navigateToUserLocation: permiso concedido')
	} else {
		const modalProps: PermissionsModalProps = {
			title: localize('location-permissions-modal.title'),
			message: localize('location-permissions-modal.message'),
			okButtonText: localize('location-permissions-modal.ok-button'),
			cancelButtonText: localize('location-permissions-modal.cancel-button'),
		}
		if (isAndroid) {
			console.log(modalProps.title)
			const result = await showAndroidPermissionsModal(modalProps)
			if (result) openApplicationsSettings('location', { precise: true })
		} else {
			await showPermissionsModal(modalProps, 'location', { precise: true })
		}
	}
}

const toggleMapStyle = () => {
	const newStyle =
		mapOptions.value.style === MapStyle.LIGHT ? MapStyle.DARK : MapStyle.LIGHT
	mapOptions.value.style = newStyle
}
</script>

<template>
	<Frame>
		<Page actionBarHidden="true" backgroundUnderStatusBar="true">
			<GridLayout columns="*, auto" rows="*">
				<Map
					row="0"
					col="0"
					colSpan="2"
					rowSpan="2"
					:style="mapOptions.style"
					:center="mapOptions.center"
					:zoomLevel="mapOptions.zoomLevel"
					:showUserLocation="mapOptions.showUserLocation"
				/>
				<StackLayout
					columns="auto"
					rows="auto"
					col="1"
					row="0"
					class="pt-20 pr-4"
					orientation="vertical"
				>
					<SVGButton
						class="mb-4"
						buttonType="primary"
						@tap="navigateToUserLocation"
						src="~/assets/icons/user_location.svg"
					/>
					<SVGButton
						buttonType="primary"
						@tap="toggleMapStyle"
						src="~/assets/icons/maps.svg"
					/>
				</StackLayout>
			</GridLayout>
		</Page>
	</Frame>
</template>
