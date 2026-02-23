// Demo Project Entry Point

function greet(name = 'World') {
  return `Hello, ${name}!`;
}

console.log(greet());
console.log('Demo project is running successfully!');

module.exports = { greet };
