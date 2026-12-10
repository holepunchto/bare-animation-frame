const GTKApplication = require('bare-gtk/application')
const GTKWindow = require('bare-gtk/window')
const GTKFixed = require('bare-gtk/fixed')

exports.Window = class Window {
  constructor(width, height) {
    this.native = new GTKWindow()
    this.native.defaultWidth = width
    this.native.defaultHeight = height

    GTKApplication.getDefault().addWindow(this.native)
  }

  content(view) {
    this.native.child = view.native

    return this
  }

  show() {
    this.native.visible = true

    return this
  }
}

exports.View = class View {
  constructor() {
    this.native = new GTKFixed()
  }
}
