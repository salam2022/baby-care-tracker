import AppointmentCard from "../components/AppointmentCard";
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
} from "@mui/material";

import api from "../services/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [editingId, setEditingId] = useState(null); 
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);
  const updateAppointment = async () => {
  try {
    await api.put(`/appointments/${editingId}`, {
      doctor,
      appointment_date: date,
      note,
    });

    setEditingId(null);
    setDoctor("");
    setDate("");
    setNote("");

    loadAppointments();
  } catch (err) {
    console.error(err);
  }
};
const editAppointment = (appointment) => {
  setEditingId(appointment.id);
  setDoctor(appointment.doctor);
  setDate(appointment.appointment_date.split("T")[0]);
  setNote(appointment.note);
};
  const loadAppointments = async () => {
    try {
      const response = await api.get("/appointments");
      setAppointments(
  response.data.sort(
    (a, b) =>
      new Date(a.appointment_date) - new Date(b.appointment_date)
  )
);
    } catch (err) {
      console.error(err);
    }
  };
const deleteAppointment = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this appointment?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/appointments/${id}`);
    loadAppointments();
  } catch (err) {
    console.error(err);
  }
};

  const addAppointment = async () => {
    if (!doctor || !date) return;

    try {
      await api.post("/appointments", {
        doctor,
        appointment_date: date,
        note,
      });

      setDoctor("");
      setDate("");
      setNote("");

      loadAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>

      <Typography variant="h4" fontWeight="bold" mb={3}>
        📅 Appointments
      </Typography>

      <Card sx={{ mb: 4, borderRadius: 3 }}>
        <CardContent>

          <Grid container spacing={2}>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Doctor"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </Grid>

          </Grid>

         <Button
  variant="contained"
  onClick={editingId ? updateAppointment : addAppointment}
>
  {editingId ? "Update Appointment" : "Add Appointment"}
</Button>

        </CardContent>
      </Card>

      <Grid container spacing={3}>

        {appointments.map((appointment) => (

          <Grid item xs={12} md={6} lg={4} key={appointment.id}>
<AppointmentCard
  appointment={appointment}
  onDelete={deleteAppointment}
  onEdit={editAppointment}
/>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
}