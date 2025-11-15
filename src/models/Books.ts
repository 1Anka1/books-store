export interface Books {
  _id: string;
  title: string;
  author: string;
  description: string;
  price: string;
  publisher: string;
  book_image: string;
  book_review_link: string;
  category: string;
  qty: number;
}

export interface BestSellersProps {
  results: Books[];
}
