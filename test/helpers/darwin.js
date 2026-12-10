const AppKitWindow = require('bare-app-kit/window')
const AppKitView = require('bare-app-kit/view')

const STYLE_MASK =
  AppKitWindow.StyleMask.Titled |
  AppKitWindow.StyleMask.Closable |
  AppKitWindow.StyleMask.Miniaturizable |
  AppKitWindow.StyleMask.Resizable

exports.Window = class Window {
  constructor(width, height) {
    this.native = new AppKitWindow(
      0,
      0,
      width,
      height,
      STYLE_MASK,
      AppKitWindow.BackingStoreType.Buffered,
      false
    )
    this.native.center()
  }

  content(view) {
    this.native.contentView = view.native

    return this
  }

  show() {
    this.native.makeKeyAndOrderFront()

    return this
  }
}

exports.View = class View {
  constructor() {
    this.native = new AppKitView()
  }
}
