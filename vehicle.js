//Implement the Car class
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
// Create an instance of Car
var myCar = new Car("Toyota", "Corolla", 2022);
// Call the start method
myCar.start();
// Step 5: Verify the properties
console.log("Car details: ".concat(myCar.make, " ").concat(myCar.model, " ").concat(myCar.year));
