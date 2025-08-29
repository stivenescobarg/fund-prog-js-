function calculateTip(billAmount, tipPercentage) {
    // Validar que ambos parámetros sean números
    if (typeof billAmount !== 'number' || typeof tipPercentage !== 'number') {
        return 'Error: Ambos parámetros deben ser números';
    }

    if (billAmount < 0 || tipPercentage < 0) {
        return 'Error: Los valores no pueden ser negativos';
    }

    return billAmount * (tipPercentage / 100);

}

console.log(calculateTip(100, 15));   
console.log(calculateTip(-100, 15));   
console.log(calculateTip(100, -5));   
console.log(calculateTip("100", 15));  
console.log(calculateTip(100, "15"));