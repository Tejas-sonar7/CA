import * as Icons from "lucide-react";
import { ServiceType } from "../data/services";

interface Props {
  service: ServiceType;
}

const ServiceDetails = ({ service }: Props) => {
  const IconComponent = (Icons as any)[service.icon] || Icons.FileText;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      <div className="flex items-center gap-4 mb-10">
        <div className="p-5 bg-blue-100 rounded-2xl">
          <IconComponent size={38} className="text-blue-800" />
        </div>

        <h1 className="text-4xl font-bold text-blue-900">
          {service.title}
        </h1>
      </div>

      <p className="text-gray-700 text-lg leading-relaxed mb-14">
        {service.longDesc}
      </p>

      <div className="rounded-xl bg-blue-50 border-l-4 border-blue-700 p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-900 mb-2">
          Why Choose This Service?
        </h2>

        <p className="text-gray-700 leading-relaxed">
          We ensure 100% compliance, expert advisory, and accurate execution tailored for your business.
        </p>
      </div>
    </div>
  );
};

export default ServiceDetails;
