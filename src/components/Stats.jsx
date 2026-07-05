import { ShieldCheck, Zap, ClipboardCheck, Truck } from "lucide-react";

function Stats() {
  const stats = [
    [ShieldCheck, "Quality", "Reliable branded components"],
    [Zap, "Custom", "Built as per requirement"],
    [ClipboardCheck, "Tested", "Checked before delivery"],
    [Truck, "Delivery", "Focused on timely dispatch"],
  ];

  return (
    <section className="statsBox">
      {stats.map(([Icon, title, text]) => (
        <div key={title}>
          <Icon />
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;