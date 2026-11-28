let Prices = [250, 645, 300, 900, 50];

for(let i = 0; i < Prices.length; i++){
    let temp = 0.9 * Prices[i];
    Prices[i] = temp;
}

console.log(Prices);