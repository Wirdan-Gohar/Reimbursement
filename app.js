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

function getFuelDisplayRows(fuelRows) {
  let displayRows = fuelRows.map((row) => ({
    description: `${row.liters.toFixed(3)} Litres of Petrol`,
    month: displayDate(row.date),
    amount: row.amount
  }));

  if (displayRows.length > 7) {
    const first6 = displayRows.slice(0, 6);
    const remaining = displayRows.slice(6);
    const remainingAmount = remaining.reduce((sum, r) => sum + r.amount, 0);
    const remainingLiters = fuelRows.slice(6).reduce((sum, r) => sum + r.liters, 0);
    first6.push({
      description: `${remainingLiters.toFixed(3)} Litres of Petrol (Remaining slips)`,
      month: displayDate(fuelRows[6].date),
      amount: remainingAmount
    });
    displayRows = first6;
  }
  return displayRows;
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
  const displayRows = getFuelDisplayRows(fuelRows);
  renderFuelFormPreview(displayRows);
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
        <div class="fuel-page-header">
          <div>${logoHtml}<strong>${station}</strong><div class="muted">${address}</div></div>
          <div class="muted">Generated: ${displayDate(new Date())}</div>
        </div>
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
      <div class="brand-mark"><img src="./Zameen-Logo.jpg" alt="Zameen Logo" class="brand-logo-img"></div>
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
        <colgroup>
          <col class="claim-detail-col">
          <col class="claim-month-col">
          <col class="claim-amount-col">
        </colgroup>
        <thead><tr><th>Detail of Claim</th><th>Month</th><th>Amount (PKR)</th></tr></thead>
        <tbody>
          ${Array.from({ length: 7 }, (_, index) => {
    const row = rows[index];
    return row ? `<tr><td>${row.description}</td><td>${row.month}</td><td>${money(row.amount, 2)}</td></tr>` : "<tr><td></td><td></td><td></td></tr>";
  }).join("")}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2" style="text-align: right; font-weight: bold;">TOTAL PKR.</td>
            <td>Rs ${money(total, 2)}</td>
          </tr>
        </tfoot>
      </table>
      <p><span>Total Amount in Words:</span> <strong>${numberToWords(total)}</strong></p>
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
  renderInvoicePreview();
  renderFormPreview("medicalFormPreview", "REIMBURSEMENT OF MEDICAL EXPENSES", medicalRows);
  $("medicalSummary").textContent = `Medical documents prepared for Rs ${money(amount)}. Amount in words: ${numberToWords(amount)}.`;
}

