const KEY = "expenses:v1";
let expenses = load();

const $ = (id) => document.getElementById(id);
const els = { form: $("form"), list: $("list"), filter: $("filter") };

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(expenses)); } catch {}
}

function addExpense(title, amount, category) {
  expenses.unshift({ id: Date.now(), title, amount: Number(amount), category, date: new Date().toISOString().slice(0, 10) });
  save(); render();
}
function removeExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  save(); render();
}

function summarize(items) {
  const total = items.reduce((s, e) => s + e.amount, 0);
  const byCat = {};
  items.forEach((e) => (byCat[e.category] = (byCat[e.category] || 0) + e.amount));
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  return { total, top: top ? top[0] : "-" };
}

function render() {
  const cats = [...new Set(expenses.map((e) => e.category))];
  const current = els.filter.value || "All";
  els.filter.innerHTML = '<option value="All">All categories</option>' +
    cats.map((c) => `<option ${c === current ? "selected" : ""}>${c}</option>`).join("");
  const shown = expenses.filter((e) => els.filter.value === "All" || e.category === els.filter.value);
  const { total, top } = summarize(shown);
  $("total").textContent = total.toFixed(2);
  $("count").textContent = shown.length;
  $("top").textContent = top;
  els.list.innerHTML = "";
  shown.forEach((e) => {
    const li = document.createElement("li");
    const left = document.createElement("div");
    left.textContent = e.title;
    const meta = document.createElement("small");
    meta.textContent = `${e.category} · ${e.date}`;
    left.appendChild(meta);
    const right = document.createElement("div");
    right.textContent = e.amount.toFixed(2) + " ";
    const del = document.createElement("button");
    del.textContent = "✕";
    del.setAttribute("aria-label", "Delete " + e.title);
    del.onclick = () => removeExpense(e.id);
    right.appendChild(del);
    li.append(left, right);
    els.list.appendChild(li);
  });
}

function exportCsv() {
  const rows = [["date", "title", "category", "amount"], ...expenses.map((e) => [e.date, `"${e.title.replace(/"/g, '""')}"`, e.category, e.amount])];
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "expenses.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

els.form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  addExpense($("title").value.trim(), $("amount").value, $("category").value);
  els.form.reset();
});
els.filter.addEventListener("change", render);
$("export").addEventListener("click", exportCsv);
render();
