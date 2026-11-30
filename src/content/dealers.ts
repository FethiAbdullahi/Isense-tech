export type DealerAudience = "end-user" | "pro";

export type Dealer = {
  id: string;
  name: string;
  city: string;
  region: string;
  roles: DealerAudience[];
  services: string[];
  phone: string;
  email: string;
  address: string;
  /** Official authorized partner badge */
  authorized?: boolean;
};

/** Official Ethiopia partners / sales points for Where to Buy. */
export const dealers: Dealer[] = [
  {
    id: "isense-hq",
    name: "iSense Technologies — Head Office",
    city: "Addis Ababa",
    region: "Addis Ababa",
    roles: ["end-user", "pro"],
    services: ["Sales", "Design", "Installation", "Support"],
    phone: "+251 11 111 4031",
    email: "info@isense-tech.com",
    address:
      "MK Business Center, Churchill Avenue, 7th Floor, Suites 707–71, Addis Ababa",
    authorized: true,
  },
  {
    id: "isense-pro-desk",
    name: "iSense PRO Desk",
    city: "Addis Ababa",
    region: "Addis Ababa",
    roles: ["pro"],
    services: ["Wholesale", "Project support", "Training", "Warranty"],
    phone: "+251 11 111 4031",
    email: "info@isense-tech.com",
    address: "MK Business Center, Churchill Avenue, Addis Ababa",
    authorized: true,
  },
  {
    id: "ellis-channel",
    name: "Ellis Trading House — Channel Partners",
    city: "Addis Ababa",
    region: "Addis Ababa",
    roles: ["pro"],
    services: ["Distribution", "Reseller supply", "Integrator support"],
    phone: "+251 11 111 4031",
    email: "info@isense-tech.com",
    address: "Churchill Avenue, Addis Ababa",
    authorized: true,
  },
];

export function dealersForRole(role: DealerAudience) {
  return dealers.filter((d) => d.roles.includes(role));
}
