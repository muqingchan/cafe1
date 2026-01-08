
export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  category: string;
  description: string;
}

export interface Drink {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export interface Recommendation {
  bookTitle: string;
  author: string;
  coffeePairing: string;
  reason: string;
}
