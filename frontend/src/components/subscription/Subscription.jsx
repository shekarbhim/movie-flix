import "./Subscription.css";

const plans = [
  { id: 1, name: "Free", key: "free", duration: "/Month" },
  {
    id: 2,
    name: "Premium",
    key: "premium",
    duration: "/Month",
  },
  {
    id: 3,
    name: "Enterprise",
    key: "enterprise",
    duration: "/Month",
  },
];

const features = [
  "AI advisor full time",
  "Unlimited auto tracking",
  "1 Day transaction clearing",
  "Priority customer support",
];

// Dynamic pricing (API ready)
const priceData = {
  free: 0,
  premium: 150,
  enterprise: 180,
};

export default function Subscription() {
  return (
    <div className="subscription-container">
      {plans.map((plan) => (
        <div key={plan.id} className="subscription-card">
          <h3 className="plan-title">{plan.name}</h3>

          <div className="price-wrapper">
            <span className="price">${priceData[plan.key]}</span>
            <span className="duration">{plan.duration}</span>
          </div>

          <ul className="features">
            {features.map((f, i) => (
              <li key={i}>✔ {f}</li>
            ))}
          </ul>

          <button className="plan-btn">Purchase plan</button>
        </div>
      ))}
    </div>
  );
}
