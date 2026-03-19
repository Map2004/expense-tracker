let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function render(filter = "all") {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;
    let categoryTotal = {
        Food: 0,
        Travel: 0,
        Other: 0
    };

    let filteredExpenses = expenses;

    if (filter === "today") {
        const today = new Date().toISOString().split("T")[0];
        filteredExpenses = expenses.filter(e => e.date === today);
    }

    filteredExpenses.forEach((e) => {
        const li = document.createElement("li");
        li.innerHTML = `${e.name} - ${e.amount} (${e.category}) [${e.date}]`;
        list.appendChild(li);

        total += Number(e.amount);
        categoryTotal[e.category] += Number(e.amount);
    });

    document.getElementById("total").innerText = total;

    // dashboard
    document.getElementById("foodTotal").innerText = categoryTotal.Food;
    document.getElementById("travelTotal").innerText = categoryTotal.Travel;
    document.getElementById("otherTotal").innerText = categoryTotal.Other;
}

function addExpense() {
    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    if (!name || !amount) {
        alert("กรอกข้อมูลให้ครบ");
        return;
    }

    const date = new Date().toISOString().split("T")[0];

    expenses.push({ name, amount, category, date });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // clear input
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";

    render();
}

// filter functions
function showAll() {
    render("all");
}

function showToday() {
    render("today");
}

render();