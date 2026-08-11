const EMPLOYEE = {
  name: "Muhammad Wirdan Gohar",
  code: "61210",
  designation: "Fullstack Developer",
  company: "Dubizzle Labs",
  department: "Engineering"
};

const TEMPLATES = {
  entertainment: "./Entertainment%20%20Reimbursement%20Form.pdf",
  fuel: "./Fuel%20Reimbursement%20Formpdf.pdf",
  medical: "./Reimbursement%20of%20Medical%20Expenses-Zameen.pdf",
  prescription: "./prescription_and_medical_bill_muhammad_wirdan_gohar_07112025%20(1).pdf"
};

const LOGOS = {
  shell: "./SHELL.png",
  pso: "./PSO.png"
};

const restaurants = [
  { name: "KFC", isDesi: false, items: [{ name: "Zinger Burger", price: [550, 600] }, { name: "Chicken Bucket", price: [1200, 1800] }, { name: "Fries", price: [150, 200] }, { name: "Pepsi", price: [100, 150] }] },
  { name: "Monal Lahore", isDesi: true, items: [{ name: "Chicken Karahi", price: [1200, 1800] }, { name: "Mutton Handi", price: [2500, 3200] }, { name: "Garlic Naan", price: [90, 150] }, { name: "Mint Margarita", price: [300, 500] }] },
  { name: "Brim Lahore", isDesi: false, items: [{ name: "Steak", price: [1800, 4200] }, { name: "Pasta Alfredo", price: [900, 1300] }, { name: "French Fries", price: [150, 200] }, { name: "Lemonade", price: [150, 250] }] },
  { name: "Cheezious", isDesi: false, items: [{ name: "Crown Crust Pizza", price: [1200, 2100] }, { name: "Loaded Fries", price: [250, 400] }, { name: "Cheese Sticks", price: [200, 350] }, { name: "Soft Drink", price: [100, 150] }] },
  { name: "Kababjees", isDesi: true, items: [{ name: "Chicken Malai Boti", price: [800, 1200] }, { name: "Seekh Kabab", price: [900, 1400] }, { name: "Paratha", price: [100, 150] }, { name: "Raita", price: [100, 150] }] },
  { name: "Salt Bae Steakhouse", isDesi: false, items: [{ name: "Tomahawk Steak", price: [3200, 4200] }, { name: "Mashed Potatoes", price: [250, 350] }, { name: "Soft Drink", price: [100, 150] }, { name: "Brownie", price: [200, 400] }] },
  { name: "Butt Karahi", isDesi: true, items: [{ name: "Chicken Karahi", price: [1200, 1800] }, { name: "Roti", price: [80, 150] }, { name: "Raita", price: [100, 150] }, { name: "Cold Drink", price: [100, 150] }] },
  { name: "Arcadian Cafe", isDesi: false, items: [{ name: "Parmesan Chicken", price: [900, 1300] }, { name: "Creamy Pasta", price: [800, 1200] }, { name: "Mocktail", price: [250, 350] }, { name: "Molten Lava Cake", price: [250, 400] }] },
  { name: "Spice Bazaar", isDesi: true, items: [{ name: "Chicken Biryani", price: [500, 900] }, { name: "Chapli Kabab", price: [300, 500] }, { name: "Raita", price: [100, 150] }, { name: "Mint Drink", price: [100, 150] }] },
  { name: "OPTp", isDesi: false, items: [{ name: "Crispy Chicken Burger", price: [500, 700] }, { name: "Fries", price: [150, 200] }, { name: "Pepsi", price: [100, 150] }, { name: "Chicken Wings", price: [500, 800] }] }
];

const medicines = [
  ["Pantoprazole 40mg", "1 tablet", "Once daily before breakfast", "10 tablets"],
  ["Buscopan (Hyoscine) 10mg", "1 tablet", "When abdominal cramps occur. 10 Days.", "10 tablets"],
  ["Metronidazole (Flagyl) 400mg", "1 tablet", "Twice daily for 5 days", "10 tablets"],
  ["Ciprofloxacin 500mg", "1 tablet", "Twice daily for 5 days", "10 tablets"],
  ["Probiotic (Econorm) capsule", "1 capsule", "Once daily after food for 7 days", "7 capsules"],
  ["Antacid syrup (Gaviscon/Digene)", "10 ml", "After meals and at bedtime as needed", "1 bottle"],
  ["ORS Sachet", "1 sachet", "Dissolve in water; take if dehydrated", "5 sachets"]
];

