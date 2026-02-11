document.addEventListener('DOMContentLoaded', () => {
    generatePersonReport();
});

function generatePersonReport() {
    const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
    const container = document.getElementById('personList');
    const report = {};

    db.forEach(item => {
        if (['lend', 'borrow', 'settlement'].includes(item.type)) {
            const name = item.person.trim().toLowerCase();
            const displayName = item.person;
            if (!report[name]) report[name] = { balance: 0, displayName: displayName };
            if (item.type === 'lend') report[name].balance += item.amount;
            else if (item.type === 'borrow') report[name].balance -= item.amount;
            else if (item.type === 'settlement') report[name].balance += item.amount;
        }
    });

    container.innerHTML = '';
    const keys = Object.keys(report);
    let hasData = false;

    keys.forEach(key => {
        const person = report[key];
        const balance = Math.round(person.balance * 100) / 100;

        if (balance === 0) return;
        
        hasData = true;
        let statusText, colorClass, btnText, btnColor;

        if (balance > 0) {
            statusText = t('receivable');
            colorClass = "text-green-600";
            btnText = t('received');
            btnColor = "bg-green-100 text-green-700 hover:bg-green-200";
        } else {
            statusText = t('payable');
            colorClass = "text-red-600";
            btnText = t('paid');
            btnColor = "bg-red-100 text-red-700 hover:bg-red-200";
        }

        const html = `
            <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3">
                <div class="flex justify-between items-start mb-3">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-lg">
                            ${person.displayName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p class="font-bold text-gray-800 text-lg capitalize">${person.displayName}</p>
                            <p class="text-[10px] text-gray-400 uppercase tracking-wide">${statusText}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="font-bold ${colorClass} text-xl">৳${Math.abs(balance)}</p>
                    </div>
                </div>
                <button onclick="settleDebt('${person.displayName}', ${balance})" class="w-full py-3 rounded-lg text-sm font-bold ${btnColor} transition-colors flex justify-center items-center gap-2">
                    <i class="fas fa-check-circle"></i> ${t('settle_btn')}
                </button>
            </div>
        `;
        container.innerHTML += html;
    });

    if (!hasData) {
        container.innerHTML = `<p class="text-center mt-10 text-gray-400">${t('all_settled')}</p>`;
    }
}

function settleDebt(name, currentBalance) {
    showConfirm(t('confirm_settle_title'), t('confirm_settle_desc'), () => {
        const transaction = {
            id: Date.now(),
            type: 'settlement',
            amount: -currentBalance,
            person: name,
            title: 'Settled',
            category: 'Settlement',
            date: new Date().toISOString().slice(0, 10)
        };
        const db = JSON.parse(localStorage.getItem('expense_tracker_db')) || [];
        db.push(transaction);
        localStorage.setItem('expense_tracker_db', JSON.stringify(db));
        
        generatePersonReport();
        showToast(t('success'), t('settled_msg'));
    });
}