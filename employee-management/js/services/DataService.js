import EmployeeAPI from "../api/EmployeeAPI.js";
import EmployeeCollection from "../models/EmployeeCollection.js";

export default class DataService {
  constructor() {
    this.collection = new EmployeeCollection();
  }

  // Load employees from API
  async loadEmployees() {
    const users = await EmployeeAPI.fetchEmployees();
    this.collection.setEmployees(users);
    return this.collection.getEmployees();
  }

  // Search
  searchEmployees(query) {
    return this.collection.search(query);
  }

  // Add employee
  addEmployee(employeeData) {
    return this.collection.addEmployee(employeeData);
  }

  // Delete employee
  deleteEmployee(id) {
    return this.collection.deleteEmployee(id);
  }
}
