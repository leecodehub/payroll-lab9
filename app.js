let payrollData = [];
let editIndex = null; 

const form = document.getElementById('payrollForm');
const tbody = document.getElementById('payrollTbody');
const clearAllBtn = document.getElementById('clearAllBtn');
const resetBtn = document.getElementById('resetBtn');

const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumDed = document.getElementById('sumDed');
const sumNet = document.getElementById('sumNet');


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('empName').value;
    const hours = parseFloat(document.getElementById('hours').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const taxPercent = parseFloat(document.getElementById('tax').value);
    const otherDed = parseFloat(document.getElementById('otherDed').value);

    const gross = hours * rate;
    const taxAmount = gross * (taxPercent / 100);
    const net = gross - taxAmount - otherDed;

    const record = { name, hours, rate, gross, taxAmount, otherDed, net };

    if (editIndex === null) {
        payrollData.push(record);
    } else {
        payrollData[editIndex] = record;
        editIndex = null;
        document.getElementById('submitBtn').textContent = 'Add Payroll';
    }

    form.reset();
    renderTable();
});

function renderTable() {
    tbody.innerHTML = '';
    let totalGross = 0, totalDed = 0, totalNet = 0;

    payrollData.forEach((item, index) => {
        totalGross += item.gross;
        totalDed += (item.taxAmount + item.otherDed);
        totalNet += item.net;

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.hours}</td>
                <td>₱${item.rate.toFixed(2)}</td>
                <td>₱${item.gross.toFixed(2)}</td>
                <td>₱${item.taxAmount.toFixed(2)}</td>
                <td>₱${item.otherDed.toFixed(2)}</td>
                <td><strong>₱${item.net.toFixed(2)}</strong></td>
                <td>
                    <button class="btn-edit" onclick="editRecord(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteRecord(${index})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    sumEmployees.textContent = payrollData.length;
    sumGross.textContent = `₱${totalGross.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumDed.textContent = `₱${totalDed.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    sumNet.textContent = `₱${totalNet.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
}

window.deleteRecord = (index) => {
    if (confirm("Are you sure you want to delete this record?")) {
        payrollData.splice(index, 1);
        renderTable();
    }
};

window.editRecord = (index) => {
    const item = payrollData[index];
    
    document.getElementById('empName').value = item.name;
    document.getElementById('hours').value = item.hours;
    document.getElementById('rate').value = item.rate;
    document.getElementById('tax').value = (item.taxAmount / item.gross) * 100;
    document.getElementById('otherDed').value = item.otherDed;

    editIndex = index;
    document.getElementById('submitBtn').textContent = 'Update Payroll';
    document.getElementById('empName').focus();
};

clearAllBtn.addEventListener('click', () => {
    if (confirm("Clear all payroll data?")) {
        payrollData = [];
        renderTable();
    }
});

resetBtn.addEventListener('click', () => {
    editIndex = null;
    document.getElementById('submitBtn').textContent = 'Add Payroll';
    form.reset();
});