// Всего 8 типов

// 1.string

const favoriteDrink = "Tea";
console.log(typeof favoriteDrink);

// 2.number

const age = 21;
console.log(typeof age);

// 3. boolean

const isYouLier = false;
console.log(typeof isYouLier);

// 4. null - пусто, значение не известно

const majorLazerFeat = null;
console.log(majorLazerFeat);

// 5. undefined - ЗНАЧЕНИЕ НЕ ПРИСВОЕНО

let myWorkIs;
console.log(typeof myWorkIs);

// 6. object

const person = {
    age:21,
    name:'Egor'
}
console.log(typeof person);

// 7. symbol - уникальный идентификатор

const id = Symbol('id');
console.log(typeof id);

// 8. bigint - для больших чисел

const bigNumber = 1234567890123456789012345678901234567890n;
console.log(typeof bigNumber);

// Исключения
console.log(typeof null); // object - это ошибка в языке, но так было с самого начала и менять уже нельзя
console.log(typeof NaN); // number - NaN означает "Not a Number", но его тип данных - число, это тоже особенность языка
console.log(typeof function(){}); // function - функции в JavaScript имеют свой собственный тип данных, который называется "function", хотя технически это объект.