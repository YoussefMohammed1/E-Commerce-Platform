import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const session_id = searchParams.get("session_id");
  const token = localStorage.getItem("token");

  const [message, setMessage] = useState("");
  const [time, setTime] = useState(5);
  const { cleanCart } = useCart();

  useEffect(() => {
    if (!session_id) return;

    fetch(
      `http://localhost/online_shop/public/api/payment/success?session_id=${session_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("Payment Success", data);
        setMessage(data.message);
        cleanCart([]);

        const interval = setInterval(() => {
          setTime((prev) => {
            if (prev <= 1) {
              clearInterval(interval);

              // redirect
              window.location.href = "/cart";

              return 0;
            }

            return prev - 1;
          });
        }, 1000);
      });
  }, [session_id]);

  return (
    <div style={{ marginTop: "100px" }}>
      <h1>{message}</h1>

      <h3 className="text-gray-500">
        You will be redirected to cart page after {time} seconds
      </h3>
    </div>
  );
}
