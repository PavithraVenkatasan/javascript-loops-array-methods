
// 1) Looping Through an Array


const numbers = [10, 20, 30, 40];

console.log("Using for loop:");
for (let i = 0; i < numbers.length; i++) 
{
    console.log(numbers[i]);
}

console.log("Using forEach:");
numbers.forEach(function (number) 
{
    console.log(number);
});

console.log("Using for...of:");
for (let number of numbers) 
{
    console.log(number);
}

console.log("Using for...in:");
for (let index in numbers) 
{
    console.log(numbers[index]);
}


// 2) Loop Through an Object


const student = {
    name: "Bala",
    age: 21,
    grade: "A",
};

for (let key in student)
{
    console.log(key, student[key]);
}


// 3) Using map()


const marks = [50, 60, 70, 80];

const updatedMarks = marks.map(function (mark) 
{
    return mark - 10;
});

console.log(updatedMarks);


// 4) Using filter()


const values = [5, 12, 8, 25, 3, 15];

const greaterThanTen = values.filter(function (value)
{
    return value > 10;
});

console.log(greaterThanTen);


// 5) Using reduce()


const nums = [5, 10, 15, 20];

const total = nums.reduce(function (sum, number) 
{
    return sum + number;
}, 0);

console.log(total);