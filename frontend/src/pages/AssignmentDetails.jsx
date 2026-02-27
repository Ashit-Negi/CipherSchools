import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import Editor from "@monaco-editor/react";

function AssignmentDetails() {
  const { id } = useParams();
  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("SELECT * FROM users");
  const [result, setResult] = useState([]);
  const [hint, setHint] = useState("");
  const [loadingHint, setLoadingHint] = useState(false);

  const fetchAssignment = async () => {
    try {
      const res = await API.get("/assignments");
      const foundAssignment = res.data.data.find((task) => task._id === id);
      setAssignment(foundAssignment);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAssignment();
  }, []);

  const executeQuery = async () => {
    try {
      const res = await API.post("/query/execute", { query: query });
      setResult(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getHint = async () => {
    try {
      setLoadingHint(true);

      const res = await API.post("/hint", {
        question: assignment.question,
      });
      setHint(res.data.hint);
      setLoadingHint(false);
    } catch (error) {
      console.log(error);
      setLoadingHint(false);
    }
  };

  if (!assignment) return <p>Loading...</p>;
  return (
    <div className="assignment-detail">
      <h2>{assignment.title}</h2>
      <p>{assignment.question} </p>

      <h3>SQL EDITOR</h3>
      <Editor
        height="200px"
        defaultLanguage="sql"
        value={query}
        onChange={(value) => setQuery(value)}
      />

      <button onClick={executeQuery}>Execute Query</button>
      <button onClick={getHint}>
        {loadingHint ? "Getting Hint" : "Get hint"}{" "}
      </button>

      <h3>Results:</h3>
      {result.length > 0 && (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              {Object.keys(result[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {result.map((row, index) => (
              <tr key={index}>
                {Object.values(row).map((value, i) => (
                  <td key={i}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {hint && (
        <div className="hint-box">
          <h3>Hint:</h3>
          <p>{hint} </p>
        </div>
      )}
    </div>
  );
}

export default AssignmentDetails;
