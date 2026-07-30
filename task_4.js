function isRideFareValid(distance, finalFare){
    return distance > 0 && finalFare >= 1500;
}

function calculateSubtotal(distance){
    return distance * 250;
}

function calculatePeakSurcharge(peaksurcharge, isPeakHour){
    if(isPeakHour === true){
       return peaksurcharge * 0.2;
    }
    return 0;
}
function calculateDiscount(discount, hasPromo){
    if(hasPromo === true){
        return discount * 0.1
    }
    else{
        return 0
    }
}

function calculateRideFare(distance, isPeakHour, hasPromo){
    const distanceCharge = calculateSubtotal(distance);
    const BASE_FARE = 1000
    const subtotal = BASE_FARE + distanceCharge;
    
    const peakSurcharge = calculatePeakSurcharge(subtotal, isPeakHour);
    const currentTotal = subtotal + peakSurcharge;
    const discountAmount = calculateDiscount(currentTotal, hasPromo);
    const finalFare = currentTotal - discountAmount;

    const rideFareIsValid = isRideFareValid(distance, finalFare);
    if (!rideFareIsValid){
        console.log('Invalid details');
        return;
    }
    
    console.log('Distance:  ' +  distance);
    console.log('Base Fare:  1000');
    console.log('Distance charge:  ' + distanceCharge);
    console.log('Peak surcharge:   ' + peakSurcharge);
    console.log('Promo Discount:   ' + discountAmount);
    console.log('Final fare:   ' + finalFare);

}
calculateRideFare(10, false, false);


