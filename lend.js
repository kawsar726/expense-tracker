let editMode = false;
let editId = null;

document.addEventListener('DOMContentLoaded', function() {
    const storedEditId = localStorage.getItem('edit_item_id');
    
    if (storedEditId) {
        editMode = true;
        editId = parseInt(storedEditId);
        loadLendData(editId);
        localStorage.removeItem('edit_item_id');
    } else {
        document.getElementById('date').valueAsDate = new Date();
    }
});

function loadLendData(id) {
    const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
    const item = db.find(i => i.id === id);

    if (item) {
        document.getElementById('personName').value = item.person;
        document.getElementById('amount').value = item.amount;
        document.getElementById('date').value = item.date;
        setLendType(item.type);

        document.querySelector('button[type="submit"]').innerText = "Update Record";
        document.querySelector('h2').innerText = "Edit Record";
    }
}

function setLendType(type) {
    document.getElementById('lendType').value = type;
    const cardLend = document.getElementById('cardLend');
    const cardBorrow = document.getElementById('cardBorrow');

    if (type === 'lend') {
        cardLend.className = "border-2 border-orange-500 bg-orange-50 p-4 rounded-xl text-center cursor-pointer transition shadow-sm";
        cardLend.querySelector('p').classList.replace('text-gray-500', 'text-orange-700');
        
        cardBorrow.className = "border border-gray-200 bg-white p-4 rounded-xl text-center cursor-pointer transition opacity-60";
        cardBorrow.querySelector('p').classList.replace('text-purple-700', 'text-gray-500');
    } else {
        cardLend.className = "border border-gray-200 bg-white p-4 rounded-xl text-center cursor-pointer transition opacity-60";
        cardLend.querySelector('p').classList.replace('text-orange-700', 'text-gray-500');
        
        cardBorrow.className = "border-2 border-purple-500 bg-purple-50 p-4 rounded-xl text-center cursor-pointer transition shadow-sm";
        cardBorrow.querySelector('p').classList.replace('text-gray-500', 'text-purple-700');
    }
}

document.getElementById('lendForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const person = document.getElementById('personName').value;
    const amount = document.getElementById('amount').value;
    
    if(!person || !amount) return alert("Please fill all fields");

    const newData = {
        id: editMode ? editId : Date.now(),
        type: document.getElementById('lendType').value,
        person: person,
        amount: parseFloat(amount),
        title: 'Loan',
        category: 'Loan',
        date: document.getElementById('date').value
    };

    let db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];

    if (editMode) {
        const index = db.findIndex(item => item.id === editId);
        if (index !== -1) {
            db[index] = newData;
            alert("Updated Successfully!");
        }
    } else {
        db.push(newData);
        alert("Saved Successfully!");
    }

    localStorage.setItem('expense_tracker_db', JSON.stringify(db));

    this.reset();
    document.getElementById('date').valueAsDate = new Date();
    setLendType('lend');
    document.querySelector('button[type="submit"]').innerText = "Save Record";
    document.querySelector('h2').innerText = "Lend Manager";
    editMode = false;
});