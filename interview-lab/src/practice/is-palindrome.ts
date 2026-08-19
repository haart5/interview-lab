export function isPalindrome(value: string): boolean {

  if (value === "") {
    return false;
  }

  const cleanValue = value.replaceAll(" ", "").toLowerCase()
  const reversedValue = Array.from(cleanValue).reverse().join('')
  return cleanValue === reversedValue ? true : false
}