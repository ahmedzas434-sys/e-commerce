// Facts about the store. Keep them here so that every page says the same.
export const STORE = {
  phone: "+1 (800) 123-4567",
  phoneLink: "tel:+18001234567",
  email: "support@freshcart.com",
  emailLink: "mailto:support@freshcart.com",
  phoneHours: "Mon-Fri from 8am to 6pm",
  address: "123 Commerce Street, New York, NY 10001",
  /** The same address, one line for each part. */
  addressLines: ["123 Commerce Street", "New York, NY 10001", "United States"],
  openingHours: [
    "Monday - Friday: 8am - 6pm",
    "Saturday: 9am - 4pm",
    "Sunday: Closed",
  ],
  /** EGP. The same number as in the text below. */
  freeShippingFrom: 500,
  freeShipping: "On orders over 500 EGP",
  returns: "14-day return policy",
} as const;
