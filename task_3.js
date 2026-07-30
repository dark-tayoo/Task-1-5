function isValidPayInput(hoursWorked, hourlyRate){
    return hourlyRate > 0 && hoursWorked >= 0;
}
function calculateRegularHours(hoursWorked){
    if (hoursWorked <= 40){
        return hoursWorked ;
    }
    else{
        return 40;
    }
    
}
function calculateOvertimeHours(hoursWorked){
    if (hoursWorked > 40){
        return hoursWorked - 40;
    }
    else{
        return 0;
    }
}
function calculateRegularPay(RegularHours, hourlyRate){
    return RegularHours * hourlyRate;
}

function calculateOvertimePay(overtimeHours, hourlyRate){
    return overtimeHours * hourlyRate * 1.5;
}

function generatePayReport(employeeName, hoursWorked, hourlyRate){
    const PayReportisvalid = isValidPayInput(hoursWorked, hourlyRate)
    if (!PayReportisvalid){
        console.log("Pay Report is invalid for " + employeeName);
        return;
    }
    const RegularHours = calculateRegularHours(hoursWorked);
    const overtimeHours = calculateOvertimeHours(hoursWorked);
    const regularPay = calculateRegularPay( RegularHours, hourlyRate);
    const overtimePay = calculateOvertimePay(overtimeHours, hourlyRate);
    const totalPay = regularPay + overtimePay

    console.log('Name: ' + employeeName);
    console.log('Regular hours: '+ RegularHours)
    console.log('Overtime Hours: ' + overtimeHours)
    console.log('Regular Pay:  ' + regularPay)
    console.log('Total pay:  ' + totalPay)
}

generatePayReport("Ada", 35, 2500);
generatePayReport("Musa", 40, 3000);
generatePayReport("Tola", 48, 2000);
generatePayReport("Jane", -5, 2500);