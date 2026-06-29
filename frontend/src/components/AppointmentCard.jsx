import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";

export default function AppointmentCard({
  appointment,
  onDelete,
  onEdit,
}) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6">
          👩‍⚕️ {appointment.doctor}
        </Typography>

        <Typography color="text.secondary">
          📅 {new Date(appointment.appointment_date).toLocaleDateString()}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          📝 {appointment.note}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => onEdit(appointment)}
          >
            Edit
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => onDelete(appointment.id)}
          >
            Delete
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}