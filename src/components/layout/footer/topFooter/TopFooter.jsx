import React from "react";
import Container from "@/components/layer/Container";
import FooterReusable from "./FooterReusable";

import SupportIcon from "@/assets/icons/support_icon.png";
import AccountIcon from "@/assets/icons/account_icon.png";
import SavingIcon from "@/assets/icons/saving_icon.png";

const TopFooter = () => {
  return (
    <div className="bg-fieldCuz dark:bg-white">
      <Container className="md:w-160 lg:w-full lgx:w-284 mx-auto pt-15 pb-12 lg:flex items-center justify-between">
          <FooterReusable src={SupportIcon} alt={"Support icon"} title={"Product Support"}
            text={"Up to 3 years on-site warranty available for your peace of mind."}
          />
          <FooterReusable src={AccountIcon} alt={"Account icon"} title={"Personal Account"}
            text={"With big discounts, free delivery and a dedicated support specialist."}
          />
          <FooterReusable src={SavingIcon} alt={"Saving icon"} title={"Amazing Savings"}
            text={"Up to 70% off new Products, you can be sure of the best price."}
          />
      </Container>
    </div>
  );
};

export default TopFooter;
