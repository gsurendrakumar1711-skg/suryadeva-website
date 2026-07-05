import { ShieldCheck, Settings, CheckCircle, Headphones } from "lucide-react";
import { company, features } from "../data/siteData";

function Quality() {
  const icons = [ShieldCheck, Settings, CheckCircle, Headphones];

  return (
    <section id="quality" className="quality section">
      <div className="qualityContent">
        <p className="sectionTag">QUALITY PROMISE</p>
        <h2>Reliable Panels with Trusted Electrical Items</h2>

        <p>{company.qualityStatement}</p>

        <div className="qualityList">
          {features.map((feature, index) => {
            const Icon = icons[index % icons.length];

            return (
              <span key={feature}>
                <Icon size={20} />
                {feature}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Quality;