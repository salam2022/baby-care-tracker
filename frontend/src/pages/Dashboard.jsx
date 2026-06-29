import { Typography, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import api from "../services/api";
import BabyProfile from "../components/BabyProfile";

export default function Dashboard() {
  const [nextAppointment, setNextAppointment] = useState(null);

  useEffect(() => {
    loadNextAppointment();
  }, []);

  const loadNextAppointment = async () => {
    try {
      const response = await api.get("/appointments");

      const sorted = response.data.sort(
        (a, b) =>
          new Date(a.appointment_date) - new Date(b.appointment_date)
      );

      if (sorted.length > 0) {
        setNextAppointment(sorted[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Typography variant="h3" fontWeight="bold">
        👶 Welcome to BabyNest
      </Typography>

      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Smart Baby Care & Health Tracker
      </Typography>
      <BabyProfile />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            icon="🍼"
            title="Feedings Today"
            value="6"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            icon="😴"
            title="Sleep Today"
            value="14 Hours"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            icon="📅"
            title="Next Appointment"
            value={
              nextAppointment
                ? `${nextAppointment.doctor} (${new Date(
                    nextAppointment.appointment_date
                  ).toLocaleDateString()})`
                : "No appointments"
            }
          />
        </Grid>

        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            icon="💉"
            title="Next Vaccine"
            value="Rotavirus"
          />
        </Grid>
      </Grid>
    </>
  );
}