import "./ReviewCard.css";

const ReviewCard = ({
  text,
  header,
}) => {
  return (
    <article className="review-card">
      <h3 className="review-card_header">{header}</h3>
      <p className="review-card_text">{text}</p>
    </article>
  );
};

export default ReviewCard;
