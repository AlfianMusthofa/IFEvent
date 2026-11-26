import { ArrowDown, ArrowUpRight, Handshake } from "lucide-react";
import Navbar from "../../components/navbar";
import Ukas from "../../assets/sponsors/ukas.png";
import Cisco from "../../assets/sponsors/cisco.png";
import CBN from "../../assets/sponsors/cbn.png";
import Gama from "../../assets/sponsors/gama.png";
import Mikrotik from "../../assets/sponsors/mikrotik.png";
import Ultimatics from "../../assets/sponsors/ultimatics.png";
import Bpi from "../../assets/sponsors/bpi.png";
import Qwords from "../../assets/sponsors/qwords.png";
import Oracle from "../../assets/sponsors/oracle.png";
import Preinexus from "../../assets/sponsors/preinexus.png";
import Dataindonesia from "../../assets/sponsors/dataindonesia.png";
import Bts from "../../assets/sponsors/btsid.png";
import Inixindo from "../../assets/sponsors/inixindo.png";
import Topindoku from "../../assets/sponsors/topindoku.png";
import Javacipta from "../../assets/sponsors/javanciptasolusi.png";
import Sasana from "../../assets/sponsors/sasana.png";
import Diskominfo from "../../assets/sponsors/diskominfo.png";
import Dicoding from "../../assets/sponsors/dicoding.png";
import Lsp from "../../assets/sponsors/lsp.png";
import Aeu from "../../assets/sponsors/aeu.png";
import Tata from "../../assets/sponsors/tata.png";
import Nusa from "../../assets/sponsors/nusa.png";
import Aptikom from "../../assets/sponsors/aptikom.png";
import Solusi from "../../assets/sponsors/solusi.png";
import Footer from "../../components/Footer";

const partners = [
  { name: "UKAS", logo: Ukas },
  { name: "Cisco", logo: Cisco },
  { name: "CBN", logo: CBN },
  { name: "Asia e University", logo: Aeu },
  { name: "APTIKOM", logo: Aptikom },
  { name: "BPI", logo: Bpi },
  { name: "BTS ID", logo: Bts },
  { name: "Data Indonesia", logo: Dataindonesia },
  { name: "Dicoding", logo: Dicoding },
  { name: "Tata", logo: Tata },
  { name: "Nusa", logo: Nusa },
  { name: "Solusi", logo: Solusi },
  { name: "LSP", logo: Lsp },
  { name: "Inixindo", logo: Inixindo },
  { name: "Gama", logo: Gama },
  { name: "Oracle", logo: Oracle },
  { name: "Topindoku", logo: Topindoku },
  { name: "Qwords", logo: Qwords },
  { name: "MikroTik", logo: Mikrotik },
  { name: "Diskominfo", logo: Diskominfo },
  { name: "Ultimatics", logo: Ultimatics },
  { name: "Preinexus", logo: Preinexus },
  { name: "Java Cipta Solusi", logo: Javacipta },
  { name: "Sasana", logo: Sasana },
];

const Partners = () => (
  <>
    <Navbar />
    <main className="bg-white text-black">
      <section className="relative overflow-hidden bg-yellow-light">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[40px] border-yellow-primer/20 sm:h-96 sm:w-96 sm:border-[56px]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
            <Handshake size={15} /> Our community
          </p>
          <div className="mt-7 grid w-full gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
                Better together<span className="text-yellow-secondary">.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-black/65 sm:text-lg sm:leading-8">
                We work with organizations that share our belief in learning, innovation, and opening new opportunities through technology.
              </p>
            </div>
            <a href="#partners" className="inline-flex w-fit items-center gap-3 rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-black/80">
              Meet our partners <ArrowDown size={17} />
            </a>
          </div>
          <div className="mt-12 flex items-center gap-4 border-t border-black/10 pt-5">
            <span className="text-3xl font-semibold tracking-tight sm:text-4xl">{partners.length}</span>
            <span className="max-w-32 text-sm leading-5 text-black/55">organizations in our network</span>
          </div>
        </div>
      </section>

      <section id="partners" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-yellow-secondary">The people behind the progress</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Our partners</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-black/55 sm:text-right">Together, we create experiences that connect ideas, expertise, and the next generation of talent.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {partners.map((partner, index) => (
            <article key={partner.name} className="group relative flex min-h-32 items-center justify-center overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-yellow-primer hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)] sm:min-h-40 sm:p-6">
              <span className="absolute left-3 top-3 text-[10px] font-semibold tracking-[0.12em] text-black/25">{String(index + 1).padStart(2, "0")}</span>
              <img src={partner.logo} alt={partner.name} loading="lazy" className="max-h-16 w-full max-w-[150px] object-contain transition duration-300 group-hover:scale-105 sm:max-h-[76px]" />
              <ArrowUpRight size={15} className="absolute bottom-3 right-3 text-black/0 transition group-hover:text-yellow-secondary" />
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-black p-6 text-white sm:p-9 md:flex-row md:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-primer">Shared ambition</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">Great things happen when we learn together.</h2>
            <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base">Our partners help turn ideas into experiences that make a lasting impact.</p>
          </div>
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-primer text-black"><ArrowUpRight size={24} /></div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Partners;
