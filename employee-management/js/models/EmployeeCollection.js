export default class EmployeeCollection {
  constructor() {
    this.employees = [];
    this.listeners = [];
  }

  setAll(list) {
    this.employees = list;
    this.emit();
  }

  add(emp) {
    this.employees.push(emp);
    this.emit();
  }

  remove(id) {
    this.employees = this.employees.filter(e => e.id !== id);
    this.emit();
  }

  subscribe(cb) {
    this.listeners.push(cb);
  }

  emit() {
    this.listeners.forEach(cb => cb(this.employees));
  }
}
