export default class Employee {
  constructor({ id, name, email }) {
    this.id = id ?? Date.now();
    this.name = name;
    this.email = email;
  }
}
