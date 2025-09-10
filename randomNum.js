function randomNum(digits) {
  const min = Math.pow(10, digits - 1);   // smallest number with `digits`
  const max = Math.pow(10, digits) - 1;   // largest number with `digits`
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

module .exports = randomNum;