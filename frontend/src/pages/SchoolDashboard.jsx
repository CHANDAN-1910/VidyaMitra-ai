import { useState } from "react";
import {
  createSchool,
  getDashboard
} from "../services/schoolService";

export default function SchoolDashboard() {

  const [school, setSchool] =
    useState(null);

  const [data, setData] =
    useState(null);

  const create = async () => {

    const res =
      await createSchool({
        name: "ZP High School",
        district: "Guntur",
        principalName: "Ravi"
      });

    setSchool(res.data.school);

  };

  const loadDashboard = async () => {

    const res =
      await getDashboard(school._id);

    setData(res.data);

  };

  return (
    <div>

      <h1>🏫 School Dashboard</h1>

      <button onClick={create}>
        Create School
      </button>

      <button onClick={loadDashboard}>
        Load Dashboard
      </button>

      {data && (
        <div>

          <h3>Total Students: {data.totalStudents}</h3>
          <h3>Total Teachers: {data.totalTeachers}</h3>

        </div>
      )}

    </div>
  );
}