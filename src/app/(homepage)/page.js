import React from "react";
import HomepageTemplate from "./homepage-template";
import { fetchEntries } from "@/contentful/client";

const Homepage = async () => {
  const entries = await fetchEntries();

  return <HomepageTemplate entries={entries} />;
};

export default Homepage;
