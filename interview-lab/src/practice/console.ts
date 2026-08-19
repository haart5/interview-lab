// Usa este archivo para ejecutar los retos de Algoritmos y Lógica.
// Cada ejercicio vive en su propio archivo; aquí solo dejas las pruebas temporales.

import { twoSums, twoSumSorted } from './two-sums'
import {
  areSimpleHtmlTagsBalanced,
  findFirstBalanceError,
  isBalanced,
} from './balanced-parentheses'
import { reverse } from './reverse'
import { isPalindrome } from './is-palindrome'

export function runConsolePractice() {
  // Ejercicio Algoritmos: Dos numeros objetivo

  // RESPUESTA
  // console.log(twoSums([1,2,3,4,5,6,7,8,9,10], 15))

  // RESPUESTA - SOLUCION 2
  // console.log(twoSumSorted([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 15))

  // ---------------------------------------------------------------------------

  // Ejercicio Algoritmos: Parentesis Balanceados

  // RESPUESTA
  // console.log(isBalanced("()")) // true
  // console.log(isBalanced("()[]")) // true
  // console.log(isBalanced("([]{})")) // true
  // console.log(isBalanced("([}])")) // false
  // console.log(isBalanced("")) // true
  // console.log(isBalanced("(")) // false
  // console.log(isBalanced("]")) // false

  // EXTENSIONES:

  // 1. Ignorar caracteres que no sean brackets.
  // isBalanced ya tiene este comportamiento: ignora letras, números y espacios.
  // console.log(isBalanced("hola (mundo)")) // true
  // console.log(isBalanced("hola ([mundo])")) // true
  // console.log(isBalanced("hola ([mundo)}")) // false

  // 2. Devolver la posición exacta del primer error.
  // -1 significa que no se encontró ningún error.
  // console.log(findFirstBalanceError("([]{})")) // -1
  // console.log(findFirstBalanceError("([)]")) // 2: el ")" intenta cerrar un "["
  // console.log(findFirstBalanceError("(()")) // 0: el primer "(" queda sin cerrar

  // 3. Validar etiquetas HTML simplificadas.
  // console.log(areSimpleHtmlTagsBalanced("<main><p>Hola</p></main>")) // true
  // console.log(areSimpleHtmlTagsBalanced("<main><p>Hola</main></p>")) // false
  // console.log(areSimpleHtmlTagsBalanced("<main><p>Hola</p>")) // false

  // ---------------------------------------------------------------------------

  // console.log(reverse("Hola")) // aloH
  // console.log(reverse("😁emoji🤣")) //  '🤣ijome😁'
  // console.log(reverse("Æadios😁")) // '😁soidaÆ'
  // console.log(reverse("")) // 'Value is empty.'
  
  // ---------------------------------------------------------------------------

  // console.log(isPalindrome("Anita lava la tina")) // true
  // console.log(isPalindrome("jejej ej ejej ej")) //  true
  // console.log(isPalindrome("Anita no va a lavar la tina")) // false
  // console.log(isPalindrome("")) // false
  
  // ---------------------------------------------------------------------------
  
  

}
