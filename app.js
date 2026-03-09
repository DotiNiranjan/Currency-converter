const BASE_URL = "https://api.exchangerate-api.com/v4/latest/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

// Populate dropdowns with currencies
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.innerText = currCode;
    option.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      option.selected = "selected";
    }

    select.append(option);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Update flag when currency changes
function updateFlag(element) {
  let currCode = element.value;
  let countryCode = countryList[currCode];

  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
}

// Button click to get exchange rate
btn.addEventListener("click", async (evt) => {
  evt.preventDefault();

  let amountInput = document.querySelector("#amount");
  let amount = amountInput.value;

  if (amount === "" || amount < 1) {
    amount = 1;
    amountInput.value = "1";
  }

  const fromCurr = document.querySelector(".from select").value;
  const toCurr = document.querySelector(".to select").value;

  const URL = `${BASE_URL}${fromCurr}`;

  let response = await fetch(URL);
  let data = await response.json();

  let rate = data.rates[toCurr];

  let finalAmount = amount * rate;

  msg.innerText = `${amount} ${fromCurr} = ${finalAmount.toFixed(2)} ${toCurr}`;
});

// Run conversion automatically when page loads
window.addEventListener("load", () => {
  btn.click();
});