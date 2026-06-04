const API_KEY = "YOUR_API_KEY";

const amountInput = document.querySelector("#amount");

amountInput.addEventListener("input", formatInputNumber);

function formatInputNumber(e) {
    let value = e.target.value;

    value = value.replace(/\D/g, "");

    if (!value) {
        e.target.value = "";
        return;
    }

    e.target.value = new Intl.NumberFormat("en-US").format(value);
}

function getCleanAmount() {
    return parseFloat(document.querySelector("#amount").value.replace(/,/g, ""));
}


async function convertCurrency() {
    const amount = getCleanAmount();
    const from = document.querySelector('#from').value;
    const to = document.querySelector('#to').value;


    try {
        if (isNaN(amount) || amount <= 0) {
            alert("Please enter a valid amount.");
            return;
        }

        const response = await fetch(
            `https://api.freecurrencyapi.com/v1/latest?apikey=${API_KEY}&base_currency=${from}&currencies=${to}`
        )

        const data = await response.json();
        const rate = data.data[to];
        const result = amount * rate;

        document.querySelector("#result").innerHTML =
            `${amount.toLocaleString("en-US")} ${from} = 
                ${result.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })} ${to}`;
    } catch (error) {
        console.log(error);
        document.querySelector("#result").innerHTML = "Bir hata oluştu";
    }
}

function swapCurrencies() {
    const from = document.querySelector("#from");
    const to = document.querySelector("#to");

    let fromVal = from.value;

    from.value = to.value;
    to.value = fromVal;
}
