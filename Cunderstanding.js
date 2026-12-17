function calculateBill (itemPrice, quantity){
    let subTotal = itemPrice * quantity
    let deliveryFee = 1500
    let totalBill = subTotal + deliveryFee
    return totalBill

}
let totalBill = calculateBill(3000,4)
console.log(totalBill)

function shoppingBill(rice,oil,noodles){
    let riceTotal = 3 * rice
    let oilTotal = 2 * oil
    let noodlesTotal = 4 * noodles
    let total = riceTotal + oilTotal + noodlesTotal 
    return total
}
let total  = shoppingBill(5000,3500, 1000)
// if(total>25000){
//   let  discount = 2000
//   console.log(discount)
    
// }
// else{
//     "you can't have this"
// }
console.log(`Your total is ${total}`)