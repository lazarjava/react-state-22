import React, { useState } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const workoutTypes = [
  "Running",
  "Cycling",
  "Swimming",
  "Weightlifting",
  "Yoga",
  "Other",
];

export default function WorkoutLogger() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState({
    date: "",
    type: "",
    duration: "",
    calories: "",
    notes: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...workouts];
      updated[editIndex] = form;
      setWorkouts(updated);
      setEditIndex(null);
    } else {
      setWorkouts([...workouts, form]);
    }
    setForm({ date: "", type: "", duration: "", calories: "", notes: "" });
  }

  function handleEdit(index) {
    setForm(workouts[index]);
    setEditIndex(index);
  }

  function handleDelete(index) {
    setWorkouts(workouts.filter((_, i) => i !== index));
    if (editIndex === index) setEditIndex(null);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('https://t3.ftcdn.net/jpg/10/16/48/34/360_F_1016483496_JfMuWcD9cZXHSwqIUJqAnPXH73tvIPXu.jpg')",
        backgroundSize: "cover",      
        backgroundPosition: "center",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      
      <Button
        variant="danger"
        onClick={() => navigate("/home")}
        style={{
          display: "block",
          marginLeft: "auto",
          marginBottom: "20px",
        }}
      >
       ← Back to home
      </Button>

      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Workout Logging
      </h2>

     
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
       
        <form
          onSubmit={handleSubmit}
          style={{
            flex: "1 1 320px",
            maxWidth: "500px",
            background: "rgba(0,0,0,0.4)",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          <div>
            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              style={{ width: "100%", marginBottom: "10px" }}
            />
          </div>
          <div>
            <label>Workout Type:</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
              style={{ width: "100%", marginBottom: "10px" }}
            >
              <option value="">Select workout type</option>
              {workoutTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Duration (minutes):</label>
            <input
              type="number"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              required
              min="0"
              style={{ width: "100%", marginBottom: "10px" }}
            />
          </div>
          <div>
            <label>Calories Burned:</label>
            <input
              type="number"
              name="calories"
              value={form.calories}
              onChange={handleChange}
              min="0"
              style={{ width: "100%", marginBottom: "10px" }}
            />
          </div>
          <div>
            <label>Notes:</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              style={{ width: "100%", marginBottom: "10px" }}
            />
          </div>
          <Button type="submit" variant="primary" style={{ width: "100%" }}>
            {editIndex !== null ? "Update" : "Add"} Workout
          </Button>
        </form>

       
        <div
          style={{
            flex: "1 1 300px",
            maxWidth: "500px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?cs=srgb&dl=pexels-anush-1229356.jpg&fm=jpg"
            alt="Workout Banner"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "8px",
              objectFit: "cover",
              
              
            }}
          />
        </div>
      </div>

     
      <div style={{ marginTop: "30px" }}>
        <h3>Workout Entries</h3>
        {workouts.length === 0 ? (
          <p>No workouts logged yet.</p>
        ) : (
          <table
            border="1"
            cellPadding="8"
            style={{
              width: "100%",
              background: "rgba(0,0,0,0.4)",
              borderRadius: "8px",
            }}
          >
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Duration (min)</th>
                <th>Calories</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workouts.map((w, i) => (
                <tr key={i}>
                  <td>{w.date}</td>
                  <td>{w.type}</td>
                  <td>{w.duration}</td>
                  <td>{w.calories}</td>
                  <td>{w.notes}</td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => handleEdit(i)}
                    >
                      Edit
                    </Button>{" "}
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(i)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
