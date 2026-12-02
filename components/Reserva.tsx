"use client";

import Cal from "@calcom/embed-react";
import { CAL } from "@/lib/site";

export default function Reserva() {
  return (
    <Cal
      calLink={CAL}
      style={{ width: "100%", minHeight: 420 }}
      config={{ layout: "month_view", theme: "light" }}
    />
  );
}
