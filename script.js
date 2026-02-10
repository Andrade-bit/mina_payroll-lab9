// ====== ELEMENTS ======
const form = document.getElementById("payrollForm");
const empName = document.getElementById("empName");
const hoursInput = document.getElementById("hours");
const rateInput = document.getElementById("rate");
const taxInput = document.getElementById("tax");
const otherDedInput = document.getElementById("otherDed");

const tbody = document.getElementById("payrollTbody");
const msg = document.getElementById("msg");

const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");

const resetBtn = document.getElementById("resetBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

// ====== STORAGE ======
let payroll = [];
let editIndex = -1;

// ====== FORM SUBMIT ======
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = empName.value.trim();
  const hours = parseFloat(hoursInput.value);
  const rate = parseFloat(rateInput.value);
  const taxPercent = parseFloat(taxInput.value);
  const otherDed = parseFloat(otherDedInput.value);

  if(!name || hours < 0 || rate < 0) {
    showMsg("Please enter valid inputs.", "error");
    return;
  }

  const gross = hours * rate;
  const taxDed = gross * (taxPercent / 100);
  const net = gross - taxDed - otherDed;

  const record = { name, hours, rate, gross, taxDed, otherDed, net };

  if(editIndex === -1) {
    payroll.push(record);
    showMsg("Payroll added successfully.", "success");
  } else {
    payroll[editIndex] = record;
    editIndex = -1;
    showMsg("Payroll updated successfully.", "success");
  }

  renderTable();
  updateSummary();
  form.reset();
  taxInput.value = 10;
});

function renderTable() {
  tbody.innerHTML = "";

  payroll.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.name}</td>
      <td>${p.hours}</td>
      <td>₱${p.rate.toFixed(2)}</td>
      <td>₱${p.gross.toFixed(2)}</td>
      <td>₱${p.taxDed.toFixed(2)}</td>
      <td>₱${p.otherDed.toFixed(2)}</td>
      <td>₱${p.net.toFixed(2)}</td>
      <td>
        <button type="button" class="edit" onclick="editRecord(${index})">Edit</button>
        <button type="button" class="delete" onclick="deleteRecord(${index})">Delete</button>
      </td>

    `;
    tbody.appendChild(tr);
  });
}

function updateSummary() {
  let totalGross = 0, totalDed = 0, totalNet = 0;

  payroll.forEach(p => {
    totalGross += p.gross;
    totalDed += p.taxDed + p.otherDed;
    totalNet += p.net;
  });

  sumEmployees.textContent = payroll.length;
  sumGross.textContent = `₱${totalGross.toFixed(2)}`;
  sumDed.textContent = `₱${totalDed.toFixed(2)}`;
  sumNet.textContent = `₱${totalNet.toFixed(2)}`;
}

function editRecord(index) {
  const p = payroll[index];
  empName.value = p.name;
  hoursInput.value = p.hours;
  rateInput.value = p.rate;
  taxInput.value = (p.taxDed / p.gross) * 100;
  otherDedInput.value = p.otherDed;
  editIndex = index;
  showMsg("Editing payroll record.", "info");
}

function deleteRecord(index) {
  payroll.splice(index, 1);
  renderTable();
  updateSummary();
  showMsg("Payroll deleted.", "error");
}

clearAllBtn.addEventListener("click", function() {
  payroll = [];
  renderTable();
  updateSummary();
  showMsg("All records cleared.", "error");
});

resetBtn.addEventListener("click", function() {
  form.reset();
  taxInput.value = 10;
  editIndex = -1;
  msg.textContent = "";
});

function showMsg(text, type) {
  msg.textContent = text;
  msg.className = `msg ${type}`;
}
