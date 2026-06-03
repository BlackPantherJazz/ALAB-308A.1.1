// Part 1: Stack Overflow

let counter = 0;

function recurse() {
  counter++;
  recurse();
}

try {
  recurse();
} catch (e) {
  console.error(e.message);
  console.log("Maximum call stack size:", counter);
}
