import axios from "axios";
import "dotenv/config";

const sendSmsOtp = async (phone, otp) => {
    const apiKey = process.env.SMS_GETWAY;
    const formattedPhone = phone.startsWith("+91") ? phone : `+91${phone}`;
    const url = `https://2factor.in/API/V1/${apiKey}/SMS/${formattedPhone}/${otp}/OTP1`;

    await axios.get(url);
};
export default sendSmsOtp;