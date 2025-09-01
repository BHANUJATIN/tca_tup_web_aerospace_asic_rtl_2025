import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
  {/* Contract Embedded Software Engineers On-Demand */}
{/* What We Do */}
{/* Contract ASIC/RTL Engineers On-Demand */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Users className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">Contract ASIC/RTL Engineers On-Demand</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Deploy experienced engineers to your projects quickly without long hiring cycles.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">RTL design and microarchitecture development for mission-critical chips</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Low-power design and clock-domain crossing for aerospace-grade reliability</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">IP integration and verification aligned with DO-254 compliance</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Seamless collaboration with internal hardware and verification teams</span>
    </div>
  </div>
</div>

{/* End-to-End ASIC/RTL Development Services */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Settings className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">End-to-End ASIC/RTL Development Services</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Comprehensive support from design specification to final sign-off.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Requirements definition and design architecture planning</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">RTL coding, synthesis, and STA with stringent performance targets</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Integration of IP cores for DSP, memory controllers, and high-speed interfaces</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Design validation, power optimization, and testbench creation</span>
    </div>
  </div>
</div>
</div>
</div>
</div>

    </section>
  );
};

export default ServicesSection;