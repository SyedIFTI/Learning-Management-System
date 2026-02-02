import stripe from "../../config/stripe.js";
const verifyPayment = async(req,res)=>{
console.log("Comming")
     const { session_id } = req.query;
console.log(session_id)
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status === 'paid') {
      res.json({ success: true, session });
    } else {
      res.status(400).json({ success: false, message: 'Payment not completed' });
    }
  } catch (err) {
    console.log(err)
    res.status(400).json({ success: false, message: err.message });
  }
}
export {verifyPayment}