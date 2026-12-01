import ContactBanner from "../components/clinic/ContactBanner.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import AppointmentForm from "../components/forms/AppointmentForm.jsx";
import { Mail, MapPin, Download, Navigation } from "lucide-react";
import EmailLink from "../components/ui/EmailLink.jsx";
import { OFFICE } from "../data/profile.js";
import { whiteRiverMedicalCenter } from "../assets/images/index.js";
import { CLINIC_MAP_HREF } from "../data/clinic.js";

const MAP_QUERY = encodeURIComponent(`${OFFICE.name}, ${OFFICE.address.join(", ")}`);

export default function Contact() {
  return (
    <>
      <ContactBanner />

      <section className="pb-8">
        <div className="container-lg grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            <Reveal id="appointment">
              <AppointmentForm />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.16} className="glass-card flex items-center gap-4 p-5 sm:col-span-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-crimson-50 text-crimson-700">
                  <Mail size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-navy-900">Email</h3>
                  <EmailLink
                    email={OFFICE.email}
                    className="mt-0.5 block text-left text-sm font-medium text-slate-700 hover:text-crimson-600"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.18} className="sm:col-span-2">
                <a
                  href="/cv/Mahesh_Anantha-Narayanan_Master_CV_2026.docx"
                  download
                  className="btn-outline w-full justify-center"
                >
                  <Download size={16} /> Download full CV
                </a>
              </Reveal>
            </div>
          </div>

          <div className="space-y-4">
            <Reveal id="location" delay={0.06} className="glass-card overflow-hidden">
              <img
                src={whiteRiverMedicalCenter}
                alt="White River Medical Center, Batesville, Arkansas"
                className="aspect-[3/2] h-auto w-full object-cover object-[85%_center]"
              />
              <div className="flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-crimson-50 text-crimson-700">
                  <MapPin size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-navy-900">Office</h3>
                  <a href={CLINIC_MAP_HREF} target="_blank" rel="noopener noreferrer" title="Open in Google Maps" className="mt-0.5 block text-sm text-slate-600 hover:text-crimson-700">
                    {OFFICE.name}
                    <br />
                    {OFFICE.address.join(", ")}
                  </a>
                </div>
              </div>
              <iframe
                title="Map to White River Health Cardiology"
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                className="h-40 w-full border-0 sm:h-48 lg:h-[19rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-slate-100 py-3 text-sm font-semibold text-crimson-700 hover:bg-paper-50"
              >
                <Navigation size={15} /> Get Directions
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
