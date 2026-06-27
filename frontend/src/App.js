import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [appointments, setAppointments] = useState([]);
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    axios
      .get("http://localhost:3000/appointments")
      .then((response) => {
        setAppointments(response.data);
      });
  };

  const addAppointment = () => {
    axios
      .post("http://localhost:3000/appointments", {
        doctor: doctor,
        appointment_date: date,
        note: note,
      })
      .then(() => {
        setDoctor("");
        setDate("");
        setNote("");
        loadAppointments();
      });
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>👶 Baby Care Tracker</h1>

      <h2>Add Appointment</h2>

      <input
        placeholder="Doctor"
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <br /><br />

      <button onClick={addAppointment}>
        Add Appointment
      </button>

      <hr />

      <h2>Upcoming Appointments</h2>

      {appointments.map((appointment) => (
        <div key={appointment.id}>
          <p>
            📅 {appointment.appointment_date} — {appointment.doctor}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;