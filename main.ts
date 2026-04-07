input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . # . .
        . # . . .
        # . . . .
        . # . . .
        . . # . .
        `)
    grad = 0
    for (let index = 0; index < 20; index++) {
        grad += 10
        pins.servoWritePin(AnalogPin.P0, grad % 180)
        basic.pause(1000)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . # . .
        . . . # .
        . . . . #
        . . . # .
        . . # . .
        `)
    grad = 0
    for (let index = 0; index < 20; index++) {
        grad += 10
        pins.servoWritePin(AnalogPin.P1, grad % 180)
        serial.writeValue("x", grad)
        basic.pause(1000)
    }
    pins.servoWritePin(AnalogPin.P1, 90)
})
let grad = 0
basic.showLeds(`
    . . . . .
    . # . # .
    # . . . #
    . # . # .
    . . . . .
    `)
basic.forever(function () {
	
})
