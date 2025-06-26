import {
	Application,
	setActivityCallbacks,
	AndroidActivityCallbacks,
	Utils,
} from '@nativescript/core'

@NativeClass()
@JavaProxy('com.ignaciolopezamor.ecomad.TransparentStatusBarActivity')
class TransparentStatusBarActivity extends androidx.appcompat.app
	.AppCompatActivity {
	public isNativeScriptActivity!: boolean

	private _callbacks!: AndroidActivityCallbacks

	onCreate(savedInstanceState: android.os.Bundle): void {
		Application.android.init(this.getApplication())
		this.isNativeScriptActivity = true
		if (!this._callbacks) {
			setActivityCallbacks(this)
		}

		this._callbacks.onCreate(
			this,
			savedInstanceState,
			this.getIntent(),
			super.onCreate,
		)

		this.setFullScreen()
	}

	setFullScreen() {
		const activity = Utils.android.getCurrentActivity()
		const window = activity.getWindow()
		const decorView = window.getDecorView()
		let uiOptions = decorView.getSystemUiVisibility()
		uiOptions =
			uiOptions |
			android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
			android.view.View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
			android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
		decorView.setSystemUiVisibility(uiOptions)
		window.setStatusBarColor(android.graphics.Color.TRANSPARENT)
		window.setFlags(
			android.view.WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
			android.view.WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
		)
		window.setNavigationBarColor(android.graphics.Color.TRANSPARENT)
	}

	onNewIntent(intent: android.content.Intent): void {
		this._callbacks.onNewIntent(
			this,
			intent,
			super.setIntent,
			super.onNewIntent,
		)
	}

	onSaveInstanceState(outState: android.os.Bundle): void {
		this._callbacks.onSaveInstanceState(
			this,
			outState,
			super.onSaveInstanceState,
		)
	}

	onStart(): void {
		this._callbacks.onStart(this, super.onStart)
	}

	onStop(): void {
		this._callbacks.onStop(this, super.onStop)
	}

	onDestroy(): void {
		this._callbacks.onDestroy(this, super.onDestroy)
	}

	onPostResume(): void {
		this._callbacks.onPostResume(this, super.onPostResume)
	}

	onBackPressed(): void {
		this._callbacks.onBackPressed(this, super.onBackPressed)
	}

	onRequestPermissionsResult(
		requestCode: number,
		permissions: Array<string>,
		grantResults: Array<number>,
	): void {
		this._callbacks.onRequestPermissionsResult(
			this,
			requestCode,
			permissions,
			grantResults,
			() => {
				// empty
			},
		)
	}

	onActivityResult(
		requestCode: number,
		resultCode: number,
		data: android.content.Intent,
	): void {
		this._callbacks.onActivityResult(
			this,
			requestCode,
			resultCode,
			data,
			super.onActivityResult,
		)
	}
}
