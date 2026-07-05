import {
  Factory,
  Building2,
  Hospital,
  School,
  Wrench,
  Landmark,
} from "lucide-react";
import { industries } from "../data/siteData";

function Industries() {
  const icons = [Factory, Building2, Hospital, School, Landmark, Wrench];

  return (
    <section className="industries section">
      <p className="sectionTag">INDUSTRIES WE SERVE</p>
      <h2>Serving Electrical Needs Across Sectors</h2>

      <div className="industryGrid">
        {industries.map((industry, index) => {
          const Icon = icons[index % icons.length];

          return (
            <div className="industryCard" key={industry}>
              <Icon />
              <span>{industry}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Industries;