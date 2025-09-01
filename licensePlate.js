/**
 * You work for the DMV; you have a specific, sequential way of generating new license plate numbers:
 *
 * Each license plate number has 6 alphanumeric characters. The numbers always come before the letters.
 *
 * The first plate number is 000000, followed by 000001...
 * When you arrive at 999999, the next entry would be 00000A, Followed by 00001A...
 * When you arrive at 99999A, the next entry is 00000B, Followed by 00001B...
 * After following the pattern to 99999Z, the next in the sequence would be 0000AA...
 *
 * When 9999AA is reached, the next in the series would be 0000AB...0001AB
 * When 9999AB is reached, the next in the series would be 0000AC...0001AC
 * When 9999AZ is reached, the next in the series would be 0000BA...0001BA
 * When 9999ZZ is reached, the next in the series would be 000AAA...001AAA
 *
 * And so on untill the sequence completes with ZZZZZZ.
 *
 * So the pattern overview looks a bit like this:
 *
 * 000000
 * 000001
 * ...
 * 999999
 * 00000A
 * 00001A
 * ...
 * 99999A
 * 00000B
 * 00001B
 * ...
 * 99999Z
 * 0000AA
 * 0001AA
 * ...
 * 9999AA
 * 0000AB
 * 0001AB
 * ...
 * 9999AB
 * 0000AC
 * 0001AC
 * ...
 * 9999AZ
 * 0000BA
 * 0001BA
 * ...
 * 9999BZ
 * 0000CA
 * 0001CA
 * ...
 * 9999ZZ
 * 000AAA
 * 001AAA
 * ...
 * 999AAA
 * 000AAB
 * 001AAB
 * ...
 * 999AAZ
 * 000ABA
 * ...
 * ZZZZZZ
 *
 *
 * The goal is to write the most efficient function that can return the nth element in this sequence.
 * */

function getLicensePlate(n) {
  // validate number
  if (n < 0) throw new Error('Invalid number');

  let numLetters = 0;
  let numDigits = 6;
  let remaining = n;

  // get number of letters and digits
  while (numLetters <= 6) {
    const count = 10 ** numDigits * 26 ** numLetters;
    if (remaining < count) break;

    remaining -= count;
    numLetters++;
    numDigits--;
  }

  // throw error for too big numbers
  if (numLetters > 6 || numDigits < 0) throw new Error('Invalid number');

  // calculate number part
  let numberPart = '';
  if (numDigits > 0) {
    const number = remaining % 10 ** numDigits;
    numberPart = number.toString().padStart(numDigits, '0');
  }

  // calculate letter part
  let letterPart = '';
  if (numLetters > 0) {
    const letter = Math.floor(remaining / 10 ** numDigits);
    for (let i = 0; i < numLetters; i++) {
      const index = Math.floor(letter / 26 ** i) % 26;
      letterPart = String.fromCharCode(65 + index) + letterPart;
    }
  }

  return numberPart + letterPart;
}

console.log(getLicensePlate(0)); // '000000'
console.log(getLicensePlate(999999)); // '999999'
console.log(getLicensePlate(1000000)); // '00000A'
console.log(getLicensePlate(3599999)); // '99999Z'
console.log(getLicensePlate(3600000)); // '0000AA'
console.log(getLicensePlate(10359999)); // '9999ZZ'
console.log(getLicensePlate(10360000)); // '000AAA'
console.log(getLicensePlate(10386000)); // '000ABA'
console.log(getLicensePlate(10386999)); // '999ABA'
console.log(getLicensePlate(10387000)); // '000ABB'
console.log(getLicensePlate(73633599)); // '99ZZZZ'
console.log(getLicensePlate(73633600)); // '0AAAAA'
console.log(getLicensePlate(73633609)); // '9AAAAA'
console.log(getLicensePlate(73633610)); // '0AAAAB'
console.log(getLicensePlate(192447359)); // '9ZZZZZ'
console.log(getLicensePlate(192447360)); // 'AAAAAA'
console.log(getLicensePlate(192447361)); // 'AAAAAB'
console.log(getLicensePlate(501363135)); // 'ZZZZZZ'
