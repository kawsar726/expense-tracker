document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('monthFilter').value = new Date().toISOString().slice(0, 7);
    renderList();
    document.getElementById('monthFilter').addEventListener('change', renderList);
    document.getElementById('typeFilter').addEventListener('change', renderList);
    document.getElementById('searchBox').addEventListener('input', renderList);
});

function renderList() {
    const listContainer = document.getElementById('transactionList');
    const selectedMonth = document.getElementById('monthFilter').value;
    const selectedType = document.getElementById('typeFilter').value;
    const searchText = document.getElementById('searchBox').value.toLowerCase();
    
    const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];

    const filtered = db.filter(item => {
        const isMonthMatch = item.date.startsWith(selectedMonth);
        let isTypeMatch = true;
        if (selectedType === 'expense') isTypeMatch = item.type === 'expense';
        if (selectedType === 'income') isTypeMatch = item.type === 'income';
        if (selectedType === 'loan') isTypeMatch = (item.type === 'lend' || item.type === 'borrow' || item.type === 'settlement');
        const title = (item.title || "").toLowerCase();
        const person = (item.person || "").toLowerCase();
        const isSearchMatch = title.includes(searchText) || person.includes(searchText);

        return isMonthMatch && isTypeMatch && isSearchMatch;
    });

    listContainer.innerHTML = '';
    if (filtered.length === 0) {
        listContainer.innerHTML = `<div class="text-center mt-10 text-gray-400"><p>No transactions found.</p></div>`;
        return;
    }

    filtered.reverse().forEach(item => {
        let config = getRenderConfig(item);
        const html = `
            <div class="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center border-l-4 ${config.borderColor} mb-3">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full flex items-center justify-center ${config.bg} ${config.text}"><i class="fas ${config.icon}"></i></div>
                    <div>
                        <p class="font-bold text-gray-800 text-sm">${item.person || item.title}</p>
                        <p class="text-[10px] text-gray-400 uppercase tracking-wider">${item.date} • ${item.category}</p>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-bold text-sm ${config.text}">${config.sign} ৳${item.amount}</p>
                    <div class="flex gap-3 justify-end mt-1">
                        <button onclick="editTransaction(${item.id})" class="text-[10px] text-blue-400 hover:text-blue-600 uppercase font-bold"><i class="fas fa-edit"></i> Edit</button>
                        <button onclick="deleteTransaction(${item.id})" class="text-[10px] text-red-400 hover:text-red-600 uppercase font-bold"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                </div>
            </div>`;
        listContainer.innerHTML += html;
    });
}

// Edit Function: এটা ক্লিক করলে লোকাল স্টোরেজে আইডি সেভ করে সঠিক পেজে নিয়ে যাবে
function editTransaction(id) {
    const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
    const item = db.find(i => i.id === id);
    
    if(item) {
        localStorage.setItem('edit_item_id', id); // আইডি সেভ করলাম
        
        // টাইপ অনুযায়ী পেজে রিডাইরেক্ট
        if (item.type === 'income' || item.type === 'expense') {
            window.location.href = 'expense.html';
        } else {
            window.location.href = 'lend.html';
        }
    }
}

function getRenderConfig(item) {
    if(item.type === 'income') return { borderColor: 'border-green-500', bg: 'bg-green-50', text: 'text-green-600', icon: 'fa-arrow-down', sign: '+' };
    if(item.type === 'expense') return { borderColor: 'border-red-500', bg: 'bg-red-50', text: 'text-red-600', icon: 'fa-arrow-up', sign: '-' };
    if(item.type === 'lend') return { borderColor: 'border-orange-500', bg: 'bg-orange-50', text: 'text-orange-600', icon: 'fa-hand-holding-usd', sign: '' };
    if(item.type === 'borrow') return { borderColor: 'border-purple-500', bg: 'bg-purple-50', text: 'text-purple-600', icon: 'fa-hand-holding', sign: '' };
    if(item.type === 'settlement') return { borderColor: 'border-blue-500', bg: 'bg-blue-50', text: 'text-blue-600', icon: 'fa-check-circle', sign: '✔' };
    return { borderColor: 'border-gray-500', bg: 'bg-gray-50', text: 'text-gray-600', icon: 'fa-question', sign: '' };
}

function deleteTransaction(id) {
    if(confirm("Delete this transaction?")) {
        const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
        const newDb = db.filter(item => item.id !== id);
        localStorage.setItem('expense_tracker_db', JSON.stringify(newDb));
        renderList();
    }
}