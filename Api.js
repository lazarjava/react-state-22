const API_BASE = 'http://localhost:3000/activities'; // Adjust based on your backend

export const getWorkouts = async () => {
  try {
    const res = await fetch(`${API_BASE}/workouts`);
    return await res.json();
  } catch (err) {
    console.error('Error fetching workouts', err);
    return [];
  }
};

export const addWorkout = async (workout) => {
  try {
    const res = await fetch(`${API_BASE}/workouts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(workout)
    });
    return await res.json();
  } catch (err) {
    console.error('Error adding workout', err);
    return null;
  }
};
