function calculate() {
    const income = parseFloat(document.getElementById("income").value) || 0;
    const food = parseFloat(document.getElementById("food").value) || 0;
    const travel = parseFloat(document.getElementById("travel").value) || 0;
    const shopping = parseFloat(document.getElementById("shopping").value) || 0;
    const other = parseFloat(document.getElementById("other").value) || 0;
    const goal = parseFloat(document.getElementById("goal").value) || 0;

    const totalExpense = food + travel + shopping + other;
    const balance = income - totalExpense;
    const chartCtx = document.getElementById("expenseChart").getContext("2d");

    document.getElementById("total-expense").innerText = `Total Expense: $${totalExpense}`;
    document.getElementById("balance").innerText = `Remaining Balance: $${balance}`;

    // Budget Warning
    if (balance < 0) {
        document.getElementById("warning").innerText = "⚠️ Warning: You are overspending!";
    } else {
        document.getElementById("warning").innerText = "";
    }

    // Goal Progress
    if (goal > 0) {
        if (balance >= goal) {
            document.getElementById("goal-status").innerText = "🎉 Goal Achieved!";
        } else {
            document.getElementById("goal-status").innerText = `You need $${goal - balance} more to reach your goal.`;
        }
    }

    // Tip Generator
    const tips = [
        "💡 Tip: Try cooking at home to save on food expenses.",
        "💡 Tip: Track every rupee you spend to understand your habits.",
        "💡 Tip: Avoid impulse buying, sleep on big purchases.",
        "💡 Tip: Use public transport to reduce travel costs.",
        "💡 Tip: Set weekly spending limits."
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById("tip").innerText = randomTip;

    // Draw Pie Chart
    if (window.pieChart) window.pieChart.destroy(); // Destroy previous chart

    window.pieChart = new Chart(chartCtx, {
        type: 'pie',
        data: {
            labels: ['Food', 'Travel', 'Shopping', 'Other'],
            datasets: [{
                label: 'Expenses',
                data: [food, travel, shopping, other],
                backgroundColor: ['#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: false
        }
    });
}
