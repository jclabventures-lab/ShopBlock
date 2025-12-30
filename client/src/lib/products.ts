import logo from '@assets/EF9FBF6C-3FCF-4169-8A21-C776EFE89A6C_1767090519844.jpeg';
import img1 from '@assets/IMG_0878_1767090519844.jpeg';
import img2 from '@assets/IMG_0870_1767090519844.jpeg';
import img3 from '@assets/IMG_0868_1767090519844.png';
import img4 from '@assets/1765688613761_1767090519844.jpeg';
import img5 from '@assets/1765688428216_1767090519844.jpeg';
import img6 from '@assets/4a742b02-c0b1-4b47-a75b-b0f8810fb3fb_1767090519844.jpeg';
import img7 from '@assets/4d1c57e3-4514-485e-87e9-b0b91860700a_1767090519844.jpeg';
import img8 from '@assets/IMG_0589_1767090519844.jpeg';
import img9 from '@assets/016eddb8-3ca2-48da-a2d7-41f4fd38042d_1767090519844.jpeg';
import img10 from '@assets/IMG_0326_1767090519844.jpeg';
import img11 from '@assets/0762555c-5278-4d2e-ab10-abccdb1865aa_1767090519844.jpeg';
import img12 from '@assets/1e1ac084-cacc-4fb5-87fc-a2a059814676_1767090519844.jpeg';
import img13 from '@assets/70eb7c31-6527-4d35-84c7-c2bbf189913a_1767090519844.jpeg';
import img14 from '@assets/1765688888449_1767090519844.jpeg';
import img15 from '@assets/IMG_0879_1767090519844.jpeg';

import { Product } from './store';

export { logo };

export const products: Product[] = [
  {
    id: 1,
    name: "Handcrafted Bird Motif Tote",
    brand: "The Jaipur Block",
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    category: "Accessories",
    image: img1
  },
  {
    id: 2,
    name: "Heritage Block Print Saree - Monochrome",
    brand: "The Jaipur Block",
    price: 3599,
    originalPrice: 4500,
    discount: 20,
    category: "Women",
    image: img2
  },
  {
    id: 3,
    name: "Floral Vine Print Cotton Saree",
    brand: "The Jaipur Block",
    price: 4200,
    originalPrice: 5500,
    discount: 23,
    category: "Women",
    image: img3
  },
  {
    id: 4,
    name: "Classic Indigo Leaf Saree",
    brand: "The Jaipur Block",
    price: 3800,
    category: "Women",
    image: img4
  },
  {
    id: 5,
    name: "Sunset Yellow Tie-Dye Saree",
    brand: "The Jaipur Block",
    price: 2900,
    originalPrice: 3500,
    discount: 17,
    category: "Women",
    image: img5
  },
  {
    id: 6,
    name: "Paisley Bloom Handbag",
    brand: "The Jaipur Block",
    price: 2200,
    category: "Accessories",
    image: img9
  },
  {
    id: 7,
    name: "Traditional Block Print Bedding Set",
    brand: "The Jaipur Block",
    price: 5499,
    originalPrice: 7500,
    discount: 26,
    category: "Home",
    image: img10
  },
  {
    id: 8,
    name: "Rabbit Motif Crimson Tote",
    brand: "The Jaipur Block",
    price: 1999,
    category: "Accessories",
    image: img15
  },
  {
    id: 9,
    name: "Abstract Geometric Tote",
    brand: "The Jaipur Block",
    price: 1750,
    category: "Accessories",
    image: img11
  },
  {
    id: 10,
    name: "Blue Paisley Barrel Bag",
    brand: "The Jaipur Block",
    price: 2450,
    category: "Accessories",
    image: img9
  }
];
