const WinUIWindow = require('bare-win-ui/window')
const WinUICanvas = require('bare-win-ui/canvas')

exports.Window = class Window {
  constructor(width, height) {
    this.native = new WinUIWindow()
    this.native.appWindow.resizeClient(width, height)
  }

  content(view) {
    this.native.content = view.native

    return this
  }

  show() {
    this.native.activate()

    return this
  }
}

exports.View = class View {
  constructor() {
    this.native = new WinUICanvas()
  }
}
