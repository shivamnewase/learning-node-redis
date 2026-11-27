const express = require('express');
const router = express.Router();
const { generateOtpStore, verifyOtp, otpStatus, deleteOtp} = require('../controller');

router.post('/generate-otp', generateOtpStore);
// router.post('/get-otp',getOtp);
router.post('/verify-otp', verifyOtp);
router.get('/otp-status/:email', otpStatus);
router.delete('/delete-otp/:email', deleteOtp)

module.exports = router;   