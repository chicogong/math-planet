import React from "react";
import { redirect } from "next/navigation";

export default function Home() {
  // Redirect to the first game for now
  redirect("/games/make-10");
}
