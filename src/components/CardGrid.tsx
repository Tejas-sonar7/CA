import ServiceCard from "./ServiceCard";
import { ServiceType } from "../data/services";

interface Props {
  items: ServiceType[];
}

const CardGrid = ({ items }: Props) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

export default CardGrid;
