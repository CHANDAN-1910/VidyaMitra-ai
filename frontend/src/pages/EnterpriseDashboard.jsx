import {
  useEffect,
  useState
} from "react";

import {

  getOrganizations,

  getSubscriptions

} from "../services/enterpriseService";

export default function EnterpriseDashboard() {

  const [organizations,
    setOrganizations] =
      useState([]);

  const [subscriptions,
    setSubscriptions] =
      useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData =
    async () => {

      const orgRes =
        await getOrganizations();

      const subRes =
        await getSubscriptions();

      setOrganizations(
        orgRes.data.data
      );

      setSubscriptions(
        subRes.data.data
      );

    };

  return (

    <div>

      <h1>
        🏢 Enterprise Dashboard
      </h1>

      <h2>
        Organizations
      </h2>

      {organizations.map((org) => (

        <div key={org.id}>

          <h3>
            {org.organization_name}
          </h3>

          <p>
            {org.organization_type}
          </p>

          <p>
            {org.state_name}
          </p>

        </div>

      ))}

      <h2>
        Enterprise Plans
      </h2>

      {subscriptions.map((sub) => (

        <div key={sub.id}>

          <p>
            {sub.subscription_plan}
          </p>

          <p>
            ₹{sub.amount}
          </p>

          <p>
            {sub.status}
          </p>

        </div>

      ))}

    </div>

  );

}