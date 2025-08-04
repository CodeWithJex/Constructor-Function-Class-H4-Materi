Part1
function Car(name, model, color, weight) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.weight = weight;

    this.start = function(){
        console.log(`${this.name} Dinyalakan.`);
    };
    this.drive = function(){
        console.log(`${this.name} Sedang Berjalan`);
    };
}

let car1 = new Car("Toyota", 2020, "blue", "1000kg");
let car2 = new Car("Honda", 2021, "red", "950kg");

car1.start();
car2.drive();


Part 2
function Car(name, model, color, weight) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.weight = weight;

    this.start = function(){
        console.log(`${this.name} Dinyalakan.`);
    };
    this.drive = function(){
        console.log(`${this.name} Sedang Berjalan`);
    };
}

let car1 = new Car("Toyota", 2020, "blue", "1000kg");
let car2 = new Car("Honda", 2021, "red", "950kg");

car1.start();
car2.drive();


Part 3
class Car {
    constructor(name, model, color){
        this.name = name;
        this.model = model;
        this.color = color;
    }
    
    start(){
        console.log(`${this.name} Dinyalakan.`);
    }

    drive(){
        console.log(`${this.name} Berjalan.`);
    }
}

    let car1 = new Car("Toyota", 2020, "blue");
    car1.start();
