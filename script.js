// Get HTML elements
const form = document.getElementById("expense-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expensesDisplay = document.getElementById("expenses");

const transactionList = document.getElementById("transaction-list");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update dashboard
function updateDashboard() {

    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }

    });

    let balance = income - expenses;

    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    incomeDisplay.textContent = "₹" + income.toFixed(2);
    expensesDisplay.textContent = "₹" + expenses.toFixed(2);
    // Budget warning
if (monthlyBudget > 0) {
    if (expenses >= monthlyBudget) {
        alert("Warning! You have reached your monthly budget!");
    } else if (expenses >= monthlyBudget * 0.8) {
        alert("Careful! You have used 80% of your budget.");
    }
}
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<li>No transactions yet.</li>";
        return;
    }

    transactions.forEach(function(transaction) {

        const li = document.createElement("li");

        const name = document.createElement("span");
        name.textContent =
            transaction.description + " (" +
            transaction.category + ")";

        const amount = document.createElement("strong");

        if (transaction.type === "income") {
            amount.textContent =
                "+ ₹" + transaction.amount.toFixed(2);
            amount.style.color = "green";
        } else {
            amount.textContent =
                "- ₹" + transaction.amount.toFixed(2);
            amount.style.color = "red";
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            transactions = transactions.filter(function(item) {
                return item.id !== transaction.id;
            });

            saveTransactions();
            refreshApp();

        });

        li.appendChild(name);
        li.appendChild(amount);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);

    });
}

// Refresh dashboard and history
function refreshApp() {
    updateDashboard();
    displayTransactions();
}

// Add new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(transaction);

    saveTransactions();

    refreshApp();

    form.reset();

    alert("Transaction added successfully!");
});

// Show saved data when website opens
refreshApp

const budgetInput = document.getElementById("budget-input");
const setBudgetButton = document.getElementById("set-budget");
const budgetStatus = document.getElementById("budget-status");

// Load saved budget
let monthlyBudget = Number(localStorage.getItem("monthlyBudget")) || 0;

// Display saved budget
if (monthlyBudget > 0) {
    budgetInput.value = monthlyBudget;
    budgetStatus.textContent = "Your budget is ₹" + monthlyBudget;
}

// Set and save budget
setBudgetButton.addEventListener("click", function () {
    const budget = Number(budgetInput.value);

    if (!budget || budget <= 0 || !Number.isFinite(budget)) {
        alert("Please enter a valid budget!");
        return;
    }

    monthlyBudget = budget;

    localStorage.setItem("monthlyBudget", monthlyBudget);

    budgetStatus.textContent = "Your budget is ₹" + monthlyBudget;

    alert("Budget saved successfully!");
});