function isValidOrder(price, quantity) {
  return price > 0 && quantity > 0
}

function calculateSubTotal(price,quantity){
    return price * quantity
}

function calculateDiscount(subtotal, isMember){
    if(subtotal > 50000){
        return subtotal * 0.10
    }
    else if(subtotal < 50000 && isMember === true){
        return subtotal * 0.05
    }
    else{
        return 0
    }
}

function calculateDeliveryFee(totalAfterDiscount){
    if(totalAfterDiscount > 40000){
        return 0
    }
    else{
        return 2500
    }
}

function calculateFinalTotal(totalAfterDiscount, deliveryFee) {
  return totalAfterDiscount + deliveryFee;
}

function generateReceipt(price, quantity, isMember) {
  const orderIsValid = isValidOrder(price, quantity);

  if (!orderIsValid) {
    console.log("Invalid order details.");
    return;
  }

  const subtotal = calculateSubTotal(price, quantity);
  const discountAmount = calculateDiscount(subtotal, isMember);
  const totalAfterDiscount = subtotal - discountAmount;
  const deliveryFee = calculateDeliveryFee(totalAfterDiscount);
  const finalTotal = calculateFinalTotal(totalAfterDiscount, deliveryFee);

  console.log(`Subtotal: ` + subtotal);
  console.log(`Discount: ` + discountAmount);
  console.log(`Delivery: ` + deliveryFee); 
  console.log(`Final Total: ` + finalTotal);
}
generateReceipt(12000, 5, false);
generateReceipt(10000, 3, true);
generateReceipt(10000, 3, false);
generateReceipt(-5000, 2, true);