import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ChoosePlan() {
  const navigate = useNavigate();

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "₹499",
      duration: "/month",
      popular: false,
      features: [
        "5 Team Members",
        "3 Projects",
        "5 GB Storage",
        "Basic Support",
      ],
    },
    {
      id: "professional",
      name: "Professional",
      price: "₹999",
      duration: "/month",
      popular: true,
      features: [
        "25 Team Members",
        "Unlimited Projects",
        "100 GB Storage",
        "Priority Support",
        "Advanced Analytics",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      duration: "",
      popular: false,
      features: [
        "Unlimited Members",
        "Unlimited Projects",
        "Unlimited Storage",
        "Dedicated Support",
        "Custom Integrations",
      ],
    },
  ];

  const choosePlan = (plan) => {
    localStorage.setItem("selectedPlan", plan.id);

    if (plan.id === "enterprise") {
      navigate("/contact-sales");
    } else {
      navigate("/payment");
    }
  };

  return (
    <section className="min-h-screen bg-slate-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold">
            Choose Your Plan
          </h1>

          <p className="text-slate-500 mt-4 text-lg">
            Pick the perfect plan for your team.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {plans.map((plan) => (

            <div
              key={plan.id}
              className={`relative rounded-3xl shadow-lg bg-white p-8 border-2 ${
                plan.popular
                  ? "border-indigo-600 scale-105"
                  : "border-transparent"
              }`}
            >

              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              )}

              <h2 className="text-3xl font-bold">
                {plan.name}
              </h2>

              <div className="mt-5 flex items-end gap-1">

                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span className="text-slate-500 mb-2">
                  {plan.duration}
                </span>

              </div>

              <div className="mt-8 space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle
                      size={20}
                      className="text-green-500"
                    />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <button
                onClick={() => choosePlan(plan)}
                className={`w-full mt-10 py-4 rounded-xl font-semibold transition ${
                  plan.popular
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-slate-200 hover:bg-slate-300"
                }`}
              >
                {plan.id === "enterprise"
                  ? "Contact Sales"
                  : "Choose Plan"}
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default ChoosePlan;