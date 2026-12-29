import { ReactComponent as Pc } from "../../../assets/svg/pc.svg";
import { ReactComponent as Phone } from "../../../assets/svg/phone.svg";

export const servicesList = [
  {
    img: Phone,
    header: "Консультация",
    minutes: 60,
    price: 3000,
  },
  {
    img: Pc,
    header: "Семейная\u00A0терапия",
    minutes: 90,
    price: 5000,
  },
];

export const formatPrice = (price: number) => `${price.toLocaleString("ru-RU")}\u00a0₽`;
