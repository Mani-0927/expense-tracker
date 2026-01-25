let transactions = [];

function addTransaction() {
  let desc = document.getElementById("desc").value;
  let amount = document.getElementById("amount").value;
  let type = document.getElementById("type").value;
  let category = document.getElementById("category").value;
  let error = document.getElementById("error");

  if (desc == "" || amount == "") {
    error.innerText = "Please fill all fields";
    return;
  }

  error.innerText = "";

  let obj = {
    desc: desc,
    amount: Number(amount),
    type: type,
    category: category
  };

  transactions.push(obj);
  showTransactions();
}

function showTransactions() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {

    let li = document.createElement("li");
    li.innerHTML = `
      ${transactions[i].desc} 
      (${transactions[i].category}) 
      - ₹${transactions[i].amount}
      <button onclick="deleteTransaction(${i})">X</button>
    `;

    list.appendChild(li);

    if (transactions[i].type == "income") {
      income += transactions[i].amount;
    } else {
      expense += transactions[i].amount;
    }
  }

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = income - expense;
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  showTransactions();
}
