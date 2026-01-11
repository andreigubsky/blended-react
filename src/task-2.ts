type CurrencyType = "USD" | "EUR" | "UAH";

interface ConvertCurrency {
    amount: number, 
    currency: CurrencyType
}

  function convertCurrency({amount, currency}:ConvertCurrency):void{
    console.log(`Converting ${amount} to ${currency}`);
  }

convertCurrency({amount: 1000, currency: "USD"})