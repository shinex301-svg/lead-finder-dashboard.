const STORAGE_KEY = "leadflow-leads-v1";
const form = document.querySelector("#leadForm");
const rows = document.querySelector("#leadRows");
const search = document.querySelector("#searchInput");
let leads = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  render();
}
function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = leads.filter(lead =>
    [lead.company, lead.contact, lead.details, lead.status].join(" ").toLowerCase().includes(query)
  );
  rows.innerHTML = "";
  document.querySelector("#emptyState").hidden = filtered.length > 0;
  filtered.forEach(lead => {
    const tr = document.createElement("tr");
    [lead.company, lead.contact || "—", lead.details || "—"].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    const statusCell = document.createElement("td");
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = lead.status;
    statusCell.appendChild(tag);
    tr.appendChild(statusCell);
    const actionCell = document.createElement("td");
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${lead.company}`);
    remove.addEventListener("click", () => {
      leads = leads.filter(item => item.id !== lead.id);
      save();
    });
    actionCell.appendChild(remove);
    tr.appendChild(actionCell);
    rows.appendChild(tr);
  });
  document.querySelector("#totalCount").textContent = leads.length;
  document.querySelector("#newCount").textContent = leads.filter(x => x.status === "To contact").length;
  document.querySelector("#contactedCount").textContent = leads.filter(x => x.status === "Contacted" || x.status === "Follow-up").length;
  document.querySelector("#customerCount").textContent = leads.filter(x => x.status === "Customer").length;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const company = document.querySelector("#company").value.trim();
  if (!company) return;
  leads.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    company,
    contact: document.querySelector("#contact").value.trim(),
    details: document.querySelector("#details").value.trim(),
    status: document.querySelector("#status").value
  });
  form.reset();
  save();
});
search.addEventListener("input", render);
render();
