function generateOtp(len) {
    const min = 10 ** (len - 1);  
    const max = 10 ** len - 1;    
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let otp = generateOtp(6);

module.exports ={
    otp,
    generateOtp
}


