import React from "react";
import { Killer } from "../types";

interface KillerDetailsProps {
  killer: Killer;
}

const KillerDetails: React.FC<KillerDetailsProps> = ({ killer }) => {
  return (
    <div>
      <span>Killer Details</span>
      <span>Player ID: {killer.playerId}</span>
      <span>Kill Count: {killer.killCount}</span>
    </div>
  );
};

export default KillerDetails;
