let allInputValues = Array.from(document.querySelectorAll('input'));
let submitBtn = document.querySelector('button');
let tableBody = document.getElementById('tbody');

let serialNumber = 0;

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    serialNumber++;

    let tr = document.createElement('tr');

    // S.NO
    let td = document.createElement('td');
    td.textContent = serialNumber;
    tr.appendChild(td);

    // Input values
    allInputValues.forEach(input => {
        let td = document.createElement('td');
        td.textContent = input.value;
        tr.appendChild(td);
    });

    // EDIT BUTTON
    let editTd = document.createElement('td');
    let editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.className = "btn btn-warning btn-sm";

    editBtn.addEventListener('click', () => {
        let tds = tr.querySelectorAll('td');

        allInputValues.forEach((input, index) => {
            input.value = tds[index + 1].textContent;
        });

        tableBody.removeChild(tr);
    });

    editTd.appendChild(editBtn);
    tr.appendChild(editTd);

    // DELETE BUTTON
    let deleteTd = document.createElement('td');
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn btn-danger btn-sm";

    deleteBtn.addEventListener('click', () => {
        tableBody.removeChild(tr);
    });

    deleteTd.appendChild(deleteBtn);
    tr.appendChild(deleteTd);

    tableBody.appendChild(tr);

    // Clear inputs
    allInputValues.forEach(input => input.value = "");
});
