export default function password(input) {
  const hasMinimumLength = input.length >= 8;
  // checks for at least one digit
  const hasNumber = /\d/.test(input);
  return hasMinimumLength && hasNumber;
}
