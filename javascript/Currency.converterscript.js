const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");

const output = document.getElementById("output");
const rateText = document.getElementById("rate");
const status = document.getElementById("status");

const convertBtn = document.getElementById("convert");

let currencies = {};
let flagMap = {};

let conversionRequest = 0;


// COMMON CURRENCY FLAG MAPPING

const preferredFlags = {
  PKR: "PK",
  USD: "US",
  GBP: "GB",
  EUR: "DE",
  INR: "IN",
  JPY: "JP",
  CAD: "CA",
  AUD: "AU",
  NZD: "NZ",
  CNY: "CN",
  CHF: "CH",
  SGD: "SG",
  HKD: "HK",
  SAR: "SA",
  AED: "AE",
  TRY: "TR",
  KRW: "KR",
  THB: "TH",
  MYR: "MY",
  IDR: "ID",
  BRL: "BR",
  ZAR: "ZA",
  RUB: "RU",
  BDT: "BD",
  NPR: "NP",
  AFN: "AF",
  QAR: "QA",
  KWD: "KW",
  OMR: "OM",
  EGP: "EG",
  AMD: "AM",
  ALL: "AL",
  ALL : "AL",
  AMD : "AM",
  ANG : "CW",
  AOA : "AO",
  ARS : "AR",
  AUD : "AU",
  AWG : "AW",
  AZN : "AZ",
  BAM : "BA",
  BBD : "BB",
  BDT : "BD",
  BHD : "BH",
  BIF : "BI",
  BMD : "BM",
  BND : "BN",
  BOB : "BO",
  BRL : "BR",
  BSD : "BS",
  BTN : "BT",
  BWP : "BW",
  BZD : "BZ",
  CAD : "CA",
  CDF : "CD",
  CHF : "CH",
  CLP : "CL",
  CNY : "CN",
  COP : "CO",
  CRC : "CR",
  CZK : "CZ",
  DJF : "DJ",
  DKK : "DK",
  DZD : "DZ",
  DOP : "DO",
  EGP : "EG",
  EUR : "EU",
  STN : "ST",
  GBP : "GB",
  GEL : "GE",
  GHS : "GH",
  GIP : "GI",
  GMD : "GM",
  GNF : "GN",
  GTQ : "GT",
  GYD : "GY",
  HKD : "HK",
  HNL : "HN",
  HUF : "HU",
  IDR : "ID",
  ILS : "IL",
  INR : "IN",
  IQD : "IQ",
  IRR : "IR",
  ISK : "IS",
  JMD : "JM",
  JOD : "JO",
  JPY : "JP",
  KES : "KE",
  KGS : "KG",
  KHR : "KH",
  KMF : "KM",
  KWD : "KW",
  KYD : "KY",
  KZT : "KZ",
  LAK : "LA",
  LBP : "LB",
  LKR : "LK",
  LRD : "LR",
  MAD : "MA",
  MGA : "MG",
  MMK : "MM",
  MOP : "MO",
  MUR : "MU",
  MVR : "MV",
  MWK : "MW",
  MXN : "MX",
  MYR : "MY",
  MKD : "MK",
  NAD : "NA",
  NGN : "NG",
  NOK : "NO",
  NPR : "NP",
  NZD : "NZ",
  OMR : "OM",
  PEN : "PE",
  PHP : "PH",
  PKR : "PK",
  PLN : "PL",
  PYG : "PY",
  QAR : "QA",
  RON : "RO",
  RSD : "RS",
  RUB : "RU",
  RWF : "RW",
  SAR : "SA",
  SEK : "SE",
  SGD : "SG",
  SOS : "SO",
  SRD : "SR",
  THB : "TH",
  TJS : "TJ",
  TND : "TN",
  TRY : "TR",
  TTD : "TT",
  TWD : "TW",
  TZS : "TZ",
  UAH : "UA",
  UGX : "UG",
  USD : "US",
  UYU : "UY",
  UZS : "UZ",
  VES : "VE",
  VND : "VN",
  VUV : "VU",
  WST : "WS",
  XAF : "CM" ,
  XOF : "SN" ,
  XCD : "AG" ,
  YER : "YE",
  HTG : "HT",
  ZAR : "ZA",
  ZMW : "ZM",
  ZWL : "ZW",
  AED : "AF",
  CUP : "CU",
  BYN : "BY",
  CMD : "CM",
  CNH: "CN",
  CVE : "CV",
  ERN : "ER",
  ETB: "ET",
  EUR : "UR",
  FJD : "FJ",
  FKP : "FK",
  GGP : "GG",
  IMP : "TM",
  JEP : "JE",
  KPW : "KP",
  LSL : "LS",
  LYD : "LY",
  MDL : "MD",
  MNT : "MN",
  MRU : "MR",
  MZN : "MZ",
  NIO : "NI",
  PAB : "PA",
  PGK : "PG",
  SBD : "SB",
  SCR : "SC",
  SDG : "SD",
  SHP : "SH",
  SLE : "SL",
  SSP : "SS",
  SYP : "SY",
  SVC : "SV",
  SZL : "SZ",
  TMT : "TM",
  TOP : "TO",
  XCG : "CG",
  XDR : "SD",
  XPF : "PF",
  ZWG : "ZW",

};
// FLAG IMAGE URL

