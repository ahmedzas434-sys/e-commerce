// Checked with a real account.
export type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

export type AddressesResponse = {
  status: string;
  data: Address[];
};
