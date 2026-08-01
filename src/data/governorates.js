import amman from "../assets/governorates/amman.jpg";
import irbid from "../assets/governorates/irbid.jpg";
import ajloun from "../assets/governorates/ajloun.jpg";
import jerash from "../assets/governorates/jerash.jpg";
import zarqa from "../assets/governorates/zarqa.jpg";
import balqa from "../assets/governorates/balqa.jpg";
import madaba from "../assets/governorates/madaba.jpg";
import mafraq from "../assets/governorates/mafraq.jpg";
import karak from "../assets/governorates/karak.jpg";
import tafilah from "../assets/governorates/tafilah.jpg";
import maan from "../assets/governorates/maan.jpg";
import aqaba from "../assets/governorates/aqaba.jpg";

const governorates = {
  JOAM: {
    id: "JOAM",
    image: amman,
    name: "Amman",
    arabicName: "عمان",
    population: "4.9 Million",
    area: "7,579 km²",
    capital: "Amman",
    famousLandmarks: [
      "Roman Theater",
      "Amman Citadel",
      "Rainbow Street",
      "King Abdullah I Mosque",
    ],
    touristPlaces: [
      "Downtown",
      "Abdali Boulevard",
      "Al Hussein Public Parks",
    ],
    famousFoods: ["Mansaf", "Kunafa"],
    universities: [
      "University of Jordan",
      "Applied Science Private University",
    ],
    description:
      "The capital and largest city of Jordan, serving as the country's political, economic, and cultural center.",
    coordinates: {
      lat: 31.9539,
      lng: 35.9106,
    },
  },

  JOIR: {
    id: "JOIR",
    image: irbid,
    name: "Irbid",
    arabicName: "إربد",
    population: "2 Million",
    area: "1,572 km²",
    capital: "Irbid",
    famousLandmarks: ["Umm Qais", "Yarmouk University"],
    touristPlaces: ["Umm Qais", "Irbid Downtown"],
    famousFoods: ["Mansaf"],
    universities: ["Yarmouk University", "Jordan University of Science and Technology"],
    description:
      "Known as the educational capital of Jordan and famous for agriculture.",
    coordinates: {
      lat: 32.5556,
      lng: 35.85,
    },
  },

  JOAJ: {
    id: "JOAJ",
    image: ajloun,
    name: "Ajloun",
    arabicName: "عجلون",
    population: "200,000",
    area: "420 km²",
    capital: "Ajloun",
    famousLandmarks: ["Ajloun Castle"],
    touristPlaces: ["Ajloun Forest Reserve"],
    famousFoods: ["Local Olive Oil"],
    universities: [],
    description:
      "A green mountainous governorate famous for forests and Ajloun Castle.",
    coordinates: {
      lat: 32.3326,
      lng: 35.7517,
    },
  },

  JOJA: {
    id: "JOJA",
    image: jerash,
    name: "Jerash",
    arabicName: "جرش",
    population: "270,000",
    area: "410 km²",
    capital: "Jerash",
    famousLandmarks: ["Jerash Archaeological City"],
    touristPlaces: ["Oval Plaza", "Temple of Artemis"],
    famousFoods: ["Traditional Jordanian Cuisine"],
    universities: [],
    description:
      "Home to one of the best-preserved Roman cities in the world.",
    coordinates: {
      lat: 32.2744,
      lng: 35.8961,
    },
  },

  JOAZ: {
    id: "JOAZ",
    image: zarqa,
    name: "Zarqa",
    arabicName: "الزرقاء",
    population: "1.6 Million",
    area: "4,761 km²",
    capital: "Zarqa",
    famousLandmarks: ["Azraq Wetland Reserve"],
    touristPlaces: ["Azraq Castle"],
    famousFoods: ["Mansaf"],
    universities: ["Hashemite University"],
    description:
      "Jordan's second-largest governorate by population.",
    coordinates: {
      lat: 32.0728,
      lng: 36.088,
    },
  },

  JOBA: {
    id: "JOBA",
    image: balqa,
    name: "Balqa",
    arabicName: "البلقاء",
    population: "550,000",
    area: "1,097 km²",
    capital: "As-Salt",
    famousLandmarks: ["As-Salt Historic City"],
    touristPlaces: ["Baptism Site"],
    famousFoods: ["Traditional Jordanian Cuisine"],
    universities: ["Al-Balqa Applied University"],
    description:
      "Known for the historic city of As-Salt, a UNESCO World Heritage Site.",
    coordinates: {
      lat: 32.0392,
      lng: 35.7272,
    },
  },

  JOMD: {
    id: "JOMA",
    image: madaba,
    name: "Madaba",
    arabicName: "مادبا",
    population: "220,000",
    area: "940 km²",
    capital: "Madaba",
    famousLandmarks: ["Madaba Mosaic Map"],
    touristPlaces: ["Mount Nebo"],
    famousFoods: ["Traditional Jordanian Cuisine"],
    universities: [],
    description:
      "Known worldwide for its Byzantine mosaics.",
    coordinates: {
      lat: 31.7196,
      lng: 35.7939,
    },
  },

  JOMA: {
    id: "JOMD",
    image: mafraq,
    name: "Mafraq",
    arabicName: "المفرق",
    population: "650,000",
    area: "26,551 km²",
    capital: "Mafraq",
    famousLandmarks: ["Qasr Amra"],
    touristPlaces: ["Eastern Desert Castles"],
    famousFoods: ["Traditional Jordanian Cuisine"],
    universities: ["Al al-Bayt University"],
    description:
      "One of Jordan's largest governorates by area.",
    coordinates: {
      lat: 32.3429,
      lng: 36.208,
    },
  },

  JOKA: {
    id: "JOKA",
    image: karak,
    name: "Karak",
    arabicName: "الكرك",
    population: "350,000",
    area: "3,495 km²",
    capital: "Karak",
    famousLandmarks: ["Karak Castle"],
    touristPlaces: ["Karak Old City"],
    famousFoods: ["Mansaf"],
    universities: ["Mutah University"],
    description:
      "Known for its massive Crusader castle and rich history.",
    coordinates: {
      lat: 31.1815,
      lng: 35.7047,
    },
  },

  JOAT: {
    id: "JOAT",
    image: tafilah,
    name: "Tafilah",
    arabicName: "الطفيلة",
    population: "110,000",
    area: "2,209 km²",
    capital: "Tafilah",
    famousLandmarks: ["Dana Biosphere Reserve"],
    touristPlaces: ["Wadi Hasa"],
    famousFoods: ["Traditional Jordanian Cuisine"],
    universities: ["Tafila Technical University"],
    description:
      "Known for mountains, nature reserves, and eco-tourism.",
    coordinates: {
      lat: 30.8338,
      lng: 35.6044,
    },
  },

  JOMN: {
    id: "JOMN",
    image: maan,
    name: "Ma'an",
    arabicName: "معان",
    population: "180,000",
    area: "33,163 km²",
    capital: "Ma'an",
    famousLandmarks: ["Petra", "Wadi Rum"],
    touristPlaces: ["Little Petra", "Rum Village"],
    famousFoods: ["Bedouin Zarb"],
    universities: ["Hussein Bin Talal University"],
    description:
      "Jordan's largest governorate and home to Petra and Wadi Rum.",
    coordinates: {
      lat: 30.1949,
      lng: 35.7342,
    },
  },

  JOAQ: {
    id: "JOAQ",
    image: aqaba,
    name: "Aqaba",
    arabicName: "العقبة",
    population: "210,000",
    area: "6,905 km²",
    capital: "Aqaba",
    famousLandmarks: ["Aqaba Castle"],
    touristPlaces: ["Red Sea", "South Beach"],
    famousFoods: ["Seafood"],
    universities: ["University of Jordan – Aqaba Branch"],
    description:
      "Jordan's only coastal city on the Red Sea and a major tourist destination.",
    coordinates: {
      lat: 29.5321,
      lng: 35.0063,
    },
  },
};

export default governorates;