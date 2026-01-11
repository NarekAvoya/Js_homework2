const cars = [
    {name: "BMW",price: 45000,model: "BMW", year: 2023,used: false},
    {name :"BMW",price: 45000,model: "BMW", year: 2023,used: false},
    {name: "Chevrolet Malibu",price: 22000,model: "Malibu", year: 2020,used: true},
    {name: "Tesla Model 3", price: 55000,model: "Model 3",year: 2023,used: false},
    {name: "Mazda CX-5",price: 32000,model: "CX-5",year: 2022,used: true},
    {name: "Audi A4",price: 48000,model: "A4",year: 2023,used: false},
    {name: "Nissan Altima",price: 24000,model: "Altima",year: 2019, used: true},
    {name: "Hyundai Elantra",price: 20000,model: "Elantra", year: 2024,used: false},
]

// 1. Creating arrays to find the specific information about the cars


const CarValue = cars.map(cars => cars.price);// Array of car prices
const MostExpenisveCar = cars.sort((a,b) => b.price - a.price)[0];// Most expenisve car
const PriceOfBMW = cars.filter(cars => cars.name === "BMW").map(cars => cars.price).reduce((sum,price)=> sum +price,0)//Sum of BMW price
const UsedCars = cars.filter(cars => cars.used === true);//Array of used cars

