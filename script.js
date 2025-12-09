// SELECTORS
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const addBtn = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");

let expenses = [];

// ADD EXPENSE
addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;

    if (!title || isNaN(amount) || amount <= 0) return alert("Enter valid data!");

    const expense = { id: Date.now(), title, amount, category };
    expenses.push(expense);

    titleInput.value = "";
    amountInput.value = "";

    renderExpenses();
});

// RENDER EXPENSES
function renderExpenses() {
    expenseList.innerHTML = "";

    let filtered = expenses;

    // FILTER
    if (filterCategory.value !== "All") filtered = filtered.filter(e => e.category === filterCategory.value);
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm !== "") filtered = filtered.filter(e => e.title.toLowerCase().includes(searchTerm));

    filtered.forEach(exp => {
        const div = document.createElement("div");
        div.className = "expense-card";
        div.innerHTML = `
            <h3>${exp.title}</h3>
            <p>₹${exp.amount.toFixed(2)}</p>
            <span class="category-badge category-${exp.category}">${exp.category}</span>
            <button class="delete-btn" onclick="deleteExpense(${exp.id})">🗑️</button>
        `;
        expenseList.appendChild(div);
    });

    updateTotal();
}

// DELETE EXPENSE
function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    renderExpenses();
}

// UPDATE TOTAL
function updateTotal() {
    const total = expenses.reduce((sum,e) => sum+e.amount,0);
    totalAmount.textContent = total.toFixed(2);
}

// SEARCH & FILTER
searchInput.addEventListener("keyup", renderExpenses);
filterCategory.addEventListener("change", renderExpenses);

// INITIAL RENDER
renderExpenses();
