import { Dialogs } from '@nativescript/core'
import type { PermissionsModalProps } from '@/types/modals'

export const showAndroidPermissionsModal = async (
	props: PermissionsModalProps,
) => {
	const result = await Dialogs.confirm({
		title: props.title,
		message: props.message,
		okButtonText: props.okButtonText,
		cancelButtonText: props.cancelButtonText,
	})
	return result
}
