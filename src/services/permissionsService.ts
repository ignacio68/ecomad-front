import {
	openSettings,
	canOpenSettings,
	request,
	type Permissions,
	type RequestOptions,
} from '@nativescript-community/perms'

export const openApplicationsSettings = <T extends Permissions>(
	permission: T,
	options?: RequestOptions<T>,
) => {
	if (__ANDROID__) {
		openSettings()
	} else {
		request(permission, options)
	}
}

export const canOpenApplicationsSettings = () => canOpenSettings()
