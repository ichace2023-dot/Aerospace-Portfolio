import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white py-12 text-center shadow-md">
        <h1 className="text-4xl font-bold mb-2">Ian Chace</h1>
        <p className="text-lg">Aerospace Engineering Student | Aerodynamics Lead | NASA MCA Alumni</p>
        <div className="mt-4">
          <Button asChild variant="secondary">
            <a href="https://www.linkedin.com/in/ian-chace/" target="_blank">LinkedIn</a>
          </Button>
          <Button asChild variant="secondary" className="ml-2">
            <a href="mailto:ichace2023@my.fit.edu">Contact Me</a>
          </Button>
        </div>
      </header>

      {/* About Me */}
      <section className="max-w-5xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-base leading-relaxed">
          Passionate about flight, space exploration, and cutting-edge aerospace technologies, I combine classroom knowledge with hands-on experience to tackle real-world challenges. At NASA L’SPACE Mission Concept Academy, I contributed as the Lead Thermal Engineer and Presenter, designing rover subsystems and presenting a full Mars mission concept. With AIAA Rocketry, I lead the aerodynamics subteam, develop flight simulations in OpenRocket and MATLAB, and build recovery systems for rockets.
        </p>
      </section>

      {/* Projects */}
      <section className="bg-gray-100 py-12 px-6">
        <h2 className="text-2xl font-semibold mb-6 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Project 1 */}
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Panther Rocket Lab – Project Phantom</h3>
              <p className="mb-2">Role: Aerodynamics Lead; Avionics/Structures Member</p>
              <p>
                Guided aerodynamic optimization, stability & drag analysis, and recovery system design. Helped assemble avionics bay, fabricate fiberglass panels, and co-authored a Preliminary Design Report for system integration and feasibility.
              </p>
            </CardContent>
          </Card>

          {/* Project 2 */}
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">NASA L’SPACE Mission Concept Academy</h3>
              <p className="mb-2">Role: Thermal Engineer & Presenter</p>
              <p>
                Led rover thermal subsystem design, trade studies, and heritage system evaluations. Coordinated subsystem integration and presented a Mars rover mission concept to NASA mentors. Earned 7 NASA skill badges.
              </p>
            </CardContent>
          </Card>

          {/* Project 3 */}
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">High-Power Rocketry Certification</h3>
              <p className="mb-2">National Association of Rocketry – Level 1 Certified</p>
              <p>
                Designed, assembled, and launched certification rocket “Rick,” gaining hands-on experience with recovery systems, flight safety, and launch operations.
              </p>
            </CardContent>
          </Card>

          {/* Project 4 */}
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Aerospace Practicum – CAD Glider</h3>
              <p className="mb-2">Freshman Final Project</p>
              <p>
                Designed and modeled a glider in CAD, focusing on aerodynamic shaping, stability, and flight modeling. Developed fundamental CAD and aerodynamic analysis skills.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-5xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-semibold mb-4">Skills & Tools</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Programming: MATLAB</li>
          <li>Design & Simulation: OpenRocket, Fusion 360, ANSYS</li>
          <li>Engineering: Aerodynamics, Thermal Systems, Flight Stability, Systems Integration</li>
          <li>Other: Technical Writing, Team Leadership</li>
        </ul>
      </section>

      {/* Experience */}
      <section className="bg-gray-100 py-12 px-6">
        <h2 className="text-2xl font-semibold mb-6 text-center">Experience</h2>
        <div className="max-w-5xl mx-auto space-y-6">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-2">Landry’s Bicycles – Sales Floor Team Member</h3>
              <p>
                Provided customer service and sales leadership, managing weekly inventory of 1,000+ parts and 400+ bikes. Trained and mentored new staff, building transferable skills in teamwork, leadership, and operations.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6 mt-12">
        <p>&copy; {new Date().getFullYear()} Ian Chace | Aerospace Engineering Portfolio</p>
      </footer>
    </div>
  );
}
