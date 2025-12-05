function openTab(tabName) {

    // hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    document.querySelectorAll('.navbar button').forEach(b => b.classList.remove('active'));

    // show the selected tab
    document.getElementById(tabName).style.display = 'block';

    event.target.classList.add('active');

    // remember the last used tab
    localStorage.setItem('activeTab', tabName);
}

window.onload = () => {
    const savedTab = localStorage.getItem('activeTab') || 'dashboard';
    openTab(savedTab);

    loadSavings();
};


const YEARLY_GOAL = 20000;

function loadSavings() {
    let saved = Number(localStorage.getItem("yearlySavings")) || 0;

    document.getElementById("savings-amount").textContent = saved;

    let percent = Math.min((saved / YEARLY_GOAL) * 100, 100);
    document.getElementById("savings-progress").style.width = percent + "%";
}

function setSavings() {
    let input = Number(document.getElementById("savings-input").value);
    if (!input || input <= 0) return;


    let updated = input;

    localStorage.setItem("yearlySavings", updated);

    loadSavings();
}
