import { List, ListItem, Typography, Box } from "@mui/material";
import { Killer } from "@/types";
import { DataStatus } from "@/pages/TopKillers";
import KillerDetails from "./killerDetails";

interface TopKillersProps {
  status: DataStatus;
  topKillers?: Killer[];
}

// Loading state component
const LoadingState = () => (
  <Box sx={{ mt: 4 }}>
    <Typography variant="body1" color="text.secondary">
      Loading...
    </Typography>
  </Box>
);

// Empty state component
const EmptyState = () => (
  <Box sx={{ mt: 4 }}>
    <Typography variant="body1" color="text.secondary">
      No killers found. Enter a number and click "Get Top Killers" to see
      results.
    </Typography>
  </Box>
);

// Error state component
const ErrorState = () => (
  <Box sx={{ mt: 4 }}>
    <Typography variant="body1" color="error">
      Error fetching top killers.
    </Typography>
  </Box>
);

// Success state component
interface SuccessStateProps {
  topKillers?: Killer[];
}

const SuccessState: React.FC<SuccessStateProps> = ({ topKillers }) => (
  <Box sx={{ mt: 4 }}>
    <Typography variant="h5" component="h2" gutterBottom>
      Results
    </Typography>
    <List>
      {topKillers?.map((killer) => (
        <ListItem key={killer.playerId}>
          <KillerDetails killer={killer} />
        </ListItem>
      ))}
    </List>
  </Box>
);

// Main component with switch statement
const TopKillers: React.FC<TopKillersProps> = ({ status, topKillers }) => {
  switch (status) {
    case "loading":
      return <LoadingState />;
    case "empty":
      return <EmptyState />;
    case "error":
      return <ErrorState />;
    case "success":
      return <SuccessState topKillers={topKillers} />;
    default:
      return null;
  }
};

export default TopKillers;
