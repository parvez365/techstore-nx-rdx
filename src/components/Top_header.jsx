import React from "react";
import Container from "./layer/Container";
import Flex from "./layer/Flex";
import Link from "next/link";
import {
  FaAngleDown,
  FaFacebookSquare,
  FaInstagramSquare,
} from "react-icons/fa";

const Top_header = () => {
  return (
    <div className="bg-[#020202]">
      <Container className="py-3">
        <Flex className="items-center justify-between">
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-xs text-[#A2A6B0]">
              Mon-Thu: <span className="text-white">9:00 AM - 5:30 PM</span>
              <Link href="/">
                <FaAngleDown className="text-sm text-white" />
              </Link>
            </p>
          </div>
          <Flex className="items-center justify-center gap-1.5">
            <p className="font-semibold text-xs text-[#ACACAC]">Visit our showroom in Equria Keranigonj, Dhaka-1311</p>
            <div className="relative">
              <Link href="/" className="font-semibold text-xs text-white">
              <span className="absolute w-17 h-0.5 rounded-sm bg-white bottom-0 "></span>
                Contact Us
              </Link>
            </div>
          </Flex>
          <Flex className="items-center gap-2">
            <h4 className="font-semibold text-xs text-white">
              Call Us: <Link href="/">+8809696365626</Link>
            </h4>
            <ul className="flex gap-1.5">
              <li>
                <Link href="/" className="text-xl text-white">
                  <FaFacebookSquare />
                </Link>
              </li>
              <li>
                <Link href="/" className="text-xl text-white">
                  <FaInstagramSquare />
                </Link>
              </li>
            </ul>
          </Flex>
        </Flex>
      </Container>
    </div>
  );
};

export default Top_header;
