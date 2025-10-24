const elements = {
  convertorForm: document.getElementById("convertor-form"),
  fromCurrency: document.getElementById("from-currency"),
  toCurrency: document.getElementById("to-currency"),
  amountInput: document.getElementById("amount"),
  resultDiv: document.getElementById("result"),
};

window.addEventListener("load", fetchCurrencies);

elements.convertorForm.addEventListener("submit", convertCurrency);

async function fetchCurrencies() {
  const response = await fetch(
    "https://api.exchangerate-api.com/v4/latest/USD"
  );
  const data = await response.json();

  const currencyOptions = Object.keys(data.rates);

  currencyOptions.forEach((currency) => {
    const option1 = document.createElement("option");
    option1.value = currency;
    option1.textContent = currency;
    elements.fromCurrency.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = currency;
    option2.textContent = currency;
    elements.toCurrency.appendChild(option2);
  });
}

async function convertCurrency(e) {
  e.preventDefault();

  const amount = parseFloat(elements.amountInput.value);
  const fromCurrencyValue = elements.fromCurrency.value;
  const toCurrencyValue = elements.toCurrency.value;

  if (amount < 0) {
    alert("Please enter valid amount!");
    return;
  }

  const response = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${fromCurrencyValue}`
  );
  const data = await response.json();

  const rate = data.rates[toCurrencyValue];
  const convertedAmount = (amount * rate).toFixed(2);

  elements.resultDiv.textContent = `${amount} ${fromCurrencyValue} = ${convertedAmount} ${toCurrencyValue}`;
}
