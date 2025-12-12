import EmployeeAPI from "./api/EmployeeAPI.js";
import Employee from "./models/Employee.js";
import EmployeeCollection from "./models/EmployeeCollection.js";
import Search from "./components/SearchComponent.js";
import { download, paginate, getTotalPages, VirtualScroll } from "./utils/helpers.js";


const api = new EmployeeAPI();
const store = new EmployeeCollection();


const container = document.getElementById("tableContainer");
const searchInput = document.getElementById("searchInput");

// Virtual scroll render function
function renderEmployeeRow(emp) {
  const tr = document.createElement("div");
  tr.style.display = "flex";
  tr.style.alignItems = "center";
  tr.style.height = "40px";
  tr.style.borderBottom = "1px solid #ddd";
  tr.style.padding = "0 10px";

  tr.innerHTML = `
    <div style="flex:1">${emp.name}</div>
    <div style="flex:1">${emp.email}</div>
    <div style="flex:1">
      <button class="table-btn" data-edit="${emp.id}">Edit</button>
      <button class="table-btn" data-delete="${emp.id}">Delete</button>
    </div>
  `;

  tr.querySelector("[data-edit]").addEventListener("click", () => handleEdit(emp.id));
  tr.querySelector("[data-delete]").addEventListener("click", () => handleDelete(emp.id));

  return tr;
}

// Initialize virtual scroll
let virtualTable = new VirtualScroll(container, [], renderEmployeeRow, 40);

// Pagination variables
let filteredEmployees = [];
let currentPage = 1;
const pageSize = 15;

// LOAD DATA
(async function init() {
  const data = await api.getEmployees();
  const employees = data.map(d => new Employee(d));
  store.setAll(employees);
  filteredEmployees = employees;
  renderTablePage();
})();

// RENDER TABLE PAGE (pagination + virtual scroll)
function renderTablePage() {
  const pageData = paginate(filteredEmployees, currentPage, pageSize);

  // Clear the virtual table container first
  virtualTable.inner.innerHTML = "";

  if (!pageData || pageData.length === 0) {
    // "No employees found" message
    virtualTable.inner.innerHTML = `
      <div style="text-align:center; padding: 20px; color: #555;">
        No employees found.
      </div>
    `;
  } else {
    virtualTable.setData(pageData);
  }

  // Update pagination
  const totalPages = getTotalPages(filteredEmployees, pageSize);
  renderPaginationButtons(totalPages);
}

// PAGINATION BUTTONS
function renderPaginationButtons(totalPages) {
  const paginationRoot = document.getElementById("pagination");
  paginationRoot.innerHTML = "";

  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.disabled = i === currentPage;
    btn.onclick = () => {
      currentPage = i;
      renderTablePage();
    };
    paginationRoot.appendChild(btn);
  }
}

// SEARCH
new Search(searchInput, text => {
  filteredEmployees = store.employees.filter(e =>
    e.name.toLowerCase().includes(text.toLowerCase())
  );
  currentPage = 1;
  renderTablePage();
});

// SUBSCRIBE TO STORE CHANGES
store.subscribe(list => {
  filteredEmployees = list;
  renderTablePage();
});

// ADD EMPLOYEE
document.getElementById("btnAdd").onclick = () => showPopup("Add Employee");

// SAVE
document.getElementById("btnSave").onclick = () => {
  const name = document.getElementById("empName").value;
  const email = document.getElementById("empEmail").value;

  if (!name || !email) return alert("Enter all fields");

  if (window.editingId) {
    store.remove(window.editingId);
  }

  store.add(new Employee({ name, email }));
  hidePopup();
};

// CANCEL
document.getElementById("btnCancel").onclick = hidePopup;

// EXPORT
document.getElementById("btnExport").onclick = () => {
  download("employees.json", store.employees);
};

// EDIT / DELETE
function handleEdit(id) {
  window.editingId = Number(id);
  const emp = store.employees.find(e => e.id == id);
  document.getElementById("empName").value = emp.name;
  document.getElementById("empEmail").value = emp.email;
  showPopup("Edit Employee");
}

function handleDelete(id) {
  if (confirm("Delete employee?")) {
    store.remove(Number(id));
  }
}

// POPUP
function showPopup(title) {
  document.getElementById("popupTitle").innerText = title;
  document.getElementById("popup").style.display = "block";
}

function hidePopup() {
  window.editingId = null;
  document.getElementById("popup").style.display = "none";
}
