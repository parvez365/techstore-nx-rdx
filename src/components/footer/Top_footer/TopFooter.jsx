import React from "react";
import Flex from "../../layer/Flex";
import ReusableTopFooter from "./ReusableTopFooter";

import Support_icon from "@/assets/icons/support_icon.png";
import Account_icon from "@/assets/icons/account_icon.png";
import Saving_icon from "@/assets/icons/saving_icon.png";

const TopFooter = () => {
  return (
    <>
      <div className="w-264 mx-auto pt-15 pb-12 bg-white">
        <Flex className="items-center justify-between">
          <ReusableTopFooter src={Support_icon} alt={"Support icon"} title={"Product Support"} text={"Up to 3 years on-site warranty available for your peace of mind."}/>
          <ReusableTopFooter src={Account_icon} alt={"Account icon"} title={"Personal Account"} text={"With big discounts, free delivery and a dedicated support specialist."}/>
          <ReusableTopFooter src={Saving_icon} alt={"Saving icon"} title={"Amazing Savings"} text={"Up to 70% off new Products, you can be sure of the best price."}/>
        </Flex>
      </div>
    </>
  );
};

export default TopFooter;