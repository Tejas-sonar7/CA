import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ServiceType } from "../data/services";

interface Props {
  service: ServiceType;
}

const ServiceCard = ({ service }: Props) => {
  const IconComponent = (Icons as any)[service.icon] || Icons.FileText;

  return (
    <Link
      to={`/services/${service.id}`}
      className="
        block p-7 rounded-2xl bg-white border shadow-sm
        hover:shadow-xl hover:border-blue-600
        transition-all duration-300
        hover:-translate-y-1
      "
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-blue-100 rounded-xl">
          <IconComponent className="text-blue-800" size={26} />
        </div>

        <h3 className="text-xl font-semibold text-blue-900">
          {service.title}
        </h3>
      </div>

      <p className="text-gray-600 leading-relaxed text-sm">
        {service.shortDesc}
      </p>
    </Link>
  );
};

export default ServiceCard;
