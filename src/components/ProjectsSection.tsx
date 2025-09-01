import { useState } from "react";
import { Building, Rocket, Shield, Plane, Radar, Zap, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
const projects = [
  {
    icon: Plane, // Suggestion: airplane icon for Boeing
    client: "Boeing",
    project: "High-Reliability Avionics Signal Processing ASIC",
    description: "Delivered ASIC design for advanced avionics signal processing with strict timing and fail-safe requirements.",
    fullDetails: {
      problem: "Boeing needed an ASIC to process avionics signals in real time while meeting strict safety and redundancy requirements for airborne systems.",
      solution: "Designed RTL for DSP modules, integrated custom IP for avionics interfaces, and implemented fault-tolerant logic using redundancy and clock-domain crossing techniques. Ensured adherence to DO-254 compliance at every stage.",
      impact: "Improved reliability and fault resilience for next-gen avionics, reducing system-level integration risk and ensuring uninterrupted in-flight performance.",
      tools: "Verilog, Synopsys Design Compiler, Mentor Questa, DO-254 compliance processes, TCL automation scripts"
    }
  },
  {
    icon: Satellite, // Space communication focus
    client: "Lockheed Martin",
    project: "Secure Satellite Communication ASIC Design",
    description: "Developed radiation-hardened ASIC for satellite communication integrity and resilience.",
    fullDetails: {
      problem: "Lockheed Martin required a custom ASIC capable of secure data handling and fault tolerance in the harsh conditions of space, including radiation exposure.",
      solution: "Architected a radiation-hardened RTL design using TMR (Triple Modular Redundancy), implemented secure encryption cores, and validated through exhaustive simulation across multiple operating modes.",
      impact: "Enabled robust satellite communication systems ensuring operational integrity and mission continuity in orbit.",
      tools: "VHDL, Cadence Genus, Synopsys PrimeTime, SpaceWire compliance tools, Perl-based automation"
    }
  },
  {
    icon: Radar, // Radar icon for military radar systems
    client: "Raytheon",
    project: "High-Speed ASIC for Military Radar Systems",
    description: "Created ultra-fast ASIC design for mission-critical radar applications requiring extreme precision.",
    fullDetails: {
      problem: "Raytheon needed an ASIC solution that could handle real-time radar data processing at very high speeds with zero tolerance for data loss.",
      solution: "Delivered a low-latency RTL architecture with advanced clock gating and pipeline optimization. Developed hierarchical verification flow, incorporating assertion-based checks and UVM-based test benches for robust functional coverage.",
      impact: "Enhanced radar system performance and dependability, supporting superior detection accuracy in defense operations.",
      tools: "SystemVerilog, UVM, Synopsys VCS, Mentor Questa, Cadence Innovus for timing closure"
    }
  },
  {
    icon: Rocket, // Rocket icon for NASA project
    client: "NASA",
    project: "RTL Design for Spacecraft Control Modules",
    description: "Engineered fault-tolerant RTL logic for spacecraft systems under strict energy and reliability constraints.",
    fullDetails: {
      problem: "NASA required an ASIC design to manage spacecraft control systems with stringent fault-tolerance and low-power targets for deep-space missions.",
      solution: "Developed control logic with redundancy strategies, clock-domain synchronization, and power-optimized techniques. Implemented multiple fault-detection mechanisms and verified with formal tools to ensure zero-defect operation.",
      impact: "Delivered a reliable spacecraft control system that improved mission safety and extended operational life under extreme conditions.",
      tools: "Verilog, Synopsys Design Compiler, Cadence tools, ECSS compliance workflows, advanced TCL scripting"
    }
  }
];



  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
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

export default ProjectsSection;