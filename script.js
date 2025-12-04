let laptop = {
    brand: "laptop",
    price: 10000,
    start: function () {
        console.log("Laptop Started");
    },
    incPrice: function () {
        let increment = Math.floor((this.price * 10) / 100)
        this.price += increment;
    }
}

// Until there are less laptop its ok but when it increases in number we have to create similar looking objects multiple times it will make the code messy

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    printInfo() {
        console.log(`Name of Employee: ${this.name} and salary is ${this.salary}`);
    }
}

let emp1 = new Employee("Sam", 20000)
let emp2 = new Employee("Sandy", 10000)
let emp3 = new Employee("Mandy", 200)

emp1.salary = 30000
// emp1.printInfo()
// emp2.printInfo()
// emp3.printInfo()

// This is way better than creating multiple objects which are similar also they have a prototype where they share the printInfo method which is common among them. It helps us to reuse code again and again


class BankAccount {
    constructor(accountHolderName, balance) {
        this.accountHolderName = accountHolderName;
        this.balance = balance
    }

    deposit(amt) {
        this.balance += amt;
    }
}

let acc1 = new BankAccount("Samantha", 5000)
let acc2 = new BankAccount("Nagatha", 1500)

acc1.deposit(500)
// console.log("Balance of Account 1:", acc1.balance)
// console.log("Balance of Account 2:", acc2.balance)

// Second account didn't get affected as we are updating the balance for the first account and balance is different for each instance of class.

let profile = {
    username: "Chandan",
    printName: function () {
        console.log("Username:", this.username)
    }
}

// profile.printName()

let profName = profile.printName
// profName()

let profName2 = profile.printName.bind(profile)
// profName2()

// The value of this in an es5 function in global context is window while the value of this in an es5 function in object context is the object itself so that's what is happening here by assigning it to a variable we are calling it in global context which causes it to be undefined and that's why I used bind to bind the this value to profile object

function Vehicle(type, wheels) {
    this.type = type;
    this.wheels = wheels;

    // this.run = function() {
    //     console.log(this.type+" is running")
    // }
}

Vehicle.prototype.run = function () {
    console.log(this.type + " is running")
}

let veh1 = new Vehicle("Motorcycle", 2);
let veh2 = new Vehicle("Car", 4)

// console.log(veh1.run === veh2.run) 
// veh1.run()
// veh2.run()

// Protoype makes the run function to be in shared memory as it is common function among the vehicles. If we don't define it in prototype every instance will have a copy of run which will consume more space

function showBrand() {
    console.log(this.brand)
}
let brand1 = {
    brand: "Armani"
}

let brand2 = {
    brand: "M&M"
}

// showBrand.call(brand1)
// showBrand.call(brand2)

// Call is binding the function with brand1 and brand2 object and executing the function which changes the value of this to brand1 and brand2

function introduce(city, role) {
    console.log(city, role, this.name)
}

let nameObj = {
    name: "Sunny"
}

// introduce.apply(nameObj, ["Mumbai", "Designer"])
// Apply is similar to call in a way that it binds the this value with a specified object just the way of passing argument differs

function greet() {
    console.log("Hello!", this.name);
}

let observe = greet.bind(nameObj)
// observe()

// Bind is similar to call just that it returns a function and doesn't executes it immediately we can later call which is useful if we want to execute it whenever we want.