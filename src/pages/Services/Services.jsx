import ServiceCard from "../../components/ServiceCard/ServiceCard";
import {formatPrice, servicesList} from "./utils/servicesList";
import {ReactComponent as CircleBg} from "../../assets/svg/circle-bg.svg";
import "./Services.css";

const Services = () => (
  <section id="services" className="services">
    <CircleBg className="services-bg-img" aria-hidden="true"/>
    <h2 className="services-header">Услуги</h2>
    <div className="services-block">
      {servicesList.map(({img, header, minutes, price}, index) => (
        <ServiceCard
          key={header}
          img={img}
          header={header}
          number={String(index + 1).padStart(2, "0")}
          text={`Встреча\u00A0длится ${minutes}\u00A0минут.`}
          subtext={`Стоимость — ${formatPrice(price)}.`}
        />
      ))}
    </div>
  </section>
);

export default Services;
