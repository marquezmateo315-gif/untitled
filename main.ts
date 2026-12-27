// Button A: Close the hand
input.onButtonPressed(Button.A, function () {
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 1, 120, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 2, 120, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 3, 120, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 4, 120, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 5, 120, 500)
})
// Button B: Open the hand
input.onButtonPressed(Button.B, function () {
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 1, 60, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 2, 60, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 3, 60, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 4, 60, 500)
    StartbitV2.setPwmServo(StartbitV2.startbit_servorange.range1, 5, 60, 500)
})
StartbitV2.startbit_Init()
basic.showString("READY")
