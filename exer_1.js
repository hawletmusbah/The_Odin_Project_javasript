let add7;
add7 = function(a)
{
    return a+7
}
console.log(add7(10))

let multiply;
multiply = function(a,b)
{
    product = a*b;
    return product
}

console.log(multiply(3,4));

let capitalize;
capitalize = function(letter){
    let first = letter.charAt(0).toUpperCase();
    let rest = letter.slice(1);
    return first + rest;
}

console.log(capitalize("hawlet musbah"));

let lastletter;
lastletter = function(word)
{
    end_index = word.length - 1;
    return word.charAt(end_index);
}
console.log(lastletter("hawlet"));

