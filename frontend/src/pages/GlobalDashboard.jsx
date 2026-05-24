import {
  useEffect,
  useState
} from "react";

import {

  getCountries,

  getCurriculums,

  getAnalytics

} from "../services/globalService";

export default function GlobalDashboard() {

  const [countries,
    setCountries] =
      useState([]);

  const [curriculums,
    setCurriculums] =
      useState([]);

  const [analytics,
    setAnalytics] =
      useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData =
    async () => {

      const countryRes =
        await getCountries();

      const curriculumRes =
        await getCurriculums();

      const analyticsRes =
        await getAnalytics();

      setCountries(
        countryRes.data.data
      );

      setCurriculums(
        curriculumRes.data.data
      );

      setAnalytics(
        analyticsRes.data.data
      );

    };

  return (

    <div>

      <h1>
        🌍 Global Dashboard
      </h1>

      <h2>
        Countries
      </h2>

      {countries.map((country) => (

        <div key={country.id}>

          <h3>
            {country.country_name}
          </h3>

          <p>
            {country.currency}
          </p>

          <p>
            {country.language}
          </p>

        </div>

      ))}

      <h2>
        Curriculums
      </h2>

      {curriculums.map((item) => (

        <div key={item.id}>

          <h3>
            {item.curriculum_name}
          </h3>

          <p>
            {item.subject_name}
          </p>

        </div>

      ))}

      <h2>
        Global Analytics
      </h2>

      {analytics.map((item) => (

        <div key={item.id}>

          <p>
            Users:
            {item.total_global_users}
          </p>

          <p>
            Countries:
            {item.active_countries}
          </p>

          <p>
            Revenue:
            {item.total_revenue}
          </p>

        </div>

      ))}

    </div>

  );

}