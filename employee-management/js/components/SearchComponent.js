export default class Search {
  constructor(input, callback) {
    input.addEventListener("input", () => {
      callback(input.value.toLowerCase());
    });
  }
}
