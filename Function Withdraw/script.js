
let balance = 5000;

function withdraw() {

    let amount = parseFloat(
        document.getElementById("amount").value
    );

    let message = document.getElementById("message");

    if (isNaN(amount) || amount <= 0) {
        message.style.color = "red";
        message.innerHTML = "Please enter a valid amount!";
    }

    else if (amount > balance) {
        message.style.color = "red";
        message.innerHTML = "Insufficient balance!";
    }

    else {
        balance -= amount;

        document.getElementById("balance").innerHTML =
            "$" + balance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        message.style.color = "green";
        message.innerHTML =
            "Withdrawal successful! $" + amount.toFixed(2);

        document.getElementById("amount").value = "";
    }
}

