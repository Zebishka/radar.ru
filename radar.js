let cars = [
    {number: "01 A 123 BC", brand: "Toyota", speed: 50, owner: "Ali", violations: 0},
    {number: "02 B 456 CD", brand: "BMW", speed: 75, owner: "Sara", violations: 1},
    {number: "03 C 789 DE", brand: "Mercedes", speed: 95, owner: "Olim", violations: 3},
    {number: "04 D 321 EF", brand: "Honda", speed: 120, owner: "Zebo", violations: 2}
];

let violators = [];
let totalFine = 0;

function checkCar(car) {
    if (car.speed <= 60) {
        return 0;
    } else if (car.speed <= 80) {
        return 100;
    } else if (car.speed <= 100) {
        return 300;
    } else {
        return 500;
    }
}

for (let car of cars) {
    let fine = checkCar(car);

    console.log(car.number, car.speed, fine);

    if (fine > 0) {
        violators.push(car);
        totalFine = totalFine + fine;
    }

    if (car.violations >= 3) {
        console.log("Машина отправляется на штрафстоянку");
    }
}

let fastest = cars[0];

for (let car of cars) {
    if (car.speed > fastest.speed) {
        fastest = car;
    }
}

console.log("Проверено машин:", cars.length);
console.log("Нарушителей:", violators.length);
console.log("Общий штраф:", totalFine);
console.log("Самая быстрая машина:", fastest.brand);