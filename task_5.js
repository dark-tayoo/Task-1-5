function isWithdrawalValid(withdraw, balance, pin){
    return withdraw >= 0 && withdraw % 1000 === 0 && withdraw < balance && pin === true; 
}

function withdrawalReceipt(Name, pin, withdraw, balance){
    const withdrawalIsVAlid = isWithdrawalValid(withdraw, balance, pin);
  
    if (!withdrawalIsVAlid){
        console.log('Can not withdraw for ' + Name )
        return;
    }
    const balanceAfterWithdrawal = balance - withdraw
    console.log("Name:  " + Name )
    console.log('Withdrawal Amount: ' + withdraw)
    console.log('Remaining balance:  ' + balanceAfterWithdrawal)
}

withdrawalReceipt('Ada', true, 1000, 3000);
withdrawalReceipt(  'Bolu', true, 1500,10000);
withdrawalReceipt('Femi', false, 3000, 10000);
withdrawalReceipt('Tayo', true, 10000, 5000);