const arr = [2, 4, 6, 8, 10, 12, 14, 16];
let found = false;
arr.forEach((num, index) => {
    if (num % 3 === 0) {
        console.log(`Number: ${num} , index ${index}`);
        found = true;
    }
});
if (!found) {
    console.log("The array is not divisible by 3");
}

const letters = ["A", "b", "C", "d", "X", "y"];
const result = letters.map((letter) => {
    if (letter === letter.toLocaleUpperCase()) {
        return ("U");
    } else {
        return ("L");
    }
});
console.log(result);

const arr2 = ['a', 'b', 'c', 'd', 'e', 'f'];
arr2.forEach((value, index) => {
    if (index % 2 === 0) {
        arr2[index] = index;
    }
});
console.log(arr2);


function getAdults(ages) {
    const result = ages.filter((age) => {
        return age > 18;
    });
    return result;
}
console.log(getAdults([12, 14, 22, 33, 44, 5]));


function removeIndex3(arr) {
    const newarr = [];
    arr.filter((value, index) => {
        if (index !== 3) {
            newarr.push(value);
        }
    });
    return newarr;
}
console.log(removeIndex3([2, 4, 1, 2, 7, 2, 8]));


let names = ["messi", "ronaldo"];
function addNames(newName) {
    names = [...names, newName];
}
addNames("neymar");
console.log(names);


const arr3 = ["messi", "mbappe", "neymar"];
const arr4 = ["zidan", "zlatan", "gigs"];
const merged = [...arr3, ...arr4];
console.log(merged);