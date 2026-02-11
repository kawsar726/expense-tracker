const translations = {
    en: {
        // Dashboard & Nav
        dashboard: "Dashboard",
        net_balance: "Net Balance",
        spent: "Spent",
        income: "Income",
        expense: "Expense",
        given: "Given",
        taken: "Taken",
        home: "Home",
        add: "Add",
        lend: "Lend",
        history: "History",
        people: "People",
        
        // Actions & Buttons
        save: "Save",
        save_record: "Save Record",
        update: "Update",
        delete: "Delete",
        edit: "Edit",
        cancel: "Cancel",
        yes_delete: "Yes, Delete",
        yes_do_it: "Yes, Do it",
        search_placeholder: "Search name/title...",
        
        // Forms
        new_transaction: "New Transaction",
        lend_manager: "Lend Manager",
        amount: "Amount",
        description: "Description",
        category: "Category",
        date: "Date",
        person_name: "Person Name",
        type_expense: "Expense",
        type_income: "Income",
        type_given: "GIVEN (Pabo)",
        type_taken: "TAKEN (Dena)",
        
        // Categories
        Food: "Food",
        Transport: "Transport",
        Shopping: "Shopping",
        Bills: "Bills",
        Salary: "Salary",
        Other: "Other",
        Loan: "Loan",
        Settlement: "Settlement",

        // People Report
        people_report: "People Report",
        net_balance_person: "Net balance per person",
        receivable: "Receivable (Pabo)",
        payable: "Payable (Dena)",
        received: "Received",
        paid: "Paid",
        settle_btn: "Mark as Settled",
        all_settled: "All accounts settled!",
        
        // Popups & Messages
        success: "Success",
        error: "Error",
        oops: "Oops!",
        saved_msg: "Saved successfully.",
        updated_msg: "Updated successfully.",
        deleted_msg: "Deleted successfully.",
        settled_msg: "Balance settled successfully.",
        confirm_delete_title: "Delete Transaction?",
        confirm_delete_desc: "This cannot be undone.",
        confirm_settle_title: "Settle Balance?",
        confirm_settle_desc: "Are you sure to clear this balance?",
        fill_all: "Please fill all fields!",
        no_data: "No transactions found.",
        backup_downloaded: "Backup downloaded!"
    },
    bn: {
        // Dashboard & Nav
        dashboard: "ড্যাশবোর্ড",
        net_balance: "বর্তমান ব্যালেন্স",
        spent: "খরচ হয়েছে",
        income: "আয়",
        expense: "খরচ",
        given: "পাবো (Given)",
        taken: "দেনা (Taken)",
        home: "হোম",
        add: "যোগ",
        lend: "লোন",
        history: "হিসাব",
        people: "মানুষ",
        
        // Actions & Buttons
        save: "সেভ করুন",
        save_record: "সেভ করুন",
        update: "আপডেট",
        delete: "ডিলিট",
        edit: "এডিট",
        cancel: "বাদ দিন",
        yes_delete: "হ্যাঁ, ডিলিট",
        yes_do_it: "হ্যাঁ, করুন",
        search_placeholder: "নাম দিয়ে খুঁজুন...",
        
        // Forms
        new_transaction: "নতুন লেনদেন",
        lend_manager: "লোন ম্যানেজার",
        amount: "টাকার পরিমাণ",
        description: "বিবরণ",
        category: "ক্যাটাগরি",
        date: "তারিখ",
        person_name: "ব্যাক্তির নাম",
        type_expense: "খরচ",
        type_income: "আয়",
        type_given: "দিয়েছি (পাবো)",
        type_taken: "নিয়েছি (দেনা)",
        
        // Categories
        Food: "খাবার",
        Transport: "যাতায়াত",
        Shopping: "কেনাকাটা",
        Bills: "বিল",
        Salary: "বেতন",
        Other: "অন্যান্য",
        Loan: "ধার/লোন",
        Settlement: "হিসাব ক্লিয়ার",

        // People Report
        people_report: "মানুষের রিপোর্ট",
        net_balance_person: "কার কাছে কত পাওনা",
        receivable: "পাবেন (Receivable)",
        payable: "দিতে হবে (Payable)",
        received: "টাকা পেয়েছি",
        paid: "টাকা দিয়েছি",
        settle_btn: "হিসাব ক্লিয়ার করুন",
        all_settled: "সব হিসাব ক্লিয়ার!",
        
        // Popups & Messages
        success: "সফল!",
        error: "ভুল হয়েছে",
        oops: "উফ!",
        saved_msg: "সঠিকভাবে সেভ হয়েছে।",
        updated_msg: "আপডেট করা হয়েছে।",
        deleted_msg: "ডিলিট করা হয়েছে।",
        settled_msg: "হিসাব ক্লিয়ার করা হয়েছে।",
        confirm_delete_title: "ডিলিট করবেন?",
        confirm_delete_desc: "এটা আর ফিরে পাওয়া যাবে না।",
        confirm_settle_title: "হিসাব ক্লিয়ার?",
        confirm_settle_desc: "আপনি কি নিশ্চিত যে হিসাব মেটাতে চান?",
        fill_all: "সব ঘর পূরণ করুন!",
        no_data: "কোনো লেনদেন পাওয়া যায়নি।",
        backup_downloaded: "ব্যাকআপ ডাউনলোড হয়েছে!"
    }
};

// Global function to get text
function t(key) {
    const lang = localStorage.getItem('app_lang') || 'en';
    return translations[lang][key] || key;
}

// Global function to get current language
function getLang() {
    return localStorage.getItem('app_lang') || 'en';
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = getLang();
    applyLanguage(savedLang);
    updateSwitchButton(savedLang);
});

function toggleLanguage() {
    const currentLang = getLang();
    const newLang = currentLang === 'en' ? 'bn' : 'en';
    localStorage.setItem('app_lang', newLang);
    location.reload(); // পেজ রিলোড দিলে সব JS নতুন ভাষায় লোড হবে
}

function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerText = translations[lang][key];
            }
        }
    });

    // Dropdown Categories Update
    const catSelect = document.getElementById('category');
    if(catSelect) {
        Array.from(catSelect.options).forEach(option => {
            if(translations[lang][option.value]) {
                // ইমোজি ঠিক রাখার জন্য আমরা ভ্যালু চেক করে টেক্সট বসাচ্ছি
                const emojis = {Food: "🍔", Transport: "🚗", Shopping: "🛒", Bills: "💡", Salary: "💰", Other: "✨"};
                const emoji = emojis[option.value] || "";
                option.text = emoji + " " + translations[lang][option.value];
            }
        });
    }
}

function updateSwitchButton(lang) {
    const btn = document.getElementById('langBtn');
    if(btn) btn.innerText = lang === 'en' ? 'বাংলা' : 'English';
}