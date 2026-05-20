// DEPLOYMENT GUIDE
// 1. Create a new React app using Vite:
//    npm create vite@latest tamil-portfolio -- --template react
// 2. Open project:
//    cd tamil-portfolio
// 3. Install dependencies:
//    npm install
//    npm install tailwindcss @tailwindcss/vite lucide-react
// 4. Replace src/App.jsx with this portfolio code
// 5. Run locally:
//    npm run dev
// 6. Push project to GitHub
// 7. Deploy free using https://vercel.com or https://netlify.com
// 8. Your live portfolio link can be added to your resume

import { Mail, Linkedin, MapPin, Server, ShieldCheck, MonitorSmartphone } from 'lucide-react';

export default function PortfolioWebsite() {
  const skills = [
    'Windows Server Administration',
    'Microsoft Entra ID',
    'Microsoft 365',
    'Active Directory',
    'IT Operations Support',
    'Endpoint Management',
    'Citrix Workspace',
    'OneDrive Support',
    'PowerShell',
    'Network Troubleshooting',
    'macOS & Windows Support',
    'Asset Management'
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center text-6xl font-bold shadow-2xl">
            TS
          </div>
          <h1 className="text-5xl font-bold mb-4">Tamil Selvam</h1>
          <p className="text-2xl font-light mb-6">
            IT Infrastructure & Operations Engineer
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-200 leading-relaxed">
            Experienced IT professional with expertise in infrastructure operations,
            system administration, endpoint management, enterprise support, and
            Microsoft technologies. Skilled in maintaining stable IT environments
            and delivering efficient operational support.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:tamillue1409@gmail.com"
              className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition inline-block"
            >
              Contact Me
            </a>
            <a
              href="#"
              className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-slate-900 transition inline-block"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg leading-8 text-gray-700">
              I am an IT Infrastructure & Operations professional with hands-on
              experience in enterprise IT support, system administration,
              identity management, and infrastructure troubleshooting. I have
              worked in both educational and corporate environments, supporting
              end users, managing devices, and ensuring smooth IT operations.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-semibold mb-4">Quick Highlights</h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-3"><Server className="w-5 h-5 text-slate-700" /> Enterprise IT Infrastructure Support</li>
              <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-slate-700" /> Microsoft 365 & Entra ID Administration</li>
              <li className="flex items-center gap-3"><MonitorSmartphone className="w-5 h-5 text-slate-700" /> Windows & macOS Troubleshooting</li>
              <li>✔ Endpoint & Asset Management</li>
              <li>✔ Technical Support & Operations</li>
              <li>✔ Incident Resolution & User Support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Technical Skills
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-slate-100 rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition"
              >
                <p className="font-semibold text-center">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Professional Experience
          </h2>

          <div className="space-y-10">
            {/* Experience 1 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-slate-700">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                <div>
                  <h3 className="text-3xl font-bold">
                    System Administrator
                  </h3>
                  <p className="text-xl text-slate-600 mt-2">
                    St Peter’s College of Engineering and Technology
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-lg mb-3">Responsibilities</h4>
                  <ul className="space-y-2 text-gray-700 list-disc list-inside">
                    <li>Managed systems and campus IT infrastructure</li>
                    <li>Provided technical support to staff and students</li>
                    <li>Handled Windows system administration</li>
                    <li>Managed user accounts and permissions</li>
                    <li>Troubleshot hardware, software, and network issues</li>
                    <li>Performed system monitoring and maintenance</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3">Achievements</h4>
                  <ul className="space-y-2 text-gray-700 list-disc list-inside">
                    <li>Improved overall system stability</li>
                    <li>Reduced downtime through preventive maintenance</li>
                    <li>Enhanced user support efficiency</li>
                    <li>Maintained smooth IT operations across departments</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-blue-700">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                <div>
                  <h3 className="text-3xl font-bold">
                    IT Infrastructure & Operations Engineer
                  </h3>
                  <p className="text-xl text-slate-600 mt-2">
                    Altimetrik Private Limited
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-lg mb-3">Responsibilities</h4>
                  <ul className="space-y-2 text-gray-700 list-disc list-inside">
                    <li>Managed enterprise IT infrastructure operations</li>
                    <li>Supported Windows and macOS devices</li>
                    <li>Handled Microsoft Entra ID administration</li>
                    <li>Supported OneDrive, Citrix Workspace, and Microsoft 365</li>
                    <li>Worked on endpoint troubleshooting and device management</li>
                    <li>Maintained IT asset tracking and operations support</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3">Achievements</h4>
                  <ul className="space-y-2 text-gray-700 list-disc list-inside">
                    <li>Supported enterprise-level infrastructure operations</li>
                    <li>Improved issue resolution efficiency</li>
                    <li>Maintained secure user access management</li>
                    <li>Contributed to stable day-to-day IT operations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-16 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Technical Expertise</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">Infrastructure</h3>
              <p className="text-gray-300 leading-7">
                Windows Server, Active Directory, Endpoint Management,
                Infrastructure Support, Network Troubleshooting
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">Cloud & Identity</h3>
              <p className="text-gray-300 leading-7">
                Microsoft 365, Microsoft Entra ID, User Access Management,
                Authentication & Device Enrollment
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">Operations</h3>
              <p className="text-gray-300 leading-7">
                IT Operations, Technical Support, Incident Resolution,
                Asset Management, Enterprise User Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Contact</h2>
          <p className="text-lg text-gray-600 mb-10">
            Interested in collaborating or hiring for IT Infrastructure & Operations roles?
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-100 rounded-2xl p-6 shadow-md">
              <Mail className="w-8 h-8 mx-auto mb-3 text-slate-700" />
              <h3 className="font-bold text-xl mb-2">Email</h3>
              <p className="text-gray-700">tamillue1409@gmail.com</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-md">
              <MapPin className="w-8 h-8 mx-auto mb-3 text-slate-700" />
              <h3 className="font-bold text-xl mb-2">Location</h3>
              <p className="text-gray-700">Mumbai, India
              <br />
              Mobile: 9563885575</p>
            </div>

            <div className="bg-gray-100 rounded-2xl p-6 shadow-md">
              <Linkedin className="w-8 h-8 mx-auto mb-3 text-slate-700" />
              <h3 className="font-bold text-xl mb-2">LinkedIn</h3>
              <p className="text-gray-700">linkedin.com/in/tamil-selvam</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 text-center py-6">
        <p>© 2026 Tamil Selvam | IT Infrastructure & Operations Portfolio | Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}
