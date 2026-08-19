// Ejercicio Algoritmos: Dos numeros objetivo

// AC:
// No reutilices el mismo indice. (Si el indice es el mismo en ambas pasadas omite el if anidado y continua el bucle)
// Explica la complejidad de tiempo y espacio. R- En Comparacion
// Manten la entrada sin mutaciones (No modifica la entrada ni de numbers ni target, solo revisa condicionales)

export function twoSums(numbers: number[], target: number): [number, number] | null {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = 0; j < numbers.length; j++) {
      if (i !== j && (numbers[i] + numbers[j]) === target) {
        return [i, j]
        // return [numbers[i], numbers[j]] // SOLUCION 1
      }
    }
  }
  return null
}

// EXTENSIONES:
// Que cambia si hay varios pares validos? R- Arroja el primero que cumpla la condicion
// Y si debes devolver los valores y no los indices? R- SOLUCION 1
// Y si el arreglo llega ordenado y debes usar espacio O(1)? R- SOLUCION 2

// COMPARACION: esta variante recibe el arreglo YA ordenado y conserva los índices
// de ese mismo arreglo. No crea Map, Set ni otro arreglo; solo usa dos índices.
// Tiempo: O(n). En cada paso se mueve left o right y cada uno recorre como máximo n posiciones.
// Espacio auxiliar: O(1). Solo existen las variables left, right y la suma actual.

// SOLUCION 2
export function twoSumSorted(numbers: number[], target: number): [number, number] | null {
  let left = 0
  let right = numbers.length - 1

  while (left < right) {
    const sum = numbers[left] + numbers[right]

    if (sum === target) return [left, right]
    if (sum < target) left += 1
    else right -= 1
  }
  return null
}
