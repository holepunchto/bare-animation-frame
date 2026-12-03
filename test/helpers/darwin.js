const AppKitWindow = require('bare-app-kit/window')
const AppKitView = require('bare-app-kit/view')

const STYLE_MASK =
  AppKitWindow.STYLE_MASK.TITLED |
  AppKitWindow.STYLE_MASK.CLOSABLE |
  AppKitWindow.STYLE_MASK.MINIATURIZABLE |
  AppKitWindow.STYLE_MASK.RESIZABLE

exports.Window = class Window {
  constructor(width, height) {
    this.native = new AppKitWindow({ width, height, styleMask: STYLE_MASK })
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
