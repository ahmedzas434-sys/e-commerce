export type Category = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

export type Subcategory = {
  _id: string;
  name: string;
  slug: string;
  /** Id of the parent category. */
  category: string;
};
