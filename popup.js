document.addEventListener('DOMContentLoaded', () => {
    // Popup HTML (Hardcoded parts removed, will be dynamic)
    const popupHTML = `
        <div id="customToast" class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-8 py-6 rounded-2xl shadow-2xl flex flex-col items-center gap-3 transition-all duration-300 opacity-0 scale-90 z-[100] border border-gray-100 pointer-events-none" style="min-width: 280px;">
            <div id="toastIcon" class="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-sm mb-1"></div>
            <div class="text-center">
                <h4 id="toastTitle" class="font-bold text-gray-800 text-lg"></h4>
                <p id="toastMsg" class="text-sm text-gray-500 font-medium"></p>
            </div>
        </div>

        <div id="confirmModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] hidden flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-xs transform scale-100 transition-all border border-gray-100">
                <div class="text-center mb-6">
                    <div class="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4 shadow-inner">
                        <i class="fas fa-trash-alt text-2xl"></i>
                    </div>
                    <h3 id="confirmTitle" class="text-xl font-extrabold text-gray-800"></h3>
                    <p id="confirmDesc" class="text-sm text-gray-500 mt-2 px-2"></p>
                </div>
                <div class="flex gap-3">
                    <button id="btnCancel" class="flex-1 py-3 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm hover:bg-gray-200 transition"></button>
                    <button id="btnConfirm" class="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 shadow-lg shadow-red-500/30 transition"></button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', popupHTML);
});

function showToast(title, msg, type = 'success') {
    const toast = document.getElementById('customToast');
    const icon = document.getElementById('toastIcon');
    
    document.getElementById('toastTitle').innerText = title;
    document.getElementById('toastMsg').innerText = msg;

    if (type === 'success') {
        icon.className = "w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-2xl mb-1";
        icon.innerHTML = '<i class="fas fa-check-circle"></i>';
    } else if (type === 'error') {
        icon.className = "w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-2xl mb-1";
        icon.innerHTML = '<i class="fas fa-times-circle"></i>';
    }

    toast.classList.remove('opacity-0', 'scale-90', 'pointer-events-none');
    toast.classList.add('opacity-100', 'scale-100');

    setTimeout(() => {
        toast.classList.remove('opacity-100', 'scale-100');
        toast.classList.add('opacity-0', 'scale-90', 'pointer-events-none');
    }, 2000);
}

let confirmCallback = null;
function showConfirm(title, desc, callback) {
    const modal = document.getElementById('confirmModal');
    
    // Dynamic Text from lang.js or passed arguments
    document.getElementById('confirmTitle').innerText = title;
    document.getElementById('confirmDesc').innerText = desc;
    document.getElementById('btnCancel').innerText = t('cancel'); // Translated
    document.getElementById('btnConfirm').innerText = t('yes_do_it'); // Translated
    
    modal.classList.remove('hidden');
    confirmCallback = callback;

    document.getElementById('btnCancel').onclick = () => {
        modal.classList.add('hidden');
        confirmCallback = null;
    };
    document.getElementById('btnConfirm').onclick = () => {
        if (confirmCallback) confirmCallback();
        modal.classList.add('hidden');
    };
}