function getFlag(code) {

  const countryCode = flagMap[code];

  if (!countryCode) return "";

  return `https://flagsapi.com/${countryCode}/flat/64.png`;

}


// CREATE FLAG IMAGE

function createFlag(code) {

  const src = getFlag(code);

  if (!src) return null;

  const img = document.createElement("img");

  img.src = src;
  img.alt = code + " flag";
  img.className = "flag-img";
  img.loading = "lazy";

  img.onerror = () => {
    img.style.display = "none";
  };

  return img;

}


// LOAD CURRENCIES

async function loadCurrencies() {

  try {

    status.textContent = "Loading currencies...";

    const currencyResponse = await fetch(
      "https://api.frankfurter.dev/v2/currencies"
    );

    if (!currencyResponse.ok) {
      throw new Error("Currency API failed");
    }

    const currencyData = await currencyResponse.json();

    if (!Array.isArray(currencyData)) {
      throw new Error("Invalid currency data");
    }


    // COUNTRY FLAGS API

    let countryData = [];

    try {

      const countryResponse = await fetch(
        "https://restcountries.com/v3.1/all?fields=cca2,currencies"
      );

      if (countryResponse.ok) {

        countryData = await countryResponse.json();

      }

    } catch(error) {

      console.warn("Country API unavailable", error);

    }


    // BUILD FLAG MAP

    flagMap = {};

    countryData.forEach(country => {

      if (!country.currencies || !country.cca2) return;

      Object.keys(country.currencies).forEach(code => {

        if (!flagMap[code]) {

          flagMap[code] = country.cca2;

        }

      });

    });


    // PRIORITY FLAGS

    Object.assign(flagMap, preferredFlags);


    // CURRENCY DATA

    from.innerHTML = "";
    to.innerHTML = "";

    currencies = {};

    currencyData.forEach(currency => {

      const code = currency.iso_code;
      const name = currency.name;

      if (!code || !name) return;

      // Only include actual currencies when type is supplied
      if (currency.type && currency.type !== "currency") return;

      currencies[code] = name;

      const option1 = document.createElement("option");
      const option2 = document.createElement("option");

      option1.value = code;
      option2.value = code;

      option1.textContent = `${code} - ${name}`;
      option2.textContent = `${code} - ${name}`;

      from.appendChild(option1);
      to.appendChild(option2);

    });


    if (!Object.keys(currencies).length) {
      throw new Error("No currencies found");
    }


    // DEFAULT CURRENCIES

    from.value = currencies.PKR ? "PKR" :
                 currencies.EUR ? "EUR" :
                 Object.keys(currencies)[0];

    to.value = currencies.USD ? "USD" :
               Object.keys(currencies)[1] ||
               Object.keys(currencies)[0];


    // CREATE CUSTOM DROPDOWNS

    createCurrencyPicker(from, "fromPicker");
    createCurrencyPicker(to, "toPicker");


    status.textContent =
      `${Object.keys(currencies).length} currencies loaded`;


    convertCurrency();

  } catch(error) {

    console.error(error); 

    status.textContent =
      "Unable to load currencies. Check internet.";

    output.textContent = "Loading failed";

    rateText.textContent =
      "Please refresh and try again.";

  }

}


// CUSTOM CURRENCY DROPDOWN

