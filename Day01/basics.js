const name = "Kimhong";
let score = 0;
score += 10;

console.log(`Hello ${name}, score: ${score}`);

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) console.log(i, "is even");
    else console.log(i, "is odd");
}

let n = 1;
while (n < 11) {
    console.log("Countdown: ", n);
    n++;
}