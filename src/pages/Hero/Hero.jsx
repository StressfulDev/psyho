import Button from "../../components/Button/Button";
import HeroMobileMenu from "./HeroMobileMenu/HeroMobileMenu";
import {ReactComponent as BackgroundSmallImg} from "../../assets/svg/background_small.svg";
import {ReactComponent as BackgroundLargeImg} from "../../assets/svg/background_large.svg";
import polinaBg from "../../assets/img/hero.webp";
import "./Hero.css";

const Hero = ({isBurgerMenuOpen, setIsBurgerMenuOpen}) => {
  const scrollToReviews = () => {
    const element = document.getElementById("reviews");

    element.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section
      id="hero"
      className="hero"
      aria-label="Главный раздел — психолог и семейный психолог онлайн Полина Малышева"
    >

      <HeroMobileMenu isBurgerMenuOpen={isBurgerMenuOpen} setIsBurgerMenuOpen={setIsBurgerMenuOpen}/>
      <div className="hero-container">
        <div className="hero-block">
          <h1 className="hero-header">Полина Малышева</h1>
          <p className="hero-subheader">Психолог ОНЛАЙН</p>
          <span className="hero-descr">Онлайн-консультации психолога и семейного психолога. Рада приветствовать Вас!</span>
          <Button
            text="Ваше мнение"
            className="hero-btn"
            onClick={scrollToReviews}
            ariaLabel="Посмотреть отзывы клиентов"
            title="Посмотреть отзывы клиентов"
          />
        </div>
        <img
          src={polinaBg}
          alt="Полина Малышева — психолог и семейный психолог, онлайн-консультации"
          className="hero-polina-bg"
          width="2737"
          height="4083"
          fetchpriority="high"
          loading="eager"
        />
        <BackgroundLargeImg className="hero-large-bg" aria-hidden="true" loading="lazy"/>
      </div>
      <BackgroundSmallImg className="hero-small-bg" aria-hidden="true" loading="lazy"/>
    </section>
  )
}

export default Hero;
