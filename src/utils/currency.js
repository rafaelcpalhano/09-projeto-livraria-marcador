function formatCurrancy(value) {
    const brlValue = `R$ ${value.toFixed(2).replace(".", ",")}`

    console.log(brlValue)
    return brlValue;
}

formatCurrancy(44.1)
