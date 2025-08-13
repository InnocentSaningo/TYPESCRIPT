// 1. Define the Vehicle interface
interface Vehicle {
  make: string; // Vehicle make (e.g., "Toyota")
  model: string; // Vehicle model (e.g., "Camry")
  year: number; // Manufacturing year
  start(): void; // Method that starts the vehicle
}

// 2. Implement the Car class that adheres to the Vehicle interface
class Car implements Vehicle {
  // Properties required by the Vehicle interface
  make: string;
  model: string;
  year: number;

  // Constructor to initialize the properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method as required by the interface
  start(): void {
    console.log("Car engine started");
  }
}

// 3. Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2022);

// 4. Call the start method to verify it works
myCar.start(); // Output: "Car engine started"

// 5. Additional verification
console.log(`My car is a ${myCar.year} ${myCar.make} ${myCar.model}`);
