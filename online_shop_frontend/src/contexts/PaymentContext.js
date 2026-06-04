import { createContext, useContext } from "react";


export let PaymentContext = createContext(null);

export let PaymentProvider = ({children}) => {

    let token = window.localStorage.getItem("token")

    function checkout() {

        if (!token) {
            return;
        }

        fetch("http://localhost/online_shop/public/api/checkout", {
            method: "POST", 
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
        })
        .then((res) => res.json())
        .then((data) => {
            window.location.href = data.data.checkout_url;

        })
    }


    return (
        <PaymentContext.Provider value={{checkout}}>
            {children}
        </PaymentContext.Provider>
    );

}

export function usePayment() {
  return useContext(PaymentContext)
}