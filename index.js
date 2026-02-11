document.addEventListener('DOMContentLoaded', () => {
    calculateDashboardStats();
});

function calculateDashboardStats() {
    const transactions = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
    const now = new Date();
    const currentMonthKey = now.toISOString().slice(0, 7); // YYYY-MM
    
    document.getElementById('currentMonthDisplay').innerText = now.toLocaleString('default', { month: 'long', year: 'numeric' });

    let totals = { income: 0, expense: 0, given: 0, taken: 0 };

    transactions.forEach(item => {
        if (item.date.startsWith(currentMonthKey) && item.type !== 'settlement') {
            const amount = parseFloat(item.amount);
            if (item.type === 'income') totals.income += amount;
            else if (item.type === 'expense') totals.expense += amount;
            else if (item.type === 'lend') totals.given += amount;
            else if (item.type === 'borrow') totals.taken += amount;
        }
    });

    const netBalance = totals.income - totals.expense;

    // UI Update
    document.getElementById('totalIncome').innerText = totals.income;
    document.getElementById('totalExpense').innerText = totals.expense;
    document.getElementById('totalGiven').innerText = totals.given;
    document.getElementById('totalTaken').innerText = totals.taken;
    document.getElementById('totalBalance').innerText = netBalance;

    // Spending Meter Logic
    let percent = 0;
    if (totals.income > 0) {
        percent = (totals.expense / totals.income) * 100;
        if (percent > 100) percent = 100; // Limit to 100%
    }
    
    document.getElementById('progressBar').style.width = `${percent}%`;
    document.getElementById('spentPercent').innerText = `${Math.round(percent)}% of Income`;
    
    // Color change if over budget (80%+)
    if (percent > 80) {
        document.getElementById('progressBar').classList.replace('bg-indigo-600', 'bg-red-500');
    }
}

// Backup Feature
function downloadBackup() {
    const data = localStorage.getItem('expense_tracker_db');
    if(!data) return alert("No data to backup!");
    
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense_backup_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}