function createCurrencyPicker(select, pickerId) {

  const picker = document.getElementById(pickerId);

  picker.innerHTML = `

    <button type="button" class="select-btn">
      <span class="selected-flag"></span>
      <span class="selected-name"></span>
      <span><i class="fa-solid fa-caret-down"></i></span>
    </button>

    <div class="currency-menu">

      <div class="currency-search">
        <input type="text"
        placeholder="Search currency..."
        aria-label="Search currency">
      </div>

      <div class="currency-list"></div>

    </div>

  `;

  const button = picker.querySelector(".select-btn");
  const menu = picker.querySelector(".currency-menu");
  const search = picker.querySelector(".currency-search input");
  const list = picker.querySelector(".currency-list");

  const selectedFlag = picker.querySelector(".selected-flag");
  const selectedName = picker.querySelector(".selected-name");


  // UPDATE SELECTED CURRENCY

  function updateSelected() {

    const code = select.value;

    selectedFlag.innerHTML = "";

    const flag = createFlag(code);

    if (flag) {
      selectedFlag.appendChild(flag);
    }

    selectedName.textContent =
      `${code} - ${currencies[code] || code}`;

  }


  // RENDER CURRENCY OPTIONS

  function renderOptions(query = "") {

    list.innerHTML = "";

    const filtered = Object.keys(currencies).filter(code => {

      const text =
        `${code} ${currencies[code]}`.toLowerCase();

      return text.includes(query.toLowerCase());

    });

    if (!filtered.length) {

      const message = document.createElement("div");

      message.className = "no-results";
      message.textContent = "No currency found";

      list.appendChild(message);

      return;

    }


    filtered.forEach(code => {

      const option = document.createElement("button");

      option.type = "button";
      option.className = "currency-option";

      if (code === select.value) {
        option.classList.add("selected");
      }

      const flag = createFlag(code);

      if (flag) {
        option.appendChild(flag);
      }

      const name = document.createElement("span");

      name.textContent =
        `${code} - ${currencies[code]}`;

      option.appendChild(name);


      // SELECT CURRENCY

      option.addEventListener("click", () => {

        select.value = code;

        updateSelected();

        menu.classList.remove("active");

        search.value = "";

        renderOptions();

        convertCurrency();

      });

      list.appendChild(option);

    });

  }


  // OPEN / CLOSE MENU

  button.addEventListener("click", () => {

    document.querySelectorAll(".currency-menu")
      .forEach(otherMenu => {

        if (otherMenu !== menu) {
          otherMenu.classList.remove("active");
        }

      });

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {

      search.value = "";

      renderOptions();

      search.focus();

    }

  });


  // SEARCH

  search.addEventListener("input", () => {

    renderOptions(search.value);

  });


  updateSelected();

  renderOptions();

}


// CLOSE DROPDOWNS WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {

  if (!event.target.closest(".currency-picker")) {

    document.querySelectorAll(".currency-menu")
      .forEach(menu => {
        menu.classList.remove("active");
      });

  }

});


// CONVERT CURRENCY

async function convertCurrency() {

  const requestId = ++conversionRequest;

  const value = Number(amount.value);

  const base = from.value;
  const target = to.value;


  // VALIDATION

  if (
    amount.value.trim() === "" ||
    !Number.isFinite(value) ||
    value < 0
  ) {

    output.textContent = "Enter valid amount";
    rateText.textContent = "";

    return;

  }


  if (!base || !target) {

    output.textContent = "Select currencies";
    rateText.textContent = "";

    return;

  }


  // SAME CURRENCY

  if (base === target) {

    output.textContent =
      value.toLocaleString("en-US") + " " + target;

    rateText.textContent = "1 = 1";

    return;

  }


  output.textContent = "Loading...";

  rateText.textContent = "";


  try {

    const response = await fetch(

      `https://api.frankfurter.dev/v2/rate/${encodeURIComponent(base)}/${encodeURIComponent(target)}`

    );

    if (!response.ok) {
      throw new Error("Rate unavailable");
    }

    const data = await response.json();

    if (!Number.isFinite(data.rate)) {
      throw new Error("Invalid exchange rate");
    }


    // IGNORE OLD REQUEST

    if (requestId !== conversionRequest) return;


    const result = value * data.rate;

    output.textContent =
      result.toLocaleString("en-US", {
        maximumFractionDigits: 4
      }) + " " + target;

    rateText.textContent =
      `1 ${base} = ${data.rate} ${target} | Date: ${data.date}`;


  } catch(error) {

    if (requestId !== conversionRequest) return;

    console.error(error);

    output.textContent = "Rate unavailable";

    rateText.textContent =
      "This currency pair is not currently supported.";

  }

}


// CONVERT BUTTON

convertBtn.addEventListener(
  "click",
  convertCurrency
);


// SWAP CURRENCIES

document.getElementById("swap")
.addEventListener("click", () => {

  const old = from.value;

  from.value = to.value;
  to.value = old;

  // Update both custom dropdowns

  createCurrencyPicker(from, "fromPicker");

  createCurrencyPicker(to, "toPicker");

  convertCurrency();

});


// AUTO CONVERSION

amount.addEventListener("input", convertCurrency);

from.addEventListener("change", convertCurrency);

to.addEventListener("change", convertCurrency);


// START

loadCurrencies();
