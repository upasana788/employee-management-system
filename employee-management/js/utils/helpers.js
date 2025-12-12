// Export
export function download(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
}


// Pagination 
export function paginate(data, page = 1, pageSize = 10) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return data.slice(start, end);
}


//Get total number of pages
export function getTotalPages(data, pageSize = 10) {
  return Math.ceil(data.length / pageSize);
}


// Virtual Scrolling
export class VirtualScroll {
  /**
   * @param {HTMLElement} container - scrollable container
   * @param {Array} data - dataset
   * @param {Function} renderRow - function(rowData) that returns HTMLElement
   * @param {number} rowHeight - estimated height of each row
   */
  constructor(container, data, renderRow, rowHeight = 40) {
    this.container = container;
    this.data = data;
    this.renderRow = renderRow;
    this.rowHeight = rowHeight;

    // Inner wrapper
    this.inner = document.createElement("div");
    this.inner.style.position = "relative";
    this.inner.style.width = "100%";
    this.container.appendChild(this.inner);

    this.container.addEventListener("scroll", () => this.renderVisibleRows());
    this.renderVisibleRows();
  }

  setData(data) {
    this.data = data;
    this.renderVisibleRows();
  }

  renderVisibleRows() {
    const scrollTop = this.container.scrollTop;
    const containerHeight = this.container.clientHeight;

    const startIdx = Math.floor(scrollTop / this.rowHeight);
    const visibleCount = Math.ceil(containerHeight / this.rowHeight);
    const endIdx = Math.min(startIdx + visibleCount + 2, this.data.length);

    this.inner.innerHTML = "";
    this.inner.style.height = this.data.length * this.rowHeight + "px";

    const visibleData = this.data.slice(startIdx, endIdx);
    visibleData.forEach((rowData, idx) => {
      const el = this.renderRow(rowData);
      el.style.position = "absolute";
      el.style.top = (startIdx + idx) * this.rowHeight + "px";
      el.style.width = "100%";
      this.inner.appendChild(el);
    });
  }
}
