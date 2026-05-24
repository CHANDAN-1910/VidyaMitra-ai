import { useEffect, useState } from "react";

export default function Referral() {

  const [data, setData] = useState({});

  useEffect(() => {

    fetch(
      "https://your-backend.com/api/referral/me",
      {
        headers: {
          Authorization:
            `Bearer ${localStorage.getItem("token")}`
        }
      }
    )
    .then(res => res.json())
    .then(setData);

  }, []);

  return (
    <div>

      <h1>🔗 Referral System</h1>

      <p>Your Code: {data.referralCode}</p>

      <p>Referrals: {data.referralCount}</p>

      <p>Credits: {data.credits}</p>

    </div>
  );
}