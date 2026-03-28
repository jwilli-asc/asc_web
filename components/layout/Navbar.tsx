import { NAV_ITEMS } from "@/lib/constants";
import NavbarClient from "./NavbarClient";

export default function Navbar() {
  return <NavbarClient items={NAV_ITEMS} />;
}
