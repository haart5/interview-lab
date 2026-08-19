// Ejercicio Algoritmos: Parentesis Balanceados

// AC:
// Una cadena vacía es válida.
// No asumas que la longitud es par.
// Describe qué estructura de datos modela mejor el último símbolo abierto.

export function isBalanced(value: string): boolean {
  // Una pila guarda los brackets que abren y aún no han sido cerrados.
  // Es la estructura adecuada porque el último que abre debe ser el primero
  // que se cierre (LIFO: Last In, First Out).
  const pending: string[] = []

  // Relacionamos cada bracket que cierra con el que debe estar pendiente.
  // Ejemplo: si leemos "]", el último pendiente necesariamente debe ser "[".
  const openingForClosing: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
  }

  // Recorremos cada carácter sin modificar la cadena original.
  for (const character of value) {
    // Si abre un grupo, lo dejamos pendiente de encontrar su cierre.
    if (character === '(' || character === '[' || character === '{') {
      pending.push(character)
      continue
    }

    // Si cierra un grupo, revisamos el último bracket que quedó pendiente.
    if (character === ')' || character === ']' || character === '}') {
      const expectedOpening = openingForClosing[character]
      console.log(expectedOpening)
      const lastPending = pending.pop()

      // Si no había una apertura, o es de otro tipo, el orden es inválido.
      // Ejemplos: ")(", "([)]" y "(]".
      if (lastPending !== expectedOpening) return false
    }
  }

  // La cadena vacía devuelve true porque no deja nada sin cerrar.
  // También devolvemos true solo si cada apertura encontró su cierre.
  return pending.length === 0
}

// 2. Devolver la posición exacta del primer error.
// En lugar de guardar solo el bracket que abre, guardamos también su índice.
// De ese modo, si al final falta un cierre, podemos señalar dónde comenzó el problema.
export function findFirstBalanceError(value: string): number {
  const pending: Array<{ character: string; index: number }> = []
  const openingForClosing: Record<string, string> = {
    ')': '(',
    ']': '[',
    '}': '{',
  }

  for (let index = 0; index < value.length; index++) {
    const character = value[index]

    if (character === '(' || character === '[' || character === '{') {
      // Guardamos tanto el bracket como su posición original en el texto.
      pending.push({ character, index })
      continue
    }

    if (character === ')' || character === ']' || character === '}') {
      const lastPending = pending.pop()

      // Este cierre es el primer carácter que rompe las reglas.
      // Puede no tener apertura, o intentar cerrar un tipo distinto.
      if (lastPending?.character !== openingForClosing[character]) return index
    }
  }

  // Si quedaron aperturas pendientes, la primera de ellas es el primer error.
  // Ejemplo: "(()" devuelve 0 porque ese "(" nunca recibió su cierre.
  return pending[0]?.index ?? -1
}

// 3. Validar etiquetas HTML simplificadas.
// Esta versión acepta solamente etiquetas sin atributos, como <main> o </main>.
// No pretende analizar HTML real; para eso se usa el navegador o un parser HTML.
export function areSimpleHtmlTagsBalanced(value: string): boolean {
  const pendingTags: string[] = []
  const tagPattern = /<\/?[a-z][a-z0-9-]*>/gi
  let lastMatchEnd = 0

  for (const match of value.matchAll(tagPattern)) {
    // Si hay un signo < o > fuera de una etiqueta válida, el texto es inválido.
    // Ejemplo: "<div>hola <mundo</div>".
    const textBeforeTag = value.slice(lastMatchEnd, match.index)
    if (textBeforeTag.includes('<') || textBeforeTag.includes('>')) return false

    const tag = match[0]
    const tagName = tag.replace(/^<\/?|>$/g, '').toLowerCase()
    const isClosingTag = tag.startsWith('</')

    if (isClosingTag) {
      // Una etiqueta de cierre debe coincidir con la última etiqueta abierta.
      if (pendingTags.pop() !== tagName) return false
    } else {
      // Guardamos el nombre, no todo "<tag>", para compararlo fácilmente al cerrar.
      pendingTags.push(tagName)
    }

    lastMatchEnd = (match.index ?? 0) + tag.length
  }

  // También revisamos el texto que queda después de la última etiqueta encontrada.
  const remainingText = value.slice(lastMatchEnd)
  if (remainingText.includes('<') || remainingText.includes('>')) return false

  // Todas las etiquetas abiertas deben haber sido cerradas.
  return pendingTags.length === 0
}
