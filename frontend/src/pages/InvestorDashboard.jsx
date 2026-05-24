import {
  useEffect,
  useState
} from "react";

import {

  getMetrics,

  getRevenue,

  getUpdates

} from "../services/investorService";

export default function InvestorDashboard() {

  const [metrics, setMetrics] =
    useState([]);

  const [revenue, setRevenue] =
    useState([]);

  const [updates, setUpdates] =
    useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData =
    async () => {

      const metricsRes =
        await getMetrics();

      const revenueRes =
        await getRevenue();

      const updatesRes =
        await getUpdates();

      setMetrics(
        metricsRes.data.data
      );

      setRevenue(
        revenueRes.data.data
      );

      setUpdates(
        updatesRes.data.data
      );

    };

  return (

    <div>

      <h1>
        💰 Investor Dashboard
      </h1>

      <h2>
        Startup Metrics
      </h2>

      {metrics.map((item) => (

        <div key={item.id}>

          <p>
            Users:
            {item.total_users}
          </p>

          <p>
            Students:
            {item.active_students}
          </p>

          <p>
            Teachers:
            {item.active_teachers}
          </p>

          <p>
            Schools:
            {item.schools_onboarded}
          </p>

        </div>

      ))}

      <h2>
        Revenue
      </h2>

      {revenue.map((item) => (

        <div key={item.id}>

          <p>
            ₹
            {item.revenue_amount}
          </p>

          <p>
            {item.subscription_plan}
          </p>

        </div>

      ))}

      <h2>
        Investor Updates
      </h2>

      {updates.map((item) => (

        <div key={item.id}>

          <h3>
            {item.title}
          </h3>

          <p>
            {item.description}
          </p>

        </div>

      ))}

    </div>

  );

}