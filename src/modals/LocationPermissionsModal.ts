import { Dialogs } from '@nativescript/core'
import { openApplicationsSettings } from '@/services/permissionsService'
import type { RequestOptions, Permissions } from '@nativescript-community/perms'
import type { PermissionsModalProps } from '@/types/modals'

export const showPermissionsModal = async <T extends Permissions>(
	props: PermissionsModalProps,
	permission: T,
	options?: RequestOptions<T>,
) => {
	await Dialogs.alert({
		title: props.title,
		message: props.message,
		okButtonText: props.okButtonText,
		cancelable: false,
	})
	openApplicationsSettings(permission, options)
}
