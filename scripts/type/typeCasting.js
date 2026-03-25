// Приведение типов JS
// JavaScript имеет динамическую типизацию, что означает, что переменные могут менять свой тип данных в процессе выполнения программы. Приведение типов (type casting) - это процесс преобразования значения из одного типа данных в другой. В JavaScript существует два вида приведения типов: неявное и явное.

// 1. К строке (String)
const num = 42;
const strNum = String(num);
console.log(strNum); // "42"
console.log(typeof strNum); // "string"
// 2. К числу (Number)
const str = "123";
const numStr = Number(str);
console.log(numStr); // 123
console.log(typeof numStr);         
// 3. К булеву типу (Boolean)
const emptyStr = "";
const boolEmptyStr = Boolean(emptyStr);
console.log(boolEmptyStr); // false
console.log(typeof boolEmptyStr); // "boolean"   
// 4. К объекту (Object) 
const bool = true;
const objBool = Object(bool);
console.log(objBool); // [Boolean: true]
console.log(typeof objBool);    
// 5. К символу (Symbol)       
const sym = Symbol('id');  
const symStr = String(sym);
console.log(symStr); // "Symbol(id)"
console.log(typeof symStr);

// Неявное приведение типов
const result1 = '5' + 10;   
console.log(result1); // "510" - число 10 неявно приводится к строке "10"
const result2 = '5' - 10;
console.log(result2);   



// -5 - строка '5' неявно приводится к числу 5, и выполняется вычитание
const result3 = '5' * 2;
console.log(result3);       

// 10 - строка '5' неявно приводится к числу 5, и выполняется умножение
const result4 = '5' / 2;
console.log(result4);      // 2.5 - строка '5' неявно приводится к числу 5, и выполняется деление
const result5 = '5' > 3;
console.log(result5);      // true - строка '5' неявно приводится к числу 5, и выполняется сравнение
const result6 = '5' == 5;
console.log(result6);
// true - строка '5' неявно приводится к числу 5, и выполняется сравнение по значению (==)
const result7 = '5' === 5;
console.log(result7);     // false - строка '5' неявно приводится к числу 5, но сравнение по типу (===) возвращает false, так как типы данных разные


