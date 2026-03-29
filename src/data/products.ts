import sonho from "@/assets/sonhodevalsa.jpg";
import kopenhagen from "@/assets/kompenhagenlingua.jpg";
import patrulha from "@/assets/patrulhacanina.webp";
import frozen from "@/assets/ovofrozenelsa.webp";
import garoto from "@/assets/garotocrocante.webp";
import lindt from "@/assets/lindtnocciolatte.webp";
import hotwheels from "@/assets/hotwheels.webp";
import pistache from "@/assets/pistachecacaushow.webp";
import brownie from "@/assets/dreamsbrownie.webp";
import ursinhos from "@/assets/ursinhoscarinhosos.webp";

export type Product = {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  oldPrice: number;
  price: number;
  discount: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  unitsLeft: number;
  badge?: string;
  affiliateLink?: string;

};

export const categories = [
  "Todos",
  "Ao Leite",
  "Meio Amargo",
  "Branco",
  "Infantil",
  "Premium",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Ovo de Páscoa Lacta Sonho de Valsa 350g",
    description: "Delicioso ovo de chocolate ao leite recheado com o clássico bombom Sonho de Valsa. Irresistível!",
    benefits: ["Chocolate ao leite cremoso", "Recheio Sonho de Valsa", "Embalagem presenteável", "350g de puro sabor"],
    oldPrice: 89.90,
    price: 39.90,
    discount: 56,
    image: sonho,
    category: "Ao Leite",
    rating: 4.8,
    reviews: 3241,
    unitsLeft: 12,
    badge: "MAIS VENDIDO",
  },
  {
    id: "2",
    name: "Ovo Kopenhagen Língua de Gato 300g",
    description: "Ovo premium de chocolate ao leite com tabletes de Língua de Gato dentro. Sofisticação em cada mordida.",
    benefits: ["Chocolate premium", "Tabletes Língua de Gato", "Embalagem luxo", "Marca tradicional"],
    oldPrice: 149.90,
    price: 59.90,
    discount: 60,
    image: kopenhagen,
    category: "Premium",
    rating: 4.9,
    reviews: 1823,
    unitsLeft: 6,
    badge: "PROMOÇÃO RELÂMPAGO",
  },
  {
    id: "3",
    name: "Ovo Infantil Patrulha Canina 150g",
    description: "Ovo de chocolate ao leite com surpresa da Patrulha Canina. A criançada vai amar!",
    benefits: ["Brinquedo surpresa incluso", "Chocolate ao leite suave", "Personagens da Patrulha Canina", "Embalagem divertida"],
    oldPrice: 69.90,
    price: 29.90,
    discount: 57,
    image: patrulha,
    category: "Infantil",
    rating: 4.7,
    reviews: 2156,
    unitsLeft: 18,
    badge: "KIDS ⭐",
  },
  {
    id: "5",
    name: "Ovo Infantil Frozen Elsa 200g",
    description: "Ovo de chocolate branco decorado com a temática Frozen. Vem com brinde exclusivo da Elsa!",
    benefits: ["Chocolate branco", "Brinde exclusivo Frozen", "Decoração temática", "200g"],
    oldPrice: 79.90,
    price: 34.90,
    discount: 56,
    image: frozen,
    category: "Infantil",
    rating: 4.8,
    reviews: 1534,
    unitsLeft: 7,
    badge: "ÚLTIMAS UNIDADES",
  },
  {
    id: "6",
    name: "Ovo Garoto Crocante 250g",
    description: "Ovo de chocolate ao leite com pedaços crocantes de castanha. Clássico e acessível!",
    benefits: ["Pedaços de castanha", "Chocolate ao leite", "Preço acessível", "Marca querida"],
    oldPrice: 49.90,
    price: 19.90,
    discount: 60,
    image: garoto,
    category: "Ao Leite",
    rating: 4.4,
    reviews: 2345,
    unitsLeft: 35,
    badge: "ACHADINHO",
  },
  {
    id: "7",
    name: "Ovo Lindt Nocciolate de chocolate ao leite com avelã 360g",
    description: "Feito com o melhor chocolate ao leite Lindt, combinado com pedacinhos crocantes de avelãs torradas. Perfeito para presentear os amantes de chocolate com avelã nessa Páscoa.",
    benefits: ["Chocolate suíço", "Derrete na boca", "Qualidade Lindt", "Embalagem premium"],
    oldPrice: 220.53,
    price: 120.00,
    discount: 58,
    image: lindt,
    category: "Branco",
    rating: 4.9,
    reviews: 876,
    unitsLeft: 4,
    badge: "PREMIUM",
  },
  {
    id: "8",
    name: "Ovo Infantil Hot Wheels 150g",
    description: "Ovo de chocolate ao leite com carrinho Hot Wheels de brinde. Diversão garantida para os pequenos!",
    benefits: ["Carrinho Hot Wheels incluso", "Chocolate ao leite", "Embalagem temática", "Ideal para meninos"],
    oldPrice: 59.90,
    price: 24.90,
    discount: 58,
    image: hotwheels,
    category: "Infantil",
    rating: 4.5,
    reviews: 1102,
    unitsLeft: 22,
  },
  {
    id: "9",
    name: "Ovo de Páscoa Dreams Dubai Pistache 400g",
    description: "O Ovo de Páscoa Dreams Dubai Pistache entrega uma experiência única, cheia de sabor e cremosidade! Feito com a combinação irresistível do chocolate ao leite e branco, ele vem recheado com creme de pistache e finalizado com kataifi crocante, garantindo uma combinação deliciosa em cada pedaço.",
    benefits: ["Ovo de chocolate ao leite e branco.", "Recheado com creme de pistache.", "Finalização com kataifi crocante.", "Ideal para presentear quem você ama"],
    oldPrice: 169.99,
    price: 80.90,
    discount: 52.41,
    image: pistache,
    category: "PREMIUM",
    rating: 5,
    reviews: 1102,
    unitsLeft: 22,
  },
  {
    id: "10",
    name: "Ovo de Páscoa Dreams Brownie 400g",
    description: "O Ovo de Páscoa Dreams Brownie é a união perfeita entre o clássico chocolate ao leite e o sabor marcante do brownie. Sua casca recheada sabor brownie e o toque especial da noz-pecã, que adiciona crocância e equilíbrio ao conjunto.",
    benefits: ["Ovo de chocolate ao leite.", "Recheio sabor brownie com toque de noz-pecã.", " Texturas que combinam cremosidade e crocância."],
    oldPrice: 150.90,
    price: 70.00,
    discount: 53.61,
    image: brownie,
    category: "PREMIUM",
    rating: 4.5,
    reviews: 1100,
    unitsLeft: 22,
  },
  {
    id: "11",
    name: "Ovo de Páscoa ao Leite Pelúcia Animadinha com LED Ursinhos Carinhosos 170g",
    description: "O Ovo de Páscoa ao Leite Pelúcia Animadinha com LED Ursinhos Carinhosos é a escolha perfeita para quem quer uma Páscoa cheia de fofura, brilho e muito sabor! Feito com o irresistível chocolate ao leite e acompanhado de drageados crocantes ao leite, este ovo vem também com uma pelúcia especial da Ursinha Animadinha, dos Ursinhos Carinhosos, agora com luz de LED, deixando o presente ainda mais encantador. ",
    benefits: ["Acompanha pelúcia da Animadinha com luz de LED", "Ovo de chocolate ao leite acompanhado de drageados crocantes ao leite. ", " Embalagem encantadora, perfeita para presentear."],
    oldPrice: 150.90,
    price: 75.00,
    discount: 60,
    image: ursinhos,
    category: "Infantil",
    rating: 4.5,
    reviews: 1100,
    unitsLeft: 22,
  },
];
