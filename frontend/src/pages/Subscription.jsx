export default function Subscription() {

  const plans = [

    {
      name: "Free",
      price: "₹0",
      features: [
        "5 AI Questions/day",
        "Basic Access"
      ]
    },

    {
      name: "Monthly",
      price: "₹1649/month",
      features: [
        "Unlimited AI",
        "Quiz Access",
        "PDF Upload"
      ]
    },

    {
      name: "10 Months",
      price: "₹16490",
      features: [
        "Full Access",
        "Priority Support"
      ]
    },

    {
      name: "1 Year",
      price: "₹19799",
      features: [
        "All Features",
        "Premium AI"
      ]
    }

  ];

  return (

    <div className="

      min-h-screen
      bg-slate-950
      text-white
      p-6

    ">

      <h1 className="

        text-4xl
        font-bold
        text-center
        mb-10

      ">

        💳 Subscription Plans

      </h1>

      <div className="

        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        gap-6

      ">

        {plans.map((plan) => (

          <div

            key={plan.name}

            className="

              bg-slate-800
              rounded-2xl
              p-6
              shadow-lg

            "

          >

            <h2 className="

              text-2xl
              font-bold
              text-cyan-400

            ">

              {plan.name}

            </h2>

            <p className="

              text-3xl
              mt-4
              font-bold

            ">

              {plan.price}

            </p>

            <ul className="mt-4">

              {plan.features.map(
                (feature, index) => (

                <li
                  key={index}
                  className="mb-2"
                >

                  ✅ {feature}

                </li>

              ))}

            </ul>

            <button className="

              mt-6
              w-full
              bg-cyan-500
              py-3
              rounded-xl
              font-bold

            ">

              Choose Plan

            </button>

          </div>

        ))}

      </div>

    </div>

  );

}