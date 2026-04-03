const button = document.getElementById("convert-btn");
const input = document.getElementById("number");
const output = document.getElementById("output");

function convertToRoman(num) {
  const romanMap = [
    { value: 1000, symbol: "M" },
    { value: 900, symbol: "CM" },
    { value: 500, symbol: "D" },
    { value: 400, symbol: "CD" },
    { value: 100, symbol: "C" },
    { value: 90, symbol: "XC" },
    { value: 50, symbol: "L" },
    { value: 40, symbol: "XL" },
    { value: 10, symbol: "X" },
    { value: 9, symbol: "IX" },
    { value: 5, symbol: "V" },
    { value: 4, symbol: "IV" },
    { value: 1, symbol: "I" }
  ];

  let result = "";

  for (let i = 0; i < romanMap.length; i++) {
    while (num >= romanMap[i].value) {
      result += romanMap[i].symbol;
      num -= romanMap[i].value;
    }
  }

  return result;
}

button.addEventListener("click", () => {
  const value = input.value;

  // Validation
  if (value === "") {
    output.innerText = "Please enter a valid number";
    return;
  }

  const num = parseInt(value);

  if (num < 1) {
    output.innerText = "Please enter a number greater than or equal to 1";
    return;
  }

  if (num >= 4000) {
    output.innerText = "Please enter a number less than or equal to 3999";
    return;
  }

  // Convert
  output.innerText = convertToRoman(num);
});