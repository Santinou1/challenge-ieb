# Smart Order Router - Solución

## Descripción del Problema

El desafío consiste en implementar un enrutador inteligente de órdenes para un broker. Dado un array de venues (exchanges) con sus acciones disponibles y una cantidad objetivo (target), debemos encontrar exactamente dos venues diferentes cuya suma de acciones sea igual al target.

## Solución Implementada

### Enfoque: HashMap (Map)

La solución utiliza un **Map** para lograr una búsqueda eficiente en una sola pasada del array.

#### Algoritmo

```
Para cada venue en el array:
  1. Calcular el complemento: complement = target - current
  2. Si el complemento ya existe en el Map:
     → Encontramos la solución: retornar [índice_guardado, índice_actual]
  3. Si no existe:
     → Guardar el valor actual en el Map: Map[current] = índice_actual
```

#### Ejemplo Paso a Paso

```javascript
venues = [120, 80, 40, 60]
target = 100

Iteración 0:
  current = 120
  complement = 100 - 120 = -20
  seen = {}
  → -20 no está en seen
  → Guardamos: seen = {120: 0}

Iteración 1:
  current = 80
  complement = 100 - 80 = 20
  seen = {120: 0}
  → 20 no está en seen
  → Guardamos: seen = {120: 0, 80: 1}

Iteración 2:
  current = 40
  complement = 100 - 40 = 60
  seen = {120: 0, 80: 1}
  → 60 no está en seen
  → Guardamos: seen = {120: 0, 80: 1, 40: 2}

Iteración 3:
  current = 60
  complement = 100 - 60 = 40
  seen = {120: 0, 80: 1, 40: 2}
  → ¡40 SÍ está en seen! (índice 2)
  → Retornamos [2, 3]

Verificación: venues[2] + venues[3] = 40 + 60 = 100 ✓
```

### Complejidad

- **Tiempo:** O(n) - Recorremos el array una sola vez
- **Espacio:** O(n) - En el peor caso guardamos n-1 elementos en el Map

### Ventajas de esta Solución

1. **Eficiente:** Una sola pasada del array (O(n))
2. **Simple:** Código claro y fácil de entender
3. **Escalable:** Funciona bien con arrays grandes (millones de elementos)
4. **Correcta:** Maneja todos los casos edge:
   - Sin solución → retorna []
   - Valores duplicados → usa índices diferentes
   - Solución al inicio o al final del array

### Alternativas Descartadas

#### Fuerza Bruta (O(n²))
```javascript
// NO RECOMENDADO - Muy lento para arrays grandes
for (let i = 0; i < venues.length; i++) {
  for (let j = i + 1; j < venues.length; j++) {
    if (venues[i] + venues[j] === target) {
      return [i, j];
    }
  }
}
```
**Problema:** Con 100,000 elementos haría 5 mil millones de comparaciones.

#### Ordenar + Two Pointers (O(n log n))
```javascript
// Requiere mantener índices originales
// Más complejo y más lento que HashMap
```
**Problema:** Necesitamos los índices originales, lo que complica la implementación.

## Uso

### Ejecutar Tests

```bash
node test.js
```


## Casos de Prueba

El archivo `test.js` incluye 5 tests:

1. **Ejemplo del desafío:** `[120, 80, 40, 60]` con target `100` → `[2, 3]`
2. **Sin solución:** `[10, 20, 30]` con target `100` → `[]`
3. **Valores duplicados:** `[50, 30, 50, 20]` con target `100` → `[0, 2]`
4. **Solución al inicio:** `[25, 75, 100, 200]` con target `100` → `[0, 1]`
5. **Performance:** Array de 100,000 elementos (verifica que sea O(n))

