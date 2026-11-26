import { ArrowDown, ArrowUpRight, Lightbulb, Target } from "lucide-react";
import Navbar from "../../components/navbar";
import Bg from "../../assets/about-image.jpg";
import Footer from "../../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-white text-black">
        <section className="relative bg-yellow-light">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[40px] border-yellow-primer/20 sm:h-96 sm:w-96 sm:border-[56px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
                <span className="h-2 w-2 rounded-full bg-yellow-secondary" />
                About Informatics Events
              </p>
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                Where ideas meet <span className="relative inline-block">opportunity<span className="absolute -bottom-1 left-0 -z-0 h-3 w-full bg-yellow-primer/70 sm:h-4" /></span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-black/65 sm:text-lg sm:leading-8">
                We bring students, educators, and industry together to turn curiosity into practical skills and meaningful connections.
              </p>
              <a href="#our-story" className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-black/80">
                Get to know us <ArrowDown size={17} />
              </a>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] bg-yellow-primer sm:-left-5 sm:-top-5" />
              <img src={Bg} alt="Students learning together at an Informatics Events program" className="relative h-[300px] w-full rounded-[1.7rem] object-cover shadow-xl sm:h-[400px] lg:h-[470px]" />
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl bg-white p-4 shadow-xl sm:bottom-6 sm:-left-8 sm:right-auto sm:max-w-[270px] sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/50">Learning, together</p>
                <p className="mt-2 text-lg font-semibold leading-snug">Building a community that grows through knowledge.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="our-story" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-yellow-secondary">How it started</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">A small idea with room to grow.</h2>
            <div className="mt-7 flex items-center gap-3 text-sm font-medium text-black/55">
              <span className="h-px w-10 bg-yellow-secondary" /> Our story
            </div>
          </div>
          <div className="space-y-5 text-base leading-7 text-black/65 sm:text-lg sm:leading-8">
            <p>The journey of ElevateHub began with a simple yet impactful idea: to create a platform where knowledge meets opportunity. As technology rapidly evolves, our department recognized the need to bridge the gap between academic learning and real-world applications.</p>
            <p>What started as a series of small-scale campus workshops has grown into a hub for seminars and training sessions that bring together students, faculty, and industry professionals. Driven by the passion of our lecturers and the enthusiasm of our students, we envisioned a space where innovative ideas, collaborative learning, and skill development thrive.</p>
            <p>Informatics Events was born from a desire to inspire, educate, and empower. From hands-on technical training to conversations about the latest technology trends, every event equips participants with tools and knowledge to excel in their journey.</p>
          </div>
        </section>

        <section className="bg-black text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/15 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4 lg:px-12">
            <div className="px-3 py-3 sm:px-6"><p className="text-4xl font-semibold tracking-tight text-yellow-primer sm:text-5xl">10+</p><p className="mt-2 text-sm text-white/60 sm:text-base">Mentors</p></div>
            <div className="px-3 py-3 sm:px-6"><p className="text-4xl font-semibold tracking-tight text-yellow-primer sm:text-5xl">5+</p><p className="mt-2 text-sm text-white/60 sm:text-base">Years of experience</p></div>
            <div className="col-span-2 mt-4 border-t border-white/15 px-3 py-5 sm:px-6 lg:col-span-1 lg:mt-0 lg:border-l lg:border-t-0 lg:py-3"><p className="text-lg font-semibold sm:text-xl">Learning by doing</p><p className="mt-2 text-sm leading-6 text-white/60 sm:text-base">Practical sessions that connect knowledge with real work.</p></div>
            <div className="col-span-2 mt-4 border-t border-white/15 px-3 py-5 sm:px-6 lg:col-span-1 lg:mt-0 lg:border-l lg:border-t-0 lg:py-3"><p className="text-lg font-semibold sm:text-xl">Growing together</p><p className="mt-2 text-sm leading-6 text-white/60 sm:text-base">A community built around sharing ideas and opening doors.</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-yellow-secondary">What guides us</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">The purpose behind every event.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 sm:gap-7">
            <article className="group relative overflow-hidden rounded-3xl bg-yellow-light p-6 sm:p-9 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-primer"><Lightbulb size={23} /></div>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-black/55">Our vision</p>
              <h3 className="mt-3 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">Inspiring innovation, empowering growth.</h3>
              <p className="mt-5 max-w-xl leading-7 text-black/65">To become a leading platform for impactful events that inspire innovation, foster collaboration, and empower people in technology and informatics—building a community that thrives on knowledge and excellence.</p>
              <ArrowUpRight className="absolute right-7 top-7 text-black/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black" size={22} />
            </article>
            <article className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 sm:p-9 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-yellow-primer"><Target size={22} /></div>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-black/55">Our mission</p>
              <h3 className="mt-3 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">Bridging knowledge and opportunity.</h3>
              <p className="mt-5 max-w-xl leading-7 text-black/65">We provide high-quality seminars, workshops, and training led by experienced lecturers and experts. By connecting theory with practical application, we cultivate a culture of continuous learning.</p>
              <ArrowUpRight className="absolute right-7 top-7 text-black/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black" size={22} />
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
