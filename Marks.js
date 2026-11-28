let Marks = [85, 97, 44, 37, 76, 60];
let sum = 0;
let avg = 0.0;

for(let i = 0; i < Marks.length; i++){
    sum = sum + Marks[i];
}

avg = sum / Marks.length;

console.log("Average Marks of entire Class is: ", avg);
