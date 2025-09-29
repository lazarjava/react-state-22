import React, { useState } from "react";
import { Container, Row, Col, Button, Form, Table, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Line, Bar } from "react-chartjs-2";
import 'chart.js/auto'; // important to import chart.js auto registration

function Dashboard() {
  const navigate = useNavigate();

                                                                       // User stats - call by data 
  const [userStats, setUserStats] = useState({
    totalWorkouts:   "50",
    caloriesBurned: 12500,
    weightChange: -4,                          // kg lost  today workout by  candidate 
  });

  
  const [weightLogs, setWeightLogs] = useState([
    { id: 1, date: "2023-09-01", weight: 75 },
    { id: 2, date: "2023-09-10", weight: 74 },
    { id: 3, date: "2023-09-20", weight: 73.5 },
  ]);
  const [weightInput, setWeightInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [goals, setGoals] = useState([
    { id: 1, goal: "Lose 5 kg", progress: 80 },                             // percent
    { id: 2, goal: "Run 10k in under 50 min", progress: 40 },
  ]);
  const [goalInput, setGoalInput] = useState("");
  const [goalProgressInput, setGoalProgressInput] = useState("");

 
  const [showEditModal, setShowEditModal] = useState(false);
  const [editWeightData, setEditWeightData] = useState({ id: null, date: "", weight: "" });

  const handleWeightSubmit = () => {
    if (!weightInput || !dateInput) return alert("Please enter both date and weight");
    if (editingId) {
     
      setWeightLogs(
        weightLogs.map((w) =>
          w.id === editingId ? { id: w.id, date: dateInput, weight: parseFloat(weightInput) } : w
        )
      );
      setEditingId(null);
    } else {
     
      setWeightLogs([...weightLogs, { id: Date.now(), date: dateInput, weight: parseFloat(weightInput) }]);
    }
    setWeightInput("");
    setDateInput("");
  };

  const handleDeleteWeight = (id) => {
    setWeightLogs(weightLogs.filter(w => w.id !== id));
  };

  const handleEditWeight = (weightLog) => {
    setEditingId(weightLog.id);
    setDateInput(weightLog.date);
    setWeightInput(weightLog.weight);
  };

                                                                               // Here  Adding  goal
  const handleAddGoal = () => {
    if (!goalInput || !goalProgressInput) return alert("Enter goal and progress");
    setGoals([...goals, { id: Date.now(), goal: goalInput, progress: parseInt(goalProgressInput) }]);
    setGoalInput("");
    setGoalProgressInput("");
  };

  
  const handleDeleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  
  const weightChartData = {
    labels: weightLogs.map(w => w.date),
    datasets: [
      {
        label: "Weight (kg)",
        data: weightLogs.map(w => w.weight),
        fill: false,
        backgroundColor: "blue",
        borderColor: "blue",
        tension: 0.3,  
      },
    ],
  };

  
  const goalsChartData = {
    labels: goals.map(g => g.goal),
    datasets: [
      {
        label: "% Progress",
        data: goals.map(g => g.progress),
        backgroundColor: "green",
      },
    ],
  };

  return (
    <div className="dashboard p-3" style={{ background: "#423f3fff", color: "white", minHeight: "100vh" }}>
      <Container fluid>
        <div className="d-flex justify-content-end mb-1">
          <Button variant="danger" onClick={() => navigate("/home")}>← Back to Home</Button>
        </div>

        <h1 className="mb-4 px-1  text-center text-white  fw-bold">Dashboard Overview</h1>

       
        <Row className="mb-4 justify-content-center">
          <Col md={2} className="text-center p-3 bg-danger text-white fw-bold rounded mx-2">
            <h3>{userStats.totalWorkouts}</h3>
            <p>🏋️‍♂️ Total Workouts</p>
          </Col>
          <Col md={2} className="text-center p-3 bg-danger text-white fw-bold  rounded mx-2">
            <h3>{userStats.caloriesBurned}</h3>
            <p>💥Calories Burned</p>
          </Col>
          <Col md={2} className="text-center p-3 bg-danger text-white fw-bold  rounded mx-2">
            <h3>{userStats.weightChange} kg</h3>
            <p> 🤸‍♂️Weight Change</p>
          </Col>
        </Row>

      
        <Row className="mb-4">
          <Col md={6}>
            <h4>Weight Logging</h4>
            <Form className="d-flex gap-2 mb-3" onSubmit={e => { e.preventDefault(); handleWeightSubmit(); }}>
              <Form.Control
                type="date"
                value={dateInput}
                onChange={e => setDateInput(e.target.value)}
                required
              />
              <Form.Control
                type="number"
                step="0.1"
                placeholder="Weight (kg)"
                value={weightInput}
                onChange={e => setWeightInput(e.target.value)}
                required
              />
              <Button type="submit">{editingId ? "Update" : "Add"}</Button>
            </Form>

            <Table striped bordered hover variant="dark" size="sm">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Weight (kg)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {weightLogs.map(w => (
                  <tr key={w.id}>
                    <td>{w.date}</td>
                    <td>{w.weight}</td>
                    <td>
                      <Button variant="warning" size="sm" onClick={() => handleEditWeight(w)}>Edit</Button>{' '}
                      <Button variant="danger" size="sm" onClick={() => handleDeleteWeight(w.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <div style={{backgroundColor: 'white', color:'black', borderRadius: 'px', height: 200 }}>
              <Line data={weightChartData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </Col>

        
          <Col md={6}>
            <h4>Goals & Progress</h4>
            <Form className="mb-3" onSubmit={e => { e.preventDefault(); handleAddGoal(); }}>
              <Form.Group className="mb-2">
                <Form.Control
                  type="text"
                  placeholder="New Goal"
                  value={goalInput}
                  onChange={e => setGoalInput(e.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Control
                  type="number"
                  placeholder="Progress %"
                  value={goalProgressInput}
                  onChange={e => setGoalProgressInput(e.target.value)}
                  min={0} max={100}
                  required
                />
              </Form.Group>
              <Button type="submit">Add Goal</Button>
            </Form>

            <Table striped bordered hover variant="dark" size="sm">
              <thead>
                <tr>
                  <th>Goal</th>
                  <th>Progress %</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {goals.map(g => (
                  <tr key={g.id}>
                    <td>{g.goal}</td>
                    <td>{g.progress}%</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteGoal(g.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <div style={{ backgroundColor: 'white',borderRadius: 'px',height: 200 }}>
              <Bar data={goalsChartData} options={{ indexAxis: 'y', responsive: true, maintainAspectRatio: false }} />
            </div>
          </Col>
        </Row>

      </Container>
    </div>
  );
}

export default Dashboard;
