export function soma(a, b) {
  return a + b;
}

export function validarEmail(email) {
  const regex = /^\S+@\S+\.\S+$/;
  return regex.test(email);
}
