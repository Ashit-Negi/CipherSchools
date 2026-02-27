import React, { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  const fetchAssignments = async () => {
    try {
      const res = await API.get("/assignments");
      setAssignments(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchAssignments();
  }, []);

  return (
    <div className="assignments-container">
      <h1>SQL ASSIGNMENTS</h1>
      {assignments.map((task) => (
        <div className="assignment-card" key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Difficulty: {task.difficulty}</p>
          <button onClick={() => navigate(`/assignment/${task._id}`)}>
            Attempt
          </button>
        </div>
      ))}
    </div>
  );
}

export default Assignments;