let entertainmentRows = [];
let fuelRows = [];
let medicalRows = [];

const $ = (id) => document.getElementById(id);

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function displayDate(value) {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function monthName(value) {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function money(value, decimals = 0) {
  return Number(value || 0).toLocaleString("en-PK", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function rnd2(value) {
  return Math.round(value * 100) / 100;
}

function rnd3(value) {
  return Math.round(value * 1000) / 1000;
}

function randomDateBetween(start, end) {
  const from = new Date(`${start}T00:00:00`);
  const to = new Date(`${end}T23:59:59`);
  return new Date(from.getTime() + Math.random() * (to.getTime() - from.getTime()));
}

function randomTime() {
  return `${String(Math.floor(Math.random() * 13) + 8).padStart(2, "0")}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}`;
}

function randNormal() {
  return (Math.random() + Math.random() + Math.random()) / 3;
}

function pad(value, length = 3) {
  return String(value).padStart(length, "0");
}

function numberToWords(num) {
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const belowThousand = (n) => {
    const parts = [];
    if (n >= 100) {
      parts.push(`${ones[Math.floor(n / 100)]} Hundred`);
      n %= 100;
    }
    if (n >= 20) {
      parts.push(tens[Math.floor(n / 10)]);
      n %= 10;
    }
    if (n > 0) parts.push(ones[n]);
    return parts.join(" ");
  };
  let n = Math.round(Number(num || 0));
  if (!n) return "Zero Rupees Only";
  const units = [
    [10000000, "Crore"],
    [100000, "Lac"],
    [1000, "Thousand"],
    [1, ""]
  ];
  const parts = [];
  for (const [value, label] of units) {
    if (n >= value) {
      const chunk = Math.floor(n / value);
      parts.push(`${belowThousand(chunk)} ${label}`.trim());
      n %= value;
    }
  }
  return `${parts.join(" ")} Rupees Only`;
}

function getEmployee() {
  return {
    name: $("employeeName").value.trim() || EMPLOYEE.name,
    code: $("employeeCode").value.trim() || EMPLOYEE.code,
    designation: $("designation").value.trim() || EMPLOYEE.designation,
    company: $("company").value.trim() || EMPLOYEE.company,
    department: $("department").value.trim() || EMPLOYEE.department,
    date: $("formDate").value || isoDate(new Date())
  };
}

function updateHeader() {
  const employee = getEmployee();
  $("headerName").textContent = employee.name;
  $("headerCode").textContent = employee.code;
  $("headerDate").textContent = displayDate(employee.date);
}

function setMonthlyDefaults() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 1, 13);
  const end = new Date(now.getFullYear(), now.getMonth(), 13);
  $("formDate").value = isoDate(now);
  $("entStartDate").value = isoDate(start);
  $("entEndDate").value = isoDate(end);
  $("fuelStartDate").value = isoDate(start);
  $("fuelEndDate").value = isoDate(end);
  $("medicalDate").value = isoDate(now);
}

function allocateAmounts(total, count, variation = 0.28) {
  const weights = Array.from({ length: count }, () => {
    const delta = (randNormal() - 0.5) * 2 * variation;
    return Math.max(0.35, 1 + delta);
  });
  const sum = weights.reduce((acc, item) => acc + item, 0);
  const amounts = weights.map((item) => rnd2((item / sum) * total));
  const diff = rnd2(total - amounts.reduce((acc, item) => acc + item, 0));
  amounts[amounts.length - 1] = rnd2(amounts[amounts.length - 1] + diff);
  return amounts;
}

function randomPrice(range) {
  const price = range[0] + Math.random() * (range[1] - range[0]);
  return Math.round(price / 5) * 5;
}

function entertainmentSlipFor(target, start, end) {
  const restaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
  const serviceRate = restaurant.isDesi ? 0.10 : 0;
  const taxRate = Math.random() > 0.5 ? 0.15 : 0.05;
  const subtotalTarget = Math.max(100, Math.round(target / ((1 + serviceRate) * (1 + taxRate))));
  const shuffled = [...restaurant.items].sort(() => Math.random() - 0.5);
  let remaining = subtotalTarget;
  const usedItems = [];

  shuffled.forEach((item, index) => {
    if (index > 3 || remaining <= 0) return;
    const unitPrice = randomPrice(item.price);
    const qty = Math.max(1, Math.min(3, Math.round(remaining / unitPrice / (shuffled.length - index))));
    const lineTotal = unitPrice * qty;
    remaining -= lineTotal;
    usedItems.push({ name: item.name, qty, price: unitPrice, lineTotal });
  });

  if (!usedItems.length) {
    const item = restaurant.items[0];
    usedItems.push({ name: item.name, qty: 1, price: target, lineTotal: target });
  }

  const subtotal = usedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const serviceCharge = Math.round(subtotal * serviceRate);
  const taxAmount = Math.round((subtotal + serviceCharge) * taxRate);
  const total = subtotal + serviceCharge + taxAmount;
  const date = randomDateBetween(start, end);

  return {
    restaurant: restaurant.name,
    date,
    payment: Math.random() > 0.5 ? "ATM Card" : "Cash",
    items: usedItems,
    subtotal,
    serviceCharge,
    taxAmount,
    serviceRate,
    taxRate,
    amount: total
  };
}

function normalizeTotal(rows, expectedTotal) {
  const current = rows.reduce((sum, row) => sum + row.amount, 0);
  const diff = Math.round(expectedTotal - current);
  if (rows.length && diff !== 0) {
    rows[rows.length - 1].amount += diff;
  }
}

function renderEntertainmentReceipts(rows) {
  $("entReceipts").innerHTML = rows.map((row) => `
    <article class="receipt">
      <div class="center"><strong>${row.restaurant}</strong></div>
      <div class="center">Date: ${displayDate(row.date)}</div>
      <div class="center">Payment: ${row.payment}</div>
      <hr>
      <div class="item-header"><span>Item</span><span>Qty</span><span>Price</span></div>
      ${row.items.map((item) => `<div class="item-row"><span>${item.name}</span><span>${item.qty}</span><span>${money(item.lineTotal)}</span></div>`).join("")}
      <hr>
      <div class="item-summary"><span>Subtotal</span><span>${money(row.subtotal)}</span></div>
      ${row.serviceCharge ? `<div class="item-summary"><span>Service (${Math.round(row.serviceRate * 100)}%)</span><span>${money(row.serviceCharge)}</span></div>` : ""}
      <div class="item-summary"><span>Tax (${Math.round(row.taxRate * 100)}%)</span><span>${money(row.taxAmount)}</span></div>
      <div class="item-summary total"><span>Total (Rs)</span><span>${money(row.amount)}</span></div>
      <hr>
      <div class="center">Thank you for dining with us!</div>
    </article>
  `).join("");
}

function formRowsFromEntertainment(rows) {
  return rows.map((row) => ({
    description: `${row.restaurant} - ${displayDate(row.date)}`,
    month: monthName(row.date),
    amount: row.amount
  }));
}

function fuelClaimRows(rows) {
  const toClaimRow = (row, description = `${row.liters.toFixed(3)} Litres of Petrol`) => ({
    description,
    month: displayDate(row.date),
    amount: row.amount
  });

  if (rows.length <= 7) return rows.map((row) => toClaimRow(row));

  const visibleRows = rows.slice(0, 6).map((row) => toClaimRow(row));
  const remaining = rows.slice(6);
  const remainingLitres = remaining.reduce((sum, row) => sum + row.liters, 0);
  const remainingAmount = remaining.reduce((sum, row) => sum + row.amount, 0);

  visibleRows.push({
    description: `${remainingLitres.toFixed(3)} Litres of Petrol (Remaining slips)`,
    month: displayDate(remaining[remaining.length - 1].date),
    amount: rnd2(remainingAmount)
  });
  return visibleRows;
}

function renderFormPreview(containerId, title, rows, options = {}) {
  const employee = getEmployee();
  const total = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  const template = $("reimbursementTemplate").content.cloneNode(true);
  const paper = template.querySelector(".paper");
  paper.querySelector("h3").textContent = title;
  paper.querySelector('[data-key="name"]').textContent = employee.name;
  paper.querySelector('[data-key="date"]').textContent = displayDate(employee.date);
  paper.querySelector('[data-key="code"]').textContent = employee.code;
  paper.querySelector('[data-key="company"]').textContent = employee.company;
  paper.querySelector('[data-key="designation"]').textContent = employee.designation;
  paper.querySelector('[data-key="department"]').textContent = employee.department;
  paper.querySelector('[data-key="total"]').textContent = money(total, options.decimals || 0);
  paper.querySelector('[data-key="words"]').textContent = numberToWords(total);

  const tbody = paper.querySelector("tbody");
  const maxRows = options.maxRows || 10;
  for (let index = 0; index < maxRows; index++) {
    const row = rows[index];
    const tr = document.createElement("tr");
    tr.innerHTML = row
      ? `<td>${index + 1}</td><td>${row.description}</td><td>${money(row.amount, options.decimals || 0)}</td>`
      : "<td></td><td></td><td></td>";
    tbody.appendChild(tr);
  }

  $(containerId).innerHTML = "";
  $(containerId).appendChild(template);
}

function generateEntertainment() {
  const total = Number($("entTotal").value);
  const count = Number($("entCount").value);
  const start = $("entStartDate").value;
  const end = $("entEndDate").value;
  if (!total || !count || !start || !end) return alert("Please enter entertainment amount, slip count, and dates.");

  const targets = allocateAmounts(total, count, 0.24);
  entertainmentRows = targets.map((target) => entertainmentSlipFor(target, start, end));
  normalizeTotal(entertainmentRows, total);
  renderEntertainmentReceipts(entertainmentRows);

  const rows = formRowsFromEntertainment(entertainmentRows);
  renderFormPreview("entFormPreview", "REIMBURSEMENT OF ENTERTAINMENT EXPENSES", rows);
  $("entSummary").textContent = `${count} entertainment slips generated. Form total: Rs ${money(total)}. Amount in words: ${numberToWords(total)}.`;
}

function generateFuel() {
  const total = Number($("fuelTotal").value);
  const price = Number($("fuelPrice").value);
  const count = Number($("fuelCount").value);
  const start = $("fuelStartDate").value;
  const end = $("fuelEndDate").value;
  if (!total || !price || !count || !start || !end) return alert("Please enter fuel amount, price, slip count, and dates.");

  const amounts = allocateAmounts(total, count, 0.30);
  const from = new Date(`${start}T00:00:00`);
  const to = new Date(`${end}T23:59:59`);
  const step = count > 1 ? (to.getTime() - from.getTime()) / (count - 1) : 0;

  fuelRows = amounts.map((amount, index) => {
    const date = new Date(from.getTime() + Math.round(step * index));
    return {
      date,
      amount,
      liters: rnd3(amount / price),
      price,
      receiptNo: `RCPT-${date.getFullYear()}${pad(date.getMonth() + 1, 2)}${pad(date.getDate(), 2)}-${pad(Math.floor(Math.random() * 900) + 100)}${index}`,
      txn: `TXN${Math.floor(Math.random() * 90000000) + 10000000}`,
      nozzle: Math.floor(Math.random() * 6) + 1
    };
  });

  renderFuelReceipts(fuelRows);
  renderFuelFormPreview(fuelClaimRows(fuelRows));
  $("fuelSummary").textContent = `${count} fuel slips generated from ${displayDate(start)} to ${displayDate(end)}. Total litres: ${fuelRows.reduce((sum, row) => sum + row.liters, 0).toFixed(3)} L.`;
}

function renderFuelReceipts(rows) {
  const logo = LOGOS[$("fuelBrand").value] || "";
  const logoHtml = logo ? `<img class="fuel-logo" src="${logo}" alt="">` : "";
  const station = $("fuelStation").value.trim() || "Shell Service Station";
  const address = $("fuelAddress").value.trim();
  const perPage = 6;
  const pages = [];

  for (let start = 0; start < rows.length; start += perPage) {
    const pageRows = rows.slice(start, start + perPage);
    pages.push(`
      <section class="fuel-page">
        <div class="fuel-grid">
          ${pageRows.map((row) => `
            <article class="fuel-slip">
              <div>${logoHtml}<strong>${station}</strong><div class="muted">${address}</div></div>
              <div class="muted">Receipt No: ${row.receiptNo}</div>
              <div class="muted">TXN: ${row.txn}</div>
              <div>Fuel: Petrol (MS)</div>
              <div class="muted">Date: ${displayDate(row.date)} ${randomTime()}</div>
              <div>Litres: <strong>${row.liters}</strong> L</div>
              <div class="muted">Price/L: Rs ${row.price.toFixed(2)}</div>
              <div class="amount">Rs ${money(row.amount, 2)}</div>
            </article>
          `).join("")}
        </div>
      </section>
    `);
  }

  $("fuelReceipts").innerHTML = pages.join("");
}

function renderFuelFormPreview(rows) {
  const employee = getEmployee();
  const total = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  $("fuelFormPreview").innerHTML = `
    <div class="paper">
      <div class="brand-mark">zameen.com</div>
      <h3>FUEL / ENTERTAINMENT EXPENSE CLAIM FORM</h3>
      <div class="meta-grid">
        <span>Name:</span><strong>${employee.name}</strong>
        <span>Date:</span><strong>${displayDate(employee.date)}</strong>
        <span>Employee No.:</span><strong>${employee.code}</strong>
        <span>Company:</span><strong>${employee.company}</strong>
        <span>Designation:</span><strong>${employee.designation}</strong>
        <span>Department:</span><strong>${employee.department}</strong>
      </div>
      <table class="fuel-claim-table">
        <colgroup><col><col><col></colgroup>
        <thead><tr><th>Detail of Claim</th><th>Month</th><th>Amount (PKR)</th></tr></thead>
        <tbody>
          ${Array.from({ length: 7 }, (_, index) => {
            const row = rows[index];
            return row ? `<tr><td>${row.description}</td><td>${row.month}</td><td>${money(row.amount, 2)}</td></tr>` : "<tr><td></td><td></td><td></td></tr>";
          }).join("")}
        </tbody>
      </table>
      <div class="fuel-form-total">
        <p><span>Total Amount in Words:</span> <strong>${numberToWords(total)}</strong></p>
        <p class="total"><span>Total:</span><strong>${money(total, 2)}</strong></p>
      </div>
      <div class="signature-lines"><span>Requested by Employee</span><span>Checked by HR Ops</span><span>Approved by SM HR Ops</span></div>
    </div>
  `;
}

function generateMedical() {
  const amount = Number($("medicalAmount").value);
  const description = $("medicalDescription").value.trim() || "Prescription and medical bill";
  if (!amount) return alert("Please enter a medical amount.");

  medicalRows = [{ description, amount }];
  renderPrescriptionPreview();
  renderFormPreview("medicalFormPreview", "REIMBURSEMENT OF MEDICAL EXPENSES", medicalRows);
  $("medicalSummary").textContent = `Medical documents prepared for Rs ${money(amount)}. Amount in words: ${numberToWords(amount)}.`;
}

function renderPrescriptionPreview() {
  const name = $("medicalName").value.trim() || getEmployee().name;
  const date = $("medicalDate").value || getEmployee().date;
  const amount = Number($("medicalAmount").value || 0);
  $("prescriptionPreview").innerHTML = `
    <div class="prescription-sheet">
      <h3>Jinnah Hospital<br>Doctor's Prescription</h3>
      <div class="prescription-meta">
        <strong>Patient Name:</strong><span>${name}</span>
        <strong>Date:</strong><span>${displayDate(date)}</span>
        <strong>Patient ID:</strong><span>JH-2025-1107-09</span>
        <strong>Amount:</strong><span>Rs ${money(amount)}</span>
      </div>
      <table>
        <thead><tr><th>Medicine</th><th>Dose</th><th>Instructions</th><th>Qty</th></tr></thead>
        <tbody>${medicines.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td></tr>`).join("")}</tbody>
      </table>
      <p><strong>Directions:</strong> Take medicines as directed. Complete full antibiotic course if prescribed. Return for follow-up in 1 week or earlier if symptoms worsen.</p>
      <p>Doctor Signature: ________________________</p>
    </div>
  `;
}

async function downloadReceipts(containerSelector, filename) {
  if (!window.jspdf || !window.html2canvas) return alert("PDF download library did not load. Please check your internet connection and reload.");
  const nodes = document.querySelectorAll(containerSelector);
  if (!nodes.length) return alert("Please generate slips first.");

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  let first = true;

  for (const node of nodes) {
    const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff" });
    const img = canvas.toDataURL("image/png");
    const width = doc.internal.pageSize.getWidth() - 20;
    const height = canvas.height * width / canvas.width;
    if (!first) doc.addPage();
    doc.addImage(img, "PNG", 10, 10, width, Math.min(height, doc.internal.pageSize.getHeight() - 20));
    first = false;
  }

  doc.save(filename);
}

async function downloadEntertainmentReceipts(filename = "entertainment-slips.pdf", includeForm = false) {
  if (!window.jspdf || !window.html2canvas) return alert("PDF download library did not load. Please check your internet connection and reload.");
  const receipts = [...document.querySelectorAll("#entReceipts .receipt")];
  if (!receipts.length) return alert("Please generate slips first.");

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const margin = 8;
  const gap = 4;
  const columns = 2;
  const rows = 3;
  const cellWidth = (doc.internal.pageSize.getWidth() - margin * 2 - gap) / columns;
  const cellHeight = (doc.internal.pageSize.getHeight() - margin * 2 - gap * (rows - 1)) / rows;

  for (let index = 0; index < receipts.length; index++) {
    if (index > 0 && index % 6 === 0) doc.addPage();
    const canvas = await html2canvas(receipts[index], { scale: 2, backgroundColor: "#ffffff" });
    const scale = Math.min(cellWidth / canvas.width, cellHeight / canvas.height);
    const width = canvas.width * scale;
    const height = canvas.height * scale;
    const position = index % 6;
    const column = position % columns;
    const row = Math.floor(position / columns);
    const x = margin + column * (cellWidth + gap) + (cellWidth - width) / 2;
    const y = margin + row * (cellHeight + gap) + (cellHeight - height) / 2;
    doc.addImage(canvas.toDataURL("image/png"), "PNG", x, y, width, height);
  }

  if (includeForm) {
    const form = document.querySelector("#entFormPreview .paper");
    if (form) {
      const canvas = await html2canvas(form, { scale: 2, backgroundColor: "#ffffff" });
      doc.addPage();
      const maxWidth = doc.internal.pageSize.getWidth() - 20;
      const maxHeight = doc.internal.pageSize.getHeight() - 20;
      const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
      const width = canvas.width * scale;
      const height = canvas.height * scale;
      doc.addImage(canvas.toDataURL("image/png"), "PNG", (doc.internal.pageSize.getWidth() - width) / 2, 10, width, height);
    }
  }

  doc.save(filename);
}

async function addNodeAsPdfPage(doc, node) {
  const canvas = await html2canvas(node, { scale: 2, backgroundColor: "#ffffff" });
  doc.addPage();
  const maxWidth = doc.internal.pageSize.getWidth() - 20;
  const maxHeight = doc.internal.pageSize.getHeight() - 20;
  const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
  const width = canvas.width * scale;
  const height = canvas.height * scale;
  doc.addImage(canvas.toDataURL("image/png"), "PNG", (doc.internal.pageSize.getWidth() - width) / 2, 10, width, height);
}

async function downloadAllDocuments() {
  if (!window.jspdf || !window.html2canvas) return alert("PDF download library did not load. Please check your internet connection and reload.");

  const button = $("downloadAllDocuments");
  const hiddenPanels = [...document.querySelectorAll(".tab-panel:not(.active)")];
  button.disabled = true;
  button.textContent = "Preparing…";
  hiddenPanels.forEach((panel) => panel.classList.add("pdf-capture-panel"));

  try {
    const receipts = [...document.querySelectorAll("#entReceipts .receipt")];
    if (!receipts.length || !fuelRows.length || !medicalRows.length) {
      return alert("Please generate the entertainment, fuel, and medical documents first.");
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");
    const margin = 8;
    const gap = 4;
    const cellWidth = (doc.internal.pageSize.getWidth() - margin * 2 - gap) / 2;
    const cellHeight = (doc.internal.pageSize.getHeight() - margin * 2 - gap * 2) / 3;

    for (let index = 0; index < receipts.length; index++) {
      if (index > 0 && index % 6 === 0) doc.addPage();
      const canvas = await html2canvas(receipts[index], { scale: 2, backgroundColor: "#ffffff" });
      const scale = Math.min(cellWidth / canvas.width, cellHeight / canvas.height);
      const width = canvas.width * scale;
      const height = canvas.height * scale;
      const position = index % 6;
      const column = position % 2;
      const row = Math.floor(position / 2);
      const x = margin + column * (cellWidth + gap) + (cellWidth - width) / 2;
      const y = margin + row * (cellHeight + gap) + (cellHeight - height) / 2;
      doc.addImage(canvas.toDataURL("image/png"), "PNG", x, y, width, height);
    }

    const documentNodes = [
      document.querySelector("#entFormPreview .paper"),
      ...document.querySelectorAll("#fuelReceipts .fuel-page"),
      document.querySelector("#fuelFormPreview .paper"),
      document.querySelector("#prescriptionPreview .prescription-sheet"),
      document.querySelector("#medicalFormPreview .paper")
    ].filter(Boolean);

    for (const node of documentNodes) await addNodeAsPdfPage(doc, node);
    doc.save("all-reimbursement-documents.pdf");
  } finally {
    hiddenPanels.forEach((panel) => panel.classList.remove("pdf-capture-panel"));
    button.disabled = false;
    button.textContent = "Download All";
  }
}

async function downloadDocumentBundle(kind) {
  if (!window.jspdf || !window.html2canvas) return alert("PDF download library did not load. Please check your internet connection and reload.");

  if (kind === "entertainment") {
    return downloadEntertainmentReceipts("entertainment-documents.pdf", true);
  }

  const selectors = kind === "fuel"
    ? ["#fuelReceipts .fuel-page", "#fuelFormPreview .paper"]
    : ["#prescriptionPreview .prescription-sheet", "#medicalFormPreview .paper"];
  const nodes = selectors.flatMap((selector) => [...document.querySelectorAll(selector)]);
  if (!nodes.length) return alert("Please generate the documents first.");

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  for (let index = 0; index < nodes.length; index++) {
    const canvas = await html2canvas(nodes[index], { scale: 2, backgroundColor: "#ffffff" });
    if (index > 0) doc.addPage();
    const maxWidth = doc.internal.pageSize.getWidth() - 20;
    const maxHeight = doc.internal.pageSize.getHeight() - 20;
    const scale = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
    const width = canvas.width * scale;
    const height = canvas.height * scale;
    doc.addImage(canvas.toDataURL("image/png"), "PNG", (doc.internal.pageSize.getWidth() - width) / 2, 10, width, height);
  }
  doc.save(`${kind}-documents.pdf`);
}

function drawText(page, text, x, y, size = 10, options = {}) {
  page.drawText(String(text ?? ""), {
    x,
    y,
    size,
    font: options.font,
    color: PDFLib.rgb(0, 0, 0),
    maxWidth: options.maxWidth,
    lineHeight: options.lineHeight || size + 2
  });
}

function drawWrapped(page, text, x, y, maxChars, lineGap, size, maxLines = 2) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    if (`${current} ${word}`.trim().length > maxChars) {
      lines.push(current);
      current = word;
    } else {
      current = `${current} ${word}`.trim();
    }
  });
  if (current) lines.push(current);
  lines.slice(0, maxLines).forEach((line, index) => drawText(page, line, x, y - index * lineGap, size));
}

async function loadTemplate(path) {
  if (!window.PDFLib) throw new Error("PDF library unavailable");
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return PDFLib.PDFDocument.load(await response.arrayBuffer());
}

async function downloadStandardForm(kind, rows, filename) {
  if (!rows.length) return alert("Please generate the form first.");
  try {
    const employee = getEmployee();
    const doc = await loadTemplate(TEMPLATES[kind]);
    const page = doc.getPages()[0];
    const total = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0);

    drawText(page, employee.name, 176, 650, 10);
    drawText(page, displayDate(employee.date), 420, 650, 10);
    drawText(page, employee.code, 176, 626, 10);
    drawText(page, employee.company, 420, 626, 10);
    drawText(page, employee.designation, 176, 599, 10);
    drawText(page, employee.department, 420, 599, 10);

    rows.slice(0, 10).forEach((row, index) => {
      const y = 523 - index * 21;
      drawText(page, index + 1, 104, y, 9);
      drawText(page, row.description, 137, y, 9, { maxWidth: 272 });
      drawText(page, money(row.amount, kind === "medical" ? 0 : 0), 437, y, 9);
    });

    drawText(page, money(total), 438, 313, 11);
    drawWrapped(page, numberToWords(total), 176, 273, 66, 18, 10, 2);
    drawText(page, displayDate(employee.date), 382, 192, 10);

    const bytes = await doc.save();
    saveBytes(bytes, filename, "application/pdf");
  } catch (error) {
    alert(`Unable to create PDF: ${error.message}`);
  }
}

async function downloadFuelForm() {
  if (!fuelRows.length) return alert("Please generate the fuel form first.");
  try {
    const employee = getEmployee();
    const total = Number($("fuelTotal").value || 0);
    const doc = await loadTemplate(TEMPLATES.fuel);
    const page = doc.getPages()[0];
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    const claimRows = fuelClaimRows(fuelRows);
    const drawAligned = (text, left, right, y, size = 9, alignment = "left") => {
      const value = String(text);
      const textWidth = font.widthOfTextAtSize(value, size);
      const x = alignment === "center"
        ? left + Math.max(0, (right - left - textWidth) / 2)
        : right - textWidth;
      drawText(page, value, x, y, size, { font });
    };

    // Values sit just above the template rules, with both columns sharing one grid.
    drawText(page, employee.name, 144, 682, 10, { font, maxWidth: 154 });
    drawText(page, displayDate(employee.date), 380, 682, 10, { font, maxWidth: 131 });
    drawText(page, employee.code, 144, 662, 10, { font, maxWidth: 154 });
    drawText(page, employee.company, 380, 662, 10, { font, maxWidth: 131 });
    drawText(page, employee.designation, 144, 642, 10, { font, maxWidth: 154 });
    drawText(page, employee.department, 380, 642, 10, { font, maxWidth: 131 });

    const rowBaselines = [568, 542, 516, 490, 465, 439, 413];
    claimRows.forEach((row, index) => {
      const y = rowBaselines[index];
      drawText(page, row.description, 82, y, 9, { font, maxWidth: 255 });
      drawAligned(row.month, 343, 427, y, 8, "center");
      drawAligned(money(row.amount, 2), 428, 506, y, 9, "right");
    });

    drawWrapped(page, numberToWords(total), 170, 380, 31, 23, 10, 2);
    drawAligned(money(total, 2), 438, 506, 377, 11, "center");

    const bytes = await doc.save();
    saveBytes(bytes, "fuel-reimbursement-filled.pdf", "application/pdf");
  } catch (error) {
    alert(`Unable to create PDF: ${error.message}`);
  }
}

async function downloadPrescription() {
  try {
    const doc = await loadTemplate(TEMPLATES.prescription);
    const page = doc.getPages()[0];
    const name = $("medicalName").value.trim() || getEmployee().name;
    const date = $("medicalDate").value || getEmployee().date;
    const amount = Number($("medicalAmount").value || 0);

    page.drawRectangle({ x: 145, y: 724, width: 210, height: 16, color: PDFLib.rgb(1, 1, 1) });
    page.drawRectangle({ x: 430, y: 724, width: 112, height: 16, color: PDFLib.rgb(1, 1, 1) });
    drawText(page, name, 146, 728, 10);
    drawText(page, displayDate(date), 431, 728, 10);
    drawText(page, `Amount: Rs ${money(amount)}`, 431, 707, 10);

    const bytes = await doc.save();
    saveBytes(bytes, "prescription-medical-bill-filled.pdf", "application/pdf");
  } catch (error) {
    alert(`Unable to create prescription PDF: ${error.message}`);
  }
}

function saveBytes(bytes, filename, type) {
  const blob = new Blob([bytes], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $("downloadAllDocuments").addEventListener("click", downloadAllDocuments);

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab-button, .tab-panel").forEach((node) => node.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.tab).classList.add("active");
    });
  });

  ["employeeName", "employeeCode", "designation", "company", "department", "formDate"].forEach((id) => {
    $(id).addEventListener("input", () => {
      updateHeader();
      if (entertainmentRows.length) renderFormPreview("entFormPreview", "REIMBURSEMENT OF ENTERTAINMENT EXPENSES", formRowsFromEntertainment(entertainmentRows));
      if (fuelRows.length) renderFuelFormPreview(fuelClaimRows(fuelRows));
      if (medicalRows.length) renderFormPreview("medicalFormPreview", "REIMBURSEMENT OF MEDICAL EXPENSES", medicalRows);
    });
  });

  $("generateEntertainment").addEventListener("click", generateEntertainment);
  $("downloadEntertainmentReceipts").addEventListener("click", () => downloadEntertainmentReceipts());
  $("downloadEntertainmentForm").addEventListener("click", () => downloadStandardForm("entertainment", formRowsFromEntertainment(entertainmentRows), "entertainment-reimbursement-filled.pdf"));
  $("downloadEntertainmentAll").addEventListener("click", () => downloadDocumentBundle("entertainment"));

  $("generateFuel").addEventListener("click", generateFuel);
  $("downloadFuelReceipts").addEventListener("click", () => downloadReceipts("#fuelReceipts .fuel-page", "fuel-slips.pdf"));
  $("downloadFuelForm").addEventListener("click", downloadFuelForm);
  $("downloadFuelAll").addEventListener("click", () => downloadDocumentBundle("fuel"));

  $("generateMedical").addEventListener("click", generateMedical);
  $("downloadPrescription").addEventListener("click", downloadPrescription);
  $("downloadMedicalForm").addEventListener("click", () => downloadStandardForm("medical", medicalRows, "medical-reimbursement-filled.pdf"));
  $("downloadMedicalAll").addEventListener("click", () => downloadDocumentBundle("medical"));
}

setMonthlyDefaults();
updateHeader();
bindEvents();
generateEntertainment();
generateFuel();
generateMedical();
