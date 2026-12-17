export default function formatCurrancy(value) {
    const brlValue = `R$ ${value.toFixed(2).replace(".", ",")}`;
    
    return brlValue;
}
