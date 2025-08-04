// Part 1
function Bicycle(name, model, color, weight) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.weight = weight;

    this.ride = function(){
        console.log(`${this.name} Dikayuh.`);
    };
    this.stop = function(){
        console.log(`${this.name} Sedang Mengerem`);
    };
}

let bicycle1 = new Bicycle("United", 2020, "silver", "6kg");
let bicycle2 = new Bicycle("Bmx", 2021, "Avocado", "4kg");

bicycle1.ride();
bicycle1.stop();
console.log("----------------------");
bicycle2.ride();
bicycle2.stop();

// Part 2
class Bike {
    constructor(name, model, color){
        this.name = name;
        this.model = model;
        this.color = color;
    }
    
    start(){
        console.log(`${this.name} Dikayuh.`);
    }

    drive(){
        console.log(`${this.name} Berjalan.`);
    }
}

    let bike1 = new Bike("United", 2020, "blue");
    bike1.start();
    bike1.drive();

// Part 3
class Campus {
    constructor(name, nim, major, year){
        this.name = name;
        this.nim = nim;
        this.major = major;
        this.year = year;
    }
    
    introduce() {
        console.log(`Halo Saya ${this.name}, NIM ${this.nim}, Mahasiswa ${this.major} Angkatan ${this.year}`);
    }

    isSenior() {
        return this.year < 2025;
    }

}
    let campus1 = new Campus("Mulyono","01112","Data Science",2026 );
    campus1.introduce();
    console.log(campus1.isSenior());

    