export default function stringCalc(input) {
  if (input === "") return 0;

  return input
    .split(",")
    .map(Number)
    .reduce((sum, num) => sum + num, 0);
}
