import React from "react";
import {
  Typography,
  Paper,
  Box,
  Button,
  Input,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import { topKillersService } from "../services/topKillers";
import TopKillers from "../components/topKillers";
import { Killer } from "@/types";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export type DataStatus = "idle" | "loading" | "success" | "empty" | "error";

const TopKillersPage: React.FC = () => {
  const [inputValue, setInputValue] = useState(0);
  const [topKillers, setTopKillers] = useState<Killer[]>([]);
  const [status, setStatus] = useState<DataStatus>("idle");
  const [totalCount, setTotalCount] = useState(0); // Total number of killers from backend
  const KILLERS_LIST_LIMIT = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(totalCount / KILLERS_LIST_LIMIT) || 1;

  const getTopKillers = async (page: number = 1) => {
    if (inputValue <= 0) {
      return;
    }
    setStatus("loading");
    try {
      // Calculate offset for pagination
      const offset = (page - 1) * KILLERS_LIST_LIMIT;
      const limit = Math.min(KILLERS_LIST_LIMIT, inputValue - offset);

      const response = await topKillersService.getTopKillers(limit);

      if (response.success && response.data) {
        // response.data is now { total, data }
        setTotalCount(response.data.total ?? 0);
        const list = response.data.data ?? [];
        setTopKillers(list);
        setStatus(list.length > 0 ? "success" : "empty");
      } else {
        setStatus("empty");
      }
    } catch (error) {
      console.error("Error fetching top killers:", error);
      setStatus("error");
    }
  };

  const handleInitialFetch = () => {
    setCurrentPage(1);
    getTopKillers(1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      getTopKillers(nextPage);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      //TODO: Check if we need to get again from backend, we can may store the data in the state and check if the data is the same as the previous data
      getTopKillers(prevPage);
    }
  };

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Top Killers
        </Typography>

        <Typography variant="h5" color="text.secondary" paragraph>
          Top Killers
        </Typography>

        <Typography variant="body1" paragraph>
          <Input
            type="number"
            placeholder="Enter the number of killers"
            onChange={(e) => setInputValue(Number(e.target.value))}
            disabled={status === "loading"}
          />
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={handleInitialFetch}
          disabled={status === "loading" || inputValue <= 0}
        >
          {status === "loading" ? "Loading..." : "Get Top Killers"}
        </Button>

        {/* Pagination Controls */}
        {status === "success" && inputValue > KILLERS_LIST_LIMIT && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mt: 2,
              gap: 2,
            }}
          >
            <IconButton
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              color="primary"
            >
              <ArrowBackIcon />
            </IconButton>

            <Typography variant="body1">
              Page {currentPage} of {totalPages}
            </Typography>

            <IconButton
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              color="primary"
            >
              <ArrowForwardIcon />
            </IconButton>
          </Box>
        )}

        <TopKillers topKillers={topKillers} status={status} />
      </Paper>
    </Box>
  );
};

export default TopKillersPage;
