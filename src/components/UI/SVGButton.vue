<script setup lang="ts">
import { computed, watchEffect, ref } from 'nativescript-vue'
import { SVGView } from '@nativescript-community/ui-svg'

const props = defineProps<{
	buttonType: string
	src: string
	iconSize?: string
	backgroundColor?: string
}>()

const layerStyles = ref('')
const colorClassMap: Record<string, string> = {
	primary: 'bg-primary',
	secondary: 'bg-secondary',
	tertiary: 'bg-tertiary',
	// Agrega aquí más colores si los necesitas
}

watchEffect(() => {
	switch (props.buttonType) {
		case 'primary':
			layerStyles.value = `rounded-lg bg-white border border-black/20 w-12 h-12`
			break
		case 'secondary':
			layerStyles.value = `rounded-lg bg-secondary border border-black/10 w-12 h-12`
			break
		case 'tertiary':
			layerStyles.value = `rounded-lg bg-tertiary border border-black/10 w-12 h-12`
			break
	}
})

// const getLayerStyles = computed(() => {
// 	switch (props.buttonType) {
// 		case 'primary':
// 			return `rounded-lg bg-primary border border-black/10 w-120 h-12`
// 		case 'secondary':
// 			return `rounded-lg bg-secondary border border-black/10 w-120 h-12`
// 		case 'tertiary':
// 			return `rounded-lg bg-tertiary border border-black/10 w-120 h-12`
// 	}
// })

const getSVGIconStyles = computed(() => {
	return `m-2 h-${props.iconSize} w-${props.iconSize}`
})
const emit = defineEmits(['tap'])
</script>

<template>
	<StackLayout :class="layerStyles" @tap="emit('tap')"">

		<SVGView :src="props.src" :class="`${getSVGIconStyles}`"  />
	</StackLayout>
</template>
