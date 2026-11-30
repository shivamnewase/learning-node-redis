const { generateOtp } = require("../generateOtp");
const client = require("../redis")

async function generateOtpStore(req, res) {
    try {
        const { email } = req.body;
        console.log("email", email)
        if (!email) {
            return res.status(400).json({ message: "email required", filed: "email" })
        };

        const otp = generateOtp(6)

        const result = await client.set(`otp:${email}`, otp, { NX: true, EX: 120 });
        if (result === null) {
            return res.status(429).json({ message: "OTP already generated, wait for expiry" });
        };

        console.log('store otp in redis ...')
        res.status(200).json({ data: { email, otp }, message: "success" });


    } catch (err) {
        console.error(err)
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function getOtp(req, res) {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "email need to pass to get opt" });
        };

        const otp = await client.get(`otp:${email}`);
        if (!otp) {
            return res.status(400).json({ message: "otp is not avilable" });
        }

        res.status(200).json({ data: { otp }, message: "otp for these email " });


    } catch (err) {
        console.error(err)
        return res.status(500).json({
            message: "Internal server error"
        });

    }
};

async function verifyOtp(req, res) {
    try {
        const { email, otp } = req.body;
        if (!email) {
            return res.status(400).json({ message: "email can pass" });
        }
       const storedOtp = await client.get(`otp:${email}`);
        if (!storedOtp) {
            return res.status(400).json({ message: "otp is expired !" });
        }
       if (storedOtp !== otp) {
    return res.status(400).json({
        message: "Invalid OTP"
    });
}
await client.del(`otp:${email}`);
        res.status(200).json({ message: "OTP verified succesfully ..." });
       
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

async function otpStatus(req, res) {
    try {
        const { email } = req.params;
        if (!email) {
            return res.status(400).json({ message: "email is required" });
        };

        const value = await client.exists(`otp:${email}`);

        if (!value) {
            return res.status(404).json({ message: "OTP is Expire or not exist" })
        }
        const ttl = await client.ttl(`otp:${email}`)
        res.status(200).json({ data: { ttl: ttl }, message: "otp is avilable till that much sec" })

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

async function deleteOtp(req, res) {
    try {
        const { email } = req.params;

        if (!email) {
            return res.status(400).json({ message: "email is required not passed" });
        };

        const value = await client.del(`otp:${email}`);
        console.log(value)
        if (value === 0) {
            return res.status(404).json({
                message: "OTP does not exist"
            });
        }
        res.status(200).json({ message: "OTP deleted successfully ..." });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    getOtp,
    generateOtpStore,
    verifyOtp,
    otpStatus,
    deleteOtp
}
