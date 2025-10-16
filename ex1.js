function sayHello() {
  return "Hello, World!";
}

function addNumbers() {
  return 5 + 3;
}

// Your function should work like this:

console.log(executeCallback(sayHello)); // Should output: "Hello, World!"

console.log(executeCallback(addNumbers)); // Should output: 8

function executeCallback(callback) {
  return callback();
}