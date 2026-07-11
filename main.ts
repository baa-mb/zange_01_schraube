input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 0)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 120)
})
input.onButtonPressed(Button.AB, function () {
    lauf = true
})
basic.showIcon(IconNames.Yes)
pins.servoWritePin(AnalogPin.P0, 120)
basic.pause(2000)
let lauf = false
basic.forever(function () {
    if (lauf)
        for (let index = 5; index >= 0; index--) {
            basic.showNumber(index * 10)
            pins.servoWritePin(AnalogPin.P0, 10 * index)
            basic.pause(1000)
        }
})
