const people = [
  { name: "Alice", surname: "Smith", age: 28, salary: 52000 },
  { name: "Bob", surname: "Johnson", age: 34, salary: 61000 },
  { name: "Carla", surname: "Martinez", age: 25, salary: 48000 },
  { name: "David", surname: "Lee", age: 41, salary: 73000 },
  { name: "Eva", surname: "Brown", age: 30, salary: 56000 }
];

function myFilter(array, callback) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}


Array.prototype.myEvery = function(callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (!callback(this[i], i, this)) {
      return false;
    }
  }

  return true;
};


Array.prototype.mySome = function(callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return true;
    }
  }

  return false;
};

const highEarner = people.mySome(person => person.salary > 70000);
console.log("Is there any high earner (salary > 70000)?", highEarner); // true
