// Step 2: Class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Step 3: Test the class
var myCar = new Car("Toyota", "Corolla", 2022);
console.log("Make: ".concat(myCar.make, ", Model: ").concat(myCar.model, ", Year: ").concat(myCar.year));
myCar.start();
// Output:
// Make: Toyota, Model: Corolla, Year: 2022
// Car engine started   
