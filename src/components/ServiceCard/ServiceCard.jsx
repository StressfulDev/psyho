import {useState, useRef} from "react";
import "./ServiceCard.css";

const ServiceCard = ({ img: ImgComponent, text, subtext, number, header }) => {
  const [gradientPosition, setGradientPosition] = useState({ x: "50%", y: "50%" });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGradientPosition({ x: `${x}%`, y: `${y}%` });
  };

  return (
    <article
      key={number}
      className="service-card"
      onMouseMove={handleMouseMove}
      ref={cardRef}
      style={{
        "--hover-x": gradientPosition.x,
        "--hover-y": gradientPosition.y,
      }}
    >
      <span className="service-card_number">{number}</span>

      <ImgComponent className="service-card_img" aria-hidden="true"/>

      <h3 className="service-card_header">{header}</h3>

      <div>
        <span className="service-card_text">
          {text}
        </span>
        <span className="service-card_text">
          {subtext}
        </span>
      </div>

      <a
        className="service-card_subtext"
        href="https://t.me/polinagordi"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Записаться на консультацию"
      >
        Записаться
      </a>
    </article>
  );
};

export default ServiceCard;
