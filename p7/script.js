 document.getElementById("convert-btn").addEventListener("click", convertCurrency);

async function convertCurrency() {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("from-currency").value;
    const to = document.getElementById("to-currency").value;
    const result = document.getElementById("result");

    // validation
    if (amount === "" || isNaN(amount)) {
        result.innerText = "Enter valid amount";
        return;
    }

    try {
        let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        let data = await response.json();

        let rate = data.rates[to];
        let converted = (amount * rate).toFixed(2);

        result.innerText = `${amount} ${from} = ${converted} ${to}`;
    } catch (error) {
        console.log(error);
        result.innerText = "Error fetching data";
    }
}