import React from "react";

import { IconSection } from "../../components";
import { featuresList, LAYOUT } from "../../utils";

const Feature: React.FC = () => {
  return (
    <div id="features" className={LAYOUT + "mt-20 lg:mt-40"}>
      <IconSection
        title="Power-Packed Features"
        description="Explore the cutting-edge features that make Career Link your ultimate destination for career advancement."
        cardsData={featuresList}
      />
    </div>
  );
};

export default Feature;
