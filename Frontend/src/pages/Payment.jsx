import { useState } from "react";
import { CreditCard, Smartphone, Wallet, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();
  const [member, setMember] = useState([]);
  const userId=localStorage.getItem("userId");

  const selectedPlan =
    localStorage.getItem("selectedPlan") || "Professional";

  const plans = {
    Starter: 499,
    Professional: 999,
    Enterprise: 4999,
  };

  const amount = plans[selectedPlan] || 999;

  const [method, setMethod] = useState("upi");

  const [form, setForm] = useState({
    upi: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePayment =async () => {
    try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/user/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({role:"owner"}),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message);
    }
    navigate("/admin/workspace/create");
  } catch (err) {
    console.log(err);
  }
  };

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-6xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center">
          Complete Your Payment
        </h1>

        <p className="text-center text-slate-500 mt-3">
          Secure checkout powered by your payment gateway
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* Payment Form */}

          <div className="lg:col-span-2 bg-white rounded-3xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">
              Select Payment Method
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <button
                onClick={() => setMethod("upi")}
                className={`border rounded-xl p-5 flex gap-3 items-center ${
                  method === "upi"
                    ? "border-indigo-600 bg-indigo-50"
                    : ""
                }`}
              >
                <Wallet />
                UPI
              </button>

              <button
                onClick={() => setMethod("phonepe")}
                className={`border rounded-xl p-5 flex gap-3 items-center ${
                  method === "phonepe"
                    ? "border-indigo-600 bg-indigo-50"
                    : ""
                }`}
              >
                <Smartphone />
                PhonePe
              </button>

              <button
                onClick={() => setMethod("gpay")}
                className={`border rounded-xl p-5 flex gap-3 items-center ${
                  method === "gpay"
                    ? "border-indigo-600 bg-indigo-50"
                    : ""
                }`}
              >
                <Smartphone />
                Google Pay
              </button>

              <button
                onClick={() => setMethod("card")}
                className={`border rounded-xl p-5 flex gap-3 items-center ${
                  method === "card"
                    ? "border-indigo-600 bg-indigo-50"
                    : ""
                }`}
              >
                <CreditCard />
                Credit / Debit Card
              </button>

            </div>

            {/* Dynamic Form */}

            <div className="mt-8">

              {method !== "card" ? (
                <>
                  <label className="font-semibold">
                    {method === "upi"
                      ? "UPI ID"
                      : "Mobile Number"}
                  </label>

                  <input
                    name="upi"
                    value={form.upi}
                    onChange={handleChange}
                    placeholder={
                      method === "upi"
                        ? "lovejot@upi"
                        : "9876543210"
                    }
                    className="w-full border rounded-xl px-4 py-3 mt-2"
                  />
                </>
              ) : (
                <div className="space-y-5">

                  <input
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="Card Number"
                    className="w-full border rounded-xl px-4 py-3"
                  />

                  <input
                    name="cardName"
                    value={form.cardName}
                    onChange={handleChange}
                    placeholder="Card Holder Name"
                    className="w-full border rounded-xl px-4 py-3"
                  />

                  <div className="grid grid-cols-2 gap-4">

                    <input
                      name="expiry"
                      value={form.expiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      className="border rounded-xl px-4 py-3"
                    />

                    <input
                      name="cvv"
                      value={form.cvv}
                      onChange={handleChange}
                      placeholder="CVV"
                      className="border rounded-xl px-4 py-3"
                    />

                  </div>

                </div>
              )}

            </div>

          </div>

          {/* Summary */}

          <div className="bg-white rounded-3xl shadow p-8 h-fit">

            <h2 className="text-2xl font-bold">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between">

                <span>Plan</span>

                <span className="font-semibold">
                  {selectedPlan}
                </span>

              </div>

              <div className="flex justify-between">

                <span>Billing</span>

                <span>Monthly</span>

              </div>

              <hr />

              <div className="flex justify-between text-2xl font-bold">

                <span>Total</span>

                <span>₹{amount}</span>

              </div>

            </div>

            <button
              onClick={handlePayment}
              className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold"
            >
              Pay ₹{amount}
            </button>

            <div className="flex items-center justify-center gap-2 text-green-600 mt-6">

              <ShieldCheck size={20} />

              Secure SSL Encrypted Payment

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Payment;