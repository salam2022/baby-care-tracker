import { Card, CardContent, Typography } from "@mui/material";

export default function StatCard({ title, value, icon }) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: 3,
        minWidth: 220,
      }}
    >
      <CardContent>
        <Typography variant="h4">{icon}</Typography>

        <Typography
          variant="subtitle1"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {title}
        </Typography>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mt: 1 }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}