import React from 'react'
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom'; // or useRouter() in Next.js
import axios from 'axios';
const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Verifying...");
  const sessionId = searchParams.get("session_id");
useEffect(() => {
    const verifySession = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/payment/verify-session?session_id=${sessionId}`);
        setStatus("✅ Payment successful! Course(s) added to your account.");
      } catch (err) {
        setStatus("❌ Payment verification failed.");
      }
    };
    if (sessionId) verifySession();
  }, [sessionId]);
  return (
 
<>
<div className='p-10'>
     <h1 className="text-2xl font-bold mb-4">{status}</h1>
              <Link className='bg-orange-400 px-3 py-3 mt-10 rounded-lg' to={"/"}>Home</Link>
</div>
</>
     

  )
}

export default PaymentSuccess