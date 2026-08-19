export function reverse(value: string): string {

  if (value === '') {
    return 'Value is empty.'
  } 

  const valueArr = Array.from(value)
  const result = valueArr.reverse()
  return result.join('')
}

function manualReverse(value: string): string {
  let result = ''

  for (let index = value.length - 1; index >= 0; index--) {
    result += value[index]
  }

  return result
}