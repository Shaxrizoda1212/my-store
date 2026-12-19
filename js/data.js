const PRODUCTS = [
  {
    id: "oq-futbolka",
    name: "Og'ir paxta futbolka",
    category: "futbolka",
    categoryLabel: "Futbolka",
    price: 165000,
    fabric: "100% organik paxta, 240 gr",
    color: "Sut rang",
    image: "images/tshirt.jpg",
    description:
      "Kundalik kiyish uchun mo'ljallangan zich to'qilgan paxta futbolka. Shaklini yaxshi saqlaydi va havo o'tkazuvchanligi yuqori.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "zigir-koylak",
    name: "Zig'ir tolali ko'ylak",
    category: "koylak",
    categoryLabel: "Ko'ylak",
    price: 320000,
    fabric: "100% tabiiy zig'ir",
    color: "Qum rang",
    image: "images/shirt.jpg",
    description:
      "Issiq kunlar uchun yengil va erkin bichimdagi zig'ir ko'ylak. Tabiiy tugmalar va klassik yoqa bilan tikilgan.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "jun-sviter",
    name: "Merinos junli sviter",
    category: "sviter",
    categoryLabel: "Sviter",
    price: 440000,
    fabric: "80% merinos jun, 20% paxta",
    color: "To'q kulrang",
    image: "images/sweater.jpg",
    description:
      "Yumshoq va issiq tutadigan yumaloq yoqali sviter. Kuz va qish mavsumi uchun qulay, g'ijimlanishga chidamli.",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "keng-shim",
    name: "Keng bichimli paxta shim",
    category: "shim",
    categoryLabel: "Shim",
    price: 380000,
    fabric: "100% paxta tvil",
    color: "Bej",
    image: "images/trousers.jpg",
    description:
      "Harakatlanishga qulay, erkin va tartibli ko'rinishdagi kundalik shim. Yon cho'ntaklari chuqur va mustahkam tikilgan.",
    sizes: ["S", "M", "L", "XL"]
  }
];

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}
