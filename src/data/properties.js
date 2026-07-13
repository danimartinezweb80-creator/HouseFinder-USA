import house1 from "../assets/House/house1.jpg";
import house2 from "../assets/House/house2.jpg";
import house3 from "../assets/House/house3.jpg";

const properties = [
  {
    id: 1,
    city: "Dallas",
    state: "Texas",
    zipCode: "75201",
    price: "$1,850",
    bedrooms: 3,
    bathrooms: 2,
    image: house1,
    description:
      "Beautiful family home in Dallas with a spacious living room, modern kitchen, garage, and a large backyard.",
  },
  {
    id: 2,
    city: "Miami",
    state: "Florida",
    zipCode: "33101",
    price: "$2,450",
    bedrooms: 4,
    bathrooms: 3,
    image: house2,
    description:
      "Luxury Miami home close to the beach with a swimming pool, modern interior, and private parking.",
  },
  {
    id: 3,
    city: "Los Angeles",
    state: "California",
    zipCode: "90001",
    price: "$3,200",
    bedrooms: 5,
    bathrooms: 4,
    image: house3,
    description:
      "Modern Los Angeles property featuring spacious bedrooms, elegant finishes, and a beautiful outdoor space.",
  },
];

export default properties;