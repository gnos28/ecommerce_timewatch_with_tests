import product1 from "../images/product1.jpg";
import product2 from "../images/product2.jpg";
import product3 from "../images/product3.jpg";
import product4 from "../images/product7.jpg";
import product5 from "../images/product8.jpg";

//import { apiKey } from "../config";
//const url = `https://watchmode.p.rapidapi.com/sources/?apiKey=${apiKey}&limit=${limit}`;
// return fetch(url);

const offersPro = [
  {
    id: 1,
    src: product1,
    name: "Classic Heritage",
    price: 300,
    oldPrice: 420,
    rating: 4,
    qty: 1,
    maxQuantity: 10,
    description:
      "More room to move. With 80GB or 160GB of storage and up to 40 hours of battery life, the new lorem ippsum dolor dummy lets you enjoy up to 40,000 songs or up to 200 hours of video or any combination wherever you go. Cover Flow. Browse through your music collection by flipping..",
    isAddedToWishlist: false, category: "watch", gender: "men", deliveryDays: 3,
  },
  {
    id: 2,
    src: product2,
    name: "Oceanic Pro",
    price: 400,
    oldPrice: 470,
    rating: 3,
    qty: 1,
    maxQuantity: 2,
    description:
      "More room to move. With 80GB or 160GB of storage and up to 40 hours of battery life, the new lorem ippsum dolor dummy lets you enjoy up to 40,000 songs or up to 200 hours of video or any combination wherever you go. Cover Flow. Browse through your music collection by flipping..",
    isAddedToWishlist: false, category: "watch", gender: "men", deliveryDays: 3,
  },
  {
    id: 3,
    src: product3,
    name: "Silver Mist",
    price: 370,
    oldPrice: 410,
    rating: 3.5,
    qty: 1,
    maxQuantity: 10,
    description:
      "More room to move. With 80GB or 160GB of storage and up to 40 hours of battery life, the new lorem ippsum dolor dummy lets you enjoy up to 40,000 songs or up to 200 hours of video or any combination wherever you go. Cover Flow. Browse through your music collection by flipping..",
    isAddedToWishlist: false, category: "watch", gender: "men", deliveryDays: 3,
  },
  {
    id: 4,
    src: product4,
    name: "Night Stealth",
    price: 500,
    oldPrice: 540,
    rating: 4.5,
    qty: 1,
    maxQuantity: 10,
    description:
      "More room to move. With 80GB or 160GB of storage and up to 40 hours of battery life, the new lorem ippsum dolor dummy lets you enjoy up to 40,000 songs or up to 200 hours of video or any combination wherever you go. Cover Flow. Browse through your music collection by flipping..",
    isAddedToWishlist: false, category: "watch", gender: "men", deliveryDays: 3,
  },
  {
    id: 5,
    src: product5,
    name: "Rose Gold Dream",
    price: 250,
    oldPrice: 300,
    rating: 5,
    qty: 1,
    maxQuantity: 10,
    description:
      "More room to move. With 80GB or 160GB of storage and up to 40 hours of battery life, the new lorem ippsum dolor dummy lets you enjoy up to 40,000 songs or up to 200 hours of video or any combination wherever you go. Cover Flow. Browse through your music collection by flipping..",
    isAddedToWishlist: false, category: "watch", gender: "men", deliveryDays: 3,
  },
];

export default offersPro;
