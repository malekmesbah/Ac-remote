let power = false;
let speed = 0;
let temp = 0;

function powerOn() {
    power = true;
    speed = 1;
    temp = 16;
}

function powerOff() {
    power = false;
    speed = 0;
    temp = 0;
}

function onOff() {
    if (power == false && speed == 0) {
        powerOn();
        console.log('AC is' + power + '  ' + 'fan speed is ' + speed + " " + 'temp is ' + temp);
    } else if (power == true && speed > 0) {
        powerOff();
        console.log('AC is off : 0')

    }
}

function increaseFan() {
    speed++;
    console.log('Fan speed is :' + speed)
}

function decreaseFan() {
    speed = speed - 2;
    console.log('Fan speed is :' + speed)
}


function fanSpeed() {
    if (power == true && speed < 3) {
        increaseFan();
        // console.log('Fan speed is :' + speed)
    } else if (power == true && speed >= 3) {
        decreaseFan();
        // console.log('Fan speed is :' + speed)
    }
}


function tempUp() {
    temp++;
    console.log('Fan temp is :' + temp)
}

function tempDown() {
    temp = temp - 1;
    console.log('Fan temp is :' + temp)
}


function highTemp() {
    if (power == true && temp < 24) {
        tempUp();
    }
}

function lowTemp() {
    if (power == true && temp > 16) {
        tempDown();
    }
}

// MALEK MESBAH
