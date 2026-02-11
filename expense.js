let editMode = false;
let editId = null;

document.addEventListener('DOMContentLoaded', function() {
    // ১. চেক করা কোনো এডিট রিকোয়েস্ট আছে কি না
    const storedEditId = localStorage.getItem('edit_item_id');
    
    if (storedEditId) {
        editMode = true;
        editId = parseInt(storedEditId);
        loadDataForEdit(editId); // ফর্ম ফিলাপ করা
        localStorage.removeItem('edit_item_id'); // আইডি মুছে ফেলা যাতে রিফ্রেশ দিলে নরমাল মোড আসে
    } else {
        document.getElementById('date').valueAsDate = new Date();
    }
});

function loadDataForEdit(id) {
    const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
    const item = db.find(i => i.id === id);
    
    if (item) {
        // ফর্মে ডাটা বসানো
        document.getElementById('amount').value = item.amount;
        document.getElementById('title').value = item.title;
        document.getElementById('category').value = item.category;
        document.getElementById('date').value = item.date;
        switchType(item.type);
        
        // বাটন টেক্সট চেঞ্জ
        document.querySelector('button[type="submit"]').innerText = "Update Transaction";
        document.querySelector('h2').innerText = "Edit Transaction";
    }
}

function switchType(type) {
    const btnExp = document.getElementById('tabExpense');
    const btnInc = document.getElementById('tabIncome');
    document.getElementById('entryType').value = type;

    if (type === 'expense') {
        btnExp.className = "py-2.5 rounded-lg text-sm font-bold shadow-sm bg-white text-red-600 transition-all";
        btnInc.className = "py-2.5 rounded-lg text-sm font-bold text-gray-500 transition-all";
    } else {
        btnExp.className = "py-2.5 rounded-lg text-sm font-bold text-gray-500 transition-all";
        btnInc.className = "py-2.5 rounded-lg text-sm font-bold shadow-sm bg-white text-green-600 transition-all";
    }
}

document.getElementById('transactionForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const amountVal = document.getElementById('amount').value;
    const titleVal = document.getElementById('title').value;
    
    if(!amountVal || !titleVal) return alert("Please fill amount and title");

    const newData = {
        id: editMode ? editId : Date.now(), // এডিট হলে পুরনো আইডি, নতুন হলে নতুন আইডি
        type: document.getElementById('entryType').value,
        amount: parseFloat(amountVal),
        title: titleVal,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value,
        person: null
    };

    let db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];

    if (editMode) {
        // এডিট মোড: পুরনো ডাটা খুঁজে রিপ্লেস করা
        const index = db.findIndex(item => item.id === editId);
        if (index !== -1) {
            db[index] = newData;
            alert("Updated Successfully!");
        }
    } else {
        // নরমাল মোড: নতুন ডাটা অ্যাড
        db.push(newData);
        alert("Saved Successfully!");
    }

    localStorage.setItem('expense_tracker_db', JSON.stringify(db));

    // রিসেট
    this.reset();
    document.getElementById('date').valueAsDate = new Date();
    switchType('expense');
    document.querySelector('button[type="submit"]').innerText = "Save";
    document.querySelector('h2').innerText = "New Transaction";
    editMode = false;
});