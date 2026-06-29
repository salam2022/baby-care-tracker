import {
  Avatar,
  Card,
  CardContent,
  Typography,
  Stack,
} from "@mui/material";

export default function BabyProfile() {
  return (
    <Card
      sx={{
        mb: 4,
        borderRadius: 4,
        boxShadow: 3,
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={3} alignItems="center">
          <Avatar
            sx={{
              width: 90,
              height: 90,
              fontSize: 45,
              bgcolor: "#90CAF9",
            }}
          >
            👶
          </Avatar>

          <div>
            <Typography variant="h5" fontWeight="bold">
              Adam
            </Typography>

            <Typography color="text.secondary">
              Birth Date: 20.07.2026
            </Typography>

            <Typography color="text.secondary">
              Age: Newborn
            </Typography>

            <Typography color="text.secondary">
              Weight: 3.5 kg
            </Typography>
          </div>
        </Stack>
      </CardContent>
    </Card>
  );
}