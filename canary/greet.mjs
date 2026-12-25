export function greet(name) {
  name = String(name);
  if (name === '') name = 'you';
  return `Hello, ${name}!`;
}

console.log(greet(process.argv[2]));
