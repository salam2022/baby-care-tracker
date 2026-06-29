import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import EventIcon from "@mui/icons-material/Event";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import SettingsIcon from "@mui/icons-material/Settings";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <Box
      sx={{
        width: 250,
        height: "100vh",
        backgroundColor: "#EAF6FF",
        padding: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb={4}>
        👶 BabyNest
      </Typography>

      <List>
        <ListItemButton component={Link} to="/">
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} to="/appointments">
          <ListItemIcon>
            <EventIcon />
          </ListItemIcon>
          <ListItemText primary="Appointments" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <RestaurantIcon />
          </ListItemIcon>
          <ListItemText primary="Feeding" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <BedtimeIcon />
          </ListItemIcon>
          <ListItemText primary="Sleep" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <VaccinesIcon />
          </ListItemIcon>
          <ListItemText primary="Vaccinations" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <MonitorWeightIcon />
          </ListItemIcon>
          <ListItemText primary="Growth" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <SettingsIcon />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItemButton>
      </List>
    </Box>
  );
}

export default Sidebar;