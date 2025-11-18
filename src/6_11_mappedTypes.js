// ? Mapped Types
// map
var arrayOfNum = [1, 4, 6];
var arrayOfString = ['1', '4', '6'];
var arrayOfStringUsingMap = arrayOfNum.map(function (num) { return num.toString(); });
console.log(arrayOfStringUsingMap);
