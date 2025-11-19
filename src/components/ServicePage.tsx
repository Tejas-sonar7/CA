import { useParams } from "react-router-dom";
import { services } from "../data/services";
import ServiceDetails from "./ServiceDetails";

export const ServicePage = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);

  if (!service)
    return (
      <div className="pt-40 text-center text-red-600 text-xl font-semibold">
        Service Not Found
      </div>
    );

  return (
    <div className="pt-28 min-h-screen bg-gradient-to-b from-white to-slate-100">
      <ServiceDetails service={service} />
    </div>
  );
};