function renderPrescriptionPreview() {
  const name = $("medicalName").value.trim() || getEmployee().name;
  const date = $("medicalDate").value || getEmployee().date;
  $("prescriptionPreview").innerHTML = `
    <div class="prescription-sheet">
      <h3>Jinnah Hospital<br>Doctor's Prescription</h3>
      <div class="prescription-meta">
        <strong>Patient Name:</strong><span>${name}</span>
        <strong>Date:</strong><span>${displayDate(date)}</span>
        <strong>Patient ID:</strong><span>JH-2025-1107-09</span>
        <strong>Doctor:</strong><span>Dr Iqbal Mehmood</span>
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

function renderInvoicePreview() {
  const name = $("medicalName").value.trim() || getEmployee().name;
  const date = $("medicalDate").value || getEmployee().date;
  const amount = Number($("medicalAmount").value || 0);
  const rows = getInvoiceRows(amount);

  $("invoicePreview").innerHTML = `
    <div class="invoice-sheet">
      <header>
        <div>
          <h3>Jinnah Hospital</h3>
          <p>Medical Invoice</p>
        </div>
        <strong>Rs ${money(amount)}</strong>
      </header>
      <div class="invoice-meta">
        <span>Patient Name</span><strong>${name}</strong>
        <span>Invoice Date</span><strong>${displayDate(date)}</strong>
        <span>Patient ID</span><strong>JH-2025-1107-09</strong>
        <span>Reference</span><strong>OPD / Pharmacy</strong>
      </div>
      <table>
        <thead><tr><th>Description</th><th>Qty</th><th>Amount (PKR)</th></tr></thead>
        <tbody>
          ${rows.map((row) => `<tr><td>${row.description}</td><td>${row.qty}</td><td>${money(row.amount)}</td></tr>`).join("")}
        </tbody>
        <tfoot><tr><td colspan="2">Total Payable</td><td>${money(amount)}</td></tr></tfoot>
      </table>
    </div>
  `;
}

function getInvoiceRows(total) {
  const consultation = Math.round(total * 0.28);
  const medicinesAmount = Math.round(total * 0.54);
  const lab = total - consultation - medicinesAmount;
  return [
    { description: "Doctor consultation and examination", qty: 1, amount: consultation },
    { description: "Prescribed medicines and pharmacy items", qty: 1, amount: medicinesAmount },
    { description: "Medical supplies / diagnostics", qty: 1, amount: lab }
  ];
}

function refreshMedicalPreviews() {
  const amount = Number($("medicalAmount").value || 0);
  const description = $("medicalDescription").value.trim() || "Prescription and medical bill";
  medicalRows = amount ? [{ description, amount }] : [];
  renderPrescriptionPreview();
  renderInvoicePreview();
  if (medicalRows.length) {
    renderFormPreview("medicalFormPreview", "REIMBURSEMENT OF MEDICAL EXPENSES", medicalRows);
  }
}

async function downloadReceipts(containerSelector, filename) {
  const bytes = await createHtmlPagesPdfBytes(containerSelector);
  if (!bytes) return;
  saveBytes(bytes, filename, "application/pdf");
}

async function createHtmlPagesPdfBytes(containerSelector) {
  if (!window.jspdf || !window.html2canvas) {
    alert("PDF download library did not load. Please check your internet connection and reload.");
    return null;
  }
  const nodes = document.querySelectorAll(containerSelector);
  if (!nodes.length) {
    alert("Please generate slips first.");
    return null;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  let first = true;

  for (const node of nodes) {
    const canvas = await renderNodeToCanvas(node);
    const img = canvasToJpeg(canvas);
    const width = doc.internal.pageSize.getWidth() - 20;
    const height = canvas.height * width / canvas.width;
    if (!first) doc.addPage();
    doc.addImage(img, "JPEG", 10, 10, width, Math.min(height, doc.internal.pageSize.getHeight() - 20));
    first = false;
  }

  return doc.output("arraybuffer");
}

async function downloadReceiptGrid(containerSelector, filename, perPage) {
  const bytes = await createReceiptGridPdfBytes(containerSelector, perPage);
  if (!bytes) return;
  saveBytes(bytes, filename, "application/pdf");
}

async function createReceiptGridPdfBytes(containerSelector, perPage) {
  if (!window.jspdf || !window.html2canvas) {
    alert("PDF download library did not load. Please check your internet connection and reload.");
    return null;
  }
  const nodes = [...document.querySelectorAll(containerSelector)];
  if (!nodes.length) {
    alert("Please generate slips first.");
    return null;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 8;
  const gap = 6;
  const columns = 2;
  const rowsPerPage = Math.ceil(perPage / columns);
  const cellWidth = (pageWidth - margin * 2 - gap) / columns;
  const cellHeight = (pageHeight - margin * 2 - gap * (rowsPerPage - 1)) / rowsPerPage;

  for (let index = 0; index < nodes.length; index++) {
    if (index > 0 && index % perPage === 0) doc.addPage();
    const position = index % perPage;
    const col = position % columns;
    const row = Math.floor(position / columns);
    const x = margin + col * (cellWidth + gap);
    const y = margin + row * (cellHeight + gap);
    const canvas = await renderNodeToCanvas(nodes[index]);
    const img = canvasToJpeg(canvas);
    const imageRatio = canvas.height / canvas.width;
    let width = cellWidth;
    let height = width * imageRatio;
    if (height > cellHeight) {
      height = cellHeight;
      width = height / imageRatio;
    }
    doc.addImage(img, "JPEG", x + (cellWidth - width) / 2, y, width, height);
  }

  return doc.output("arraybuffer");
}

async function renderNodeToCanvas(node) {
  const sandbox = document.createElement("div");
  const clone = node.cloneNode(true);
  const fallbackWidth = node.classList.contains("receipt") ? "80mm" : "760px";

  sandbox.style.position = "fixed";
  sandbox.style.left = "-10000px";
  sandbox.style.top = "0";
  sandbox.style.zIndex = "-1";
  sandbox.style.width = fallbackWidth;
  sandbox.style.background = "#ffffff";
  sandbox.style.pointerEvents = "none";
  sandbox.style.opacity = "1";

  clone.style.display = "";
  clone.style.visibility = "visible";
  clone.style.opacity = "1";

  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);

  try {
    await waitForImages(sandbox);
    await new Promise(requestAnimationFrame);
    const canvas = await html2canvas(clone, {
      scale: 1.5,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      windowWidth: Math.max(document.documentElement.clientWidth, 1200)
    });
    if (!canvas.width || !canvas.height) {
      throw new Error("A slip preview could not be rendered for PDF export.");
    }
    return canvas;
  } finally {
    sandbox.remove();
  }
}

function waitForImages(root) {
  const images = [...root.querySelectorAll("img")];
  return Promise.all(images.map((img) => {
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  }));
}

function canvasToJpeg(canvas) {
  const image = canvas.toDataURL("image/jpeg", 0.92);
  if (!image || image === "data:,") {
    throw new Error("A slip preview could not be rendered for PDF export.");
  }
  return image;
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
    const doc = await createStandardFormDoc(kind, rows, { includePrescription: kind === "medical" });
    const bytes = await doc.save();
    saveBytes(bytes, filename, "application/pdf");
  } catch (error) {
    alert(`Unable to create PDF: ${error.message}`);
  }
}

async function createStandardFormDoc(kind, rows, options = {}) {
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

  if (kind === "medical" && options.includePrescription) {
    const prescriptionDoc = await createMedicalDocumentsDoc();
    const prescriptionPageIndexes = prescriptionDoc.getPages().map((_, index) => index);
    const copiedPages = await doc.copyPages(prescriptionDoc, prescriptionPageIndexes);
    copiedPages.forEach(p => doc.addPage(p));
  }

  return doc;
}

function fillPrescriptionAndInvoice(doc, name, date, amount) {
  const pages = doc.getPages();

  // Page 1: Prescription
  const page1 = pages[0];
  page1.drawRectangle({ x: 145, y: 724, width: 210, height: 16, color: PDFLib.rgb(1, 1, 1) });
  page1.drawRectangle({ x: 430, y: 724, width: 112, height: 16, color: PDFLib.rgb(1, 1, 1) });
  drawText(page1, name, 146, 728, 10);
  drawText(page1, displayDate(date), 431, 728, 10);
}

async function downloadFuelForm() {
  if (!fuelRows.length) return alert("Please generate the fuel form first.");
  try {
    const doc = await createFuelFormDoc();
    const bytes = await doc.save();
    saveBytes(bytes, "fuel-reimbursement-filled.pdf", "application/pdf");
  } catch (error) {
    alert(`Unable to create PDF: ${error.message}`);
  }
}

async function createFuelFormDoc() {
  const employee = getEmployee();
  const total = Number($("fuelTotal").value || 0);
  const doc = await loadTemplate(TEMPLATES.fuel);
  const page = doc.getPages()[0];

  drawText(page, employee.name, 154, 686, 9);
  drawText(page, displayDate(employee.date), 379, 686, 9);
  drawText(page, employee.code, 154, 661, 9);
  drawText(page, employee.company, 379, 661, 9);
  drawText(page, employee.designation, 154, 641, 9);
  drawText(page, employee.department, 403, 641, 9);

  const displayRows = getFuelDisplayRows(fuelRows);
  displayRows.forEach((row, index) => {
    const y = 566 - index * 25.5;
    drawText(page, row.description, 86, y, 8.5, { maxWidth: 282 });
    drawText(page, row.month, 373, y, 7.5);
    drawText(page, money(row.amount, 2), 457, y, 8.5);
  });

  drawWrapped(page, numberToWords(total), 169, 381, 44, 18, 9, 2);
  drawText(page, money(total, 2), 455, 371, 10);

  return doc;
}

async function downloadPrescription() {
  try {
    const bytes = await createMedicalDocumentsPdfBytes();
    if (!bytes) return;
    saveBytes(bytes, "prescription-medical-bill-filled.pdf", "application/pdf");
  } catch (error) {
    alert(`Unable to create prescription PDF: ${error.message}`);
  }
}

async function createMedicalDocumentsPdfBytes() {
  refreshMedicalPreviews();
  return createHtmlPagesPdfBytes("#prescriptionPreview .prescription-sheet, #invoicePreview .invoice-sheet");
}

async function createMedicalDocumentsDoc() {
  const bytes = await createMedicalDocumentsPdfBytes();
  if (!bytes) throw new Error("Could not create medical documents.");
  return PDFLib.PDFDocument.load(bytes);
}

async function createPrescriptionDoc() {
  const doc = await loadTemplate(TEMPLATES.prescription);
  const name = $("medicalName").value.trim() || getEmployee().name;
  const date = $("medicalDate").value || getEmployee().date;
  const amount = Number($("medicalAmount").value || 0);

  fillPrescriptionAndInvoice(doc, name, date, amount);
  return doc;
}

async function appendDocument(targetDoc, source) {
  if (!source) throw new Error("A PDF section could not be created.");
  const sourceDoc = typeof source.getPages === "function" ? source : await PDFLib.PDFDocument.load(source);
  const pageIndexes = sourceDoc.getPages().map((_, index) => index);
  const pages = await targetDoc.copyPages(sourceDoc, pageIndexes);
  pages.forEach(page => targetDoc.addPage(page));
}

async function downloadAllDocuments() {
  if (!window.PDFLib || !window.jspdf || !window.html2canvas) {
    return alert("PDF libraries did not load. Please check your internet connection and reload.");
  }
  if (!entertainmentRows.length) generateEntertainment();
  if (!fuelRows.length) generateFuel();
  if (!medicalRows.length) generateMedical();

  const button = $("downloadAll");
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Preparing...";

  try {
    const combined = await PDFLib.PDFDocument.create();
    const entertainmentForm = await createStandardFormDoc("entertainment", formRowsFromEntertainment(entertainmentRows));
    const entertainmentSlips = await createReceiptGridPdfBytes("#entReceipts .receipt", 6);
    const fuelForm = await createFuelFormDoc();
    const fuelSlips = await createHtmlPagesPdfBytes("#fuelReceipts .fuel-page");
    const medicalForm = await createStandardFormDoc("medical", medicalRows);
    const prescription = await createMedicalDocumentsPdfBytes();

    await appendDocument(combined, entertainmentForm);
    await appendDocument(combined, entertainmentSlips);
    await appendDocument(combined, fuelForm);
    await appendDocument(combined, fuelSlips);
    await appendDocument(combined, medicalForm);
    await appendDocument(combined, prescription);

    const bytes = await combined.save();
    saveBytes(bytes, "all-reimbursements-combined.pdf", "application/pdf");
  } catch (error) {
    alert(`Unable to create combined PDF: ${error.message}`);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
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
      if (fuelRows.length) renderFuelFormPreview(getFuelDisplayRows(fuelRows));
      if (medicalRows.length) renderFormPreview("medicalFormPreview", "REIMBURSEMENT OF MEDICAL EXPENSES", medicalRows);
    });
  });

  ["medicalName", "medicalDate", "medicalAmount", "medicalDescription"].forEach((id) => {
    $(id).addEventListener("input", refreshMedicalPreviews);
  });

  $("generateEntertainment").addEventListener("click", generateEntertainment);
  $("downloadEntertainmentReceipts").addEventListener("click", () => downloadReceiptGrid("#entReceipts .receipt", "entertainment-slips.pdf", 6));
  $("downloadEntertainmentForm").addEventListener("click", () => downloadStandardForm("entertainment", formRowsFromEntertainment(entertainmentRows), "entertainment-reimbursement-filled.pdf"));

  $("generateFuel").addEventListener("click", generateFuel);
  $("downloadFuelReceipts").addEventListener("click", () => downloadReceipts("#fuelReceipts .fuel-page", "fuel-slips.pdf"));
  $("downloadFuelForm").addEventListener("click", downloadFuelForm);

  $("generateMedical").addEventListener("click", generateMedical);
  $("downloadPrescription").addEventListener("click", downloadPrescription);
  $("downloadMedicalForm").addEventListener("click", () => downloadStandardForm("medical", medicalRows, "medical-reimbursement-filled.pdf"));
  $("downloadAll").addEventListener("click", downloadAllDocuments);
}

setMonthlyDefaults();
updateHeader();
bindEvents();
generateEntertainment();
generateFuel();
generateMedical();
