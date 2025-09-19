const prompt = require("prompt-sync")({sigint:true});
const fecha = prompt("Ingrese fecha YYYY-MM-DD: ");
(async f=>{
  const data = await (await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${f}/v1/currencies/eur.json`)).json();
  console.log(data.eur?.ars ? `