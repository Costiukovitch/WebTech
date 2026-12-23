"use strict";

function pickPropArray(arr, prop) {
  var result = [];

  for (var i = 0; i < arr.length; i++) {
    if (prop in arr[i]) {
      result.push(arr[i][prop]);
    }
  }

  return result;
} // Проверка


var students = [{
  name: 'Павел',
  age: 20
}, {
  name: 'Иван',
  age: 20
}, {
  name: 'Эдем',
  age: 20
}, {
  name: 'Денис',
  age: 20
}, {
  name: 'Виктория',
  age: 20
}, {
  age: 40
}];
console.log(pickPropArray(students, 'name')); // ['Павел', 'Иван', 'Эдем', 'Денис', 'Виктория']