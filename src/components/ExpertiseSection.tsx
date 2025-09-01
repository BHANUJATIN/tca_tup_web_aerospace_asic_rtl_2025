import { Plane, Cpu, Rocket, Navigation, Shield, Zap, Server, Radar, Settings, Layers, Airplay, Thermometer, Radio, BatteryCharging, Network, ShieldCheck } from "lucide-react";

const ExpertiseSection = () => {
const expertiseAreas = [
  {
    icon: ShieldCheck, // Suggested: reliability icon
    title: "High-Reliability ASIC Design",
    description: "For avionics and mission-critical aerospace systems."
  },
  {
    icon: Zap, // Suggested: energy/power icon for rad-hard logic
    title: "Radiation-Hardened Logic",
    description: "Designs for satellites and space-grade applications."
  },
  {
    icon: Network, // Suggested: network/connection icon
    title: "Interface & Protocol Expertise",
    description: "PCIe, AXI, SpaceWire, Ethernet, and DDR standards."
  },
  {
    icon: BatteryCharging, // Suggested: low-power icon
    title: "Low-Power Optimization",
    description: "Advanced techniques for SWaP-constrained environments."
  },
  {
    icon: Shield, // Suggested: compliance icon
    title: "DO-254 Compliance",
    description: "Full adherence to aerospace safety certification standards."
  },
  {
    icon: Zap, // Suggested: energy/power icon for rad-hard logic
    title: "DFT & Verification Strategies",
    description: "Scan insertion, coverage analysis, and formal methods."
  }
];



  return (
    <section id="expertise" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Areas of Our <span className="gradient-text">Expertise</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 aerospace-card hover-lift slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;