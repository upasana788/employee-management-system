export default class Pagination {
  constructor(root, onPageChange) {
    this.root = root;
    this.onPageChange = onPageChange;
    this.currentPage = 1;
    this.totalPages = 1;
  }

  render(totalRecords, pageSize = 10) {
    this.totalPages = Math.ceil(totalRecords / pageSize);
    this.root.innerHTML = "";

    if (this.totalPages <= 1) return;

    for (let i = 1; i <= this.totalPages; i++) {
      const btn = document.createElement("button");
      btn.innerText = i;
      btn.style.marginRight = "5px";
      btn.disabled = i === this.currentPage;

      btn.onclick = () => {
        this.currentPage = i;
        this.onPageChange(i);
      };

      this.root.appendChild(btn);
    }
  }
}
