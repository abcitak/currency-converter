async function loadCurrency() {
    const response = await fetch(
        `https://api.freecurrencyapi.com/v1/currencies?apikey=${API_KEY}`
    );

    const data = await response.json();
    const currencies = data.data;

    const fromSelect = document.querySelector("#from");
    const toSelect = document.querySelector("#to");

    Object.keys(currencies).forEach(code => {
        const option1 = document.createElement("option");
        option1.value = code;
        option1.textContent = `${code} - ${currencies[code].name}`;

        const option2 = option1.cloneNode(true);
        fromSelect.appendChild(option1);
        toSelect.appendChild(option2);
    });

    fromSelect.value = "USD";
    toSelect.value = "TRY";
}

document.addEventListener("DOMContentLoaded", () => {
    loadCurrency();
});