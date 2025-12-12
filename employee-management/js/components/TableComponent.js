export default class Table {
  constructor(root, onEdit, onDelete) {
    this.root = root;
    this.onEdit = onEdit;
    this.onDelete = onDelete;
  }

  render(list) {
    this.root.innerHTML = "";

    const table = document.createElement("table");

    list.forEach(emp => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>
          <button class="table-btn" data-edit="${emp.id}">Edit</button>
          <button class="table-btn" data-delete="${emp.id}">Delete</button>
        </td>
      `;

      table.appendChild(tr);
    });

    this.root.appendChild(table);

    this.root.querySelectorAll("[data-edit]")
      .forEach(btn => btn.onclick = () => this.onEdit(btn.dataset.edit));

    this.root.querySelectorAll("[data-delete]")
      .forEach(btn => btn.onclick = () => this.onDelete(btn.dataset.delete));
  }
}
