let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const container = document.getElementById('transactionsContainer');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const netBalanceEl = document.getElementById('netBalance');

function addTransaction(e) {
    e.preventDefault();
    const date = document.getElementById('date').value;
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const type = document.getElementById('type').value;

    if(!date || !description || !amount || !category || !type) {
        alert('Please fill all fields correctly!');
        return;
    }

    const transaction = {date, description, amount, category, type};
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    renderTransactions();
    clearForm();
}

function renderTransactions() {
    container.innerHTML = '';
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((tr, index) => {
        const card = document.createElement('div');
        card.className = 'transaction-card';

        card.innerHTML = `
            <div class="info">
                <div>${tr.date} | ${tr.category}</div>
                <div>${tr.description}</div>
                <div class="${tr.type === 'Income' ? 'income' : 'expense'}">
                    ₹${tr.amount} (${tr.type})
                </div>
            </div>
            <button onclick="deleteTransaction(${index}, this)">Delete</button>
        `;

        container.appendChild(card);

        if(tr.type === 'Income') totalIncome += tr.amount;
        else totalExpense += tr.amount;
    });

    totalIncomeEl.textContent = totalIncome;
    totalExpenseEl.textContent = totalExpense;
    const netIncome = totalIncome - totalExpense;
    netBalanceEl.textContent = netIncome;

    netBalanceEl.classList.remove('positive','negative');
    if(netIncome >= 0) netBalanceEl.classList.add('positive');
    else netBalanceEl.classList.add('negative');
}

function deleteTransaction(index, btn) {
    const card = btn.parentElement;
    card.classList.add('deleting');
    setTimeout(() => {
        transactions.splice(index, 1);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        renderTransactions();
    }, 300);
}

function clearForm() {
    document.getElementById('date').value = '';
    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';
    document.getElementById('type').value = '';
}

document.getElementById('addBtn').addEventListener('click', addTransaction);
renderTransactions();
