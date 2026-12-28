export type Review = {
  _id: string;
  review: string;
  rating: number;
  /** Id of the reviewed product. */
  product: string;
  user: { _id: string; name: string };
  createdAt: string;
  updatedAt: string;
};
