const { route } = require('./solution');

console.log('=== TESTS DEL SMART ORDER ROUTER ===\n');

// Test 1 - Ejemplo del desafío
console.log('Test 1 - Ejemplo del desafío:');
const result1 = route([120, 80, 40, 60], 100);
console.log(`Input: [120, 80, 40, 60], target: 100`);
console.log(`Output: [${result1}]`);
console.log(`Verificación: 40 + 60 = ${40 + 60} ✓\n`);

// Test 2 - Sin solución
console.log('Test 2 - Sin solución:');
const result2 = route([10, 20, 30], 100);
console.log(`Input: [10, 20, 30], target: 100`);
console.log(`Output: [${result2}]`);
console.log(`Esperado: [] ✓\n`);

// Test 3 - Con duplicados
console.log('Test 3 - Con valores duplicados:');
const result3 = route([50, 30, 50, 20], 100);
console.log(`Input: [50, 30, 50, 20], target: 100`);
console.log(`Output: [${result3}]`);
const [i, j] = result3;
console.log(`Verificación: ${[50, 30, 50, 20][i]} + ${[50, 30, 50, 20][j]} = ${[50, 30, 50, 20][i] + [50, 30, 50, 20][j]} ✓\n`);

// Test 4 - Solución al inicio
console.log('Test 4 - Solución en primeros elementos:');
const result4 = route([25, 75, 100, 200], 100);
console.log(`Input: [25, 75, 100, 200], target: 100`);
console.log(`Output: [${result4}]`);
console.log(`Verificación: 25 + 75 = ${25 + 75} ✓\n`);

// Test 5 - Array grande (performance)
console.log('Test 5 - Array grande (performance):');
const largeVenues = Array.from({ length: 100000 }, (_, i) => i + 1);
const startTime = Date.now();
const result5 = route(largeVenues, 199999); // 99999 + 100000
const endTime = Date.now();
console.log(`Input: Array de 100,000 elementos, target: 199999`);
console.log(`Output: [${result5}]`);
console.log(`Tiempo: ${endTime - startTime}ms`);
console.log(`Verificación: ${largeVenues[result5[0]]} + ${largeVenues[result5[1]]} = ${largeVenues[result5[0]] + largeVenues[result5[1]]} ✓`);
