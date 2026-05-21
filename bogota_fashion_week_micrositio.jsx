import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Camera,
  ChevronDown,
  Download,
  Globe2,
  Landmark,
  Menu,
  MessageCircle,
  Palette,
  Search,
  Sparkles,
  Store,
  Users,
  X,
} from "lucide-react";

const stats = [
  { value: "31.500", label: "asistentes en BFW 2026", note: "Alcance récord de público" },
  { value: "+1.100", label: "citas de negocio", note: "Encuentros B2B entre marcas y compradores" },
  { value: "US$ 11,7 M", label: "expectativas comerciales", note: "Proyección de oportunidades de negocio" },
  { value: "360°", label: "experiencia de moda", note: "Pasarela, showroom, academia y networking" },
];

const navItems = [
  { id: "evento", label: "El evento" },
  { id: "historia", label: "Historia" },
  { id: "experiencia", label: "Experiencia" },
  { id: "marcas", label: "Diseñadores" },
  { id: "impacto", label: "Impacto" },
  { id: "cifras", label: "Cifras" },
  { id: "agenda", label: "Agenda" },
  { id: "recursos", label: "Recursos" },
];

const experienceCards = [
  {
    icon: Palette,
    title: "Pasarelas",
    text: "Lanzamiento de colecciones, narrativas de autor, puesta en escena, styling y dirección creativa.",
  },
  {
    icon: Store,
    title: "Showrooms",
    text: "Espacios de exhibición comercial donde las marcas presentan producto, precio, calidad y capacidad de entrega.",
  },
  {
    icon: Users,
    title: "Ruedas de negocio",
    text: "Citas entre diseñadores, compradores, distribuidores, retailers e invitados nacionales e internacionales.",
  },
  {
    icon: MessageCircle,
    title: "Agenda académica",
    text: "Paneles sobre tendencias, sostenibilidad, moda circular, internacionalización, innovación y nuevos consumidores.",
  },
];

const audienceRoutes = {
  general: {
    label: "Público general",
    title: "Vive la experiencia BFW",
    route: "Inicio → El Evento → Experiencia BFW → Curiosidades → Agenda",
    description:
      "Ideal para entender qué es el evento, ver el componente cultural, conocer la programación y acercarse a la moda colombiana desde una mirada inspiradora.",
  },
  designers: {
    label: "Diseñadores y marcas",
    title: "Convierte creatividad en mercado",
    route: "Inicio → Diseñadores y Marcas → Recursos para diseñadores → Negocios e Impacto → Contacto",
    description:
      "Ruta pensada para marcas que buscan exposición, validación comercial, compradores, prensa y oportunidades de internacionalización.",
  },
  buyers: {
    label: "Compradores",
    title: "Descubre talento colombiano curado",
    route: "Inicio → Diseñadores y Marcas → Directorio → Ruedas de negocio → Contacto",
    description:
      "Diseñada para compradores nacionales e internacionales que buscan proveedores, marcas diferenciales y propuestas con identidad local.",
  },
  sponsors: {
    label: "Patrocinadores",
    title: "Asocia tu marca a economía creativa",
    route: "Inicio → Cifras → Negocios e Impacto → Recursos para patrocinadores → Contacto",
    description:
      "Enfocada en retorno reputacional, visibilidad, audiencias calificadas, ciudad, cultura, emprendimiento y desarrollo económico.",
  },
  press: {
    label: "Prensa e investigadores",
    title: "Consulta contexto, datos y recursos",
    route: "Inicio → Historia → Cifras → Recursos para prensa → Informes descargables",
    description:
      "Pensada para quienes necesitan cifras, relato, fuentes, material visual y argumentos sobre el sistema moda colombiano.",
  },
};

const timeline = [
  {
    phase: "Origen",
    title: "Una plataforma para visibilizar diseño colombiano",
    text: "BFW nace como respuesta a una necesidad: conectar creatividad, empresa, compradores y ciudad en una plataforma organizada de moda.",
  },
  {
    phase: "Consolidación",
    title: "De vitrina creativa a ecosistema comercial",
    text: "El evento fortalece su componente de showrooms, ruedas de negocio y relacionamiento con compradores especializados.",
  },
  {
    phase: "Expansión",
    title: "Mayor asistencia, más prensa y más negocios",
    text: "La plataforma gana escala con crecimiento de asistentes, marcas participantes, compradores y expectativas comerciales.",
  },
  {
    phase: "Futuro",
    title: "Moda, tecnología y sostenibilidad",
    text: "El reto es convertir la visibilidad en ventas recurrentes, exportaciones, empleos creativos e internacionalización.",
  },
];

const designerCategories = [
  "Moda femenina",
  "Moda masculina",
  "Accesorios",
  "Joyería",
  "Calzado",
  "Marroquinería",
  "Moda sostenible",
  "Diseño de autor",
];

const agenda = [
  { day: "Día 1", type: "Apertura", title: "Pasarela inaugural y conversación de ciudad", time: "10:00 a.m." },
  { day: "Día 2", type: "Negocios", title: "Showrooms y citas con compradores", time: "9:00 a.m." },
  { day: "Día 3", type: "Academia", title: "Panel de sostenibilidad, moda circular e innovación", time: "2:00 p.m." },
  { day: "Día 4", type: "Cierre", title: "Pasarela de diseñadores destacados y networking", time: "7:00 p.m." },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-amber-700">{eyebrow}</p>
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-zinc-950 md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-8 text-zinc-600 md:text-lg">{children}</p>}
    </div>
  );
}

function StatCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/10 backdrop-blur"
    >
      <div className="font-serif text-3xl font-semibold text-white md:text-4xl">{item.value}</div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-wide text-amber-200">{item.label}</div>
      <p className="mt-3 text-sm leading-6 text-zinc-200">{item.note}</p>
    </motion.div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [routeKey, setRouteKey] = useState("general");
  const selectedRoute = audienceRoutes[routeKey];

  const resourceCards = useMemo(
    () => [
      { icon: Download, title: "Informe PDF", text: "Documento amplio con contexto, historia, cifras, impacto y fuentes." },
      { icon: Camera, title: "Kit de prensa", text: "Fotografías, comunicados, logos y piezas de apoyo editorial." },
      { icon: Store, title: "Manual para marcas", text: "Requisitos, calendario, preparación comercial y recomendaciones de participación." },
      { icon: Landmark, title: "Patrocinios", text: "Perfil de audiencias, beneficios de marca y oportunidades de alianza." },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#f7f1e8] text-zinc-950">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-zinc-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <button onClick={() => scrollToSection("inicio")} className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 text-zinc-950 shadow-lg shadow-amber-900/20">
              <Sparkles size={18} />
            </span>
            <span className="text-left">
              <span className="block font-serif text-lg font-semibold text-white">Bogotá Fashion Week</span>
              <span className="block text-xs uppercase tracking-[0.28em] text-zinc-400">Moda · Ciudad · Negocios</span>
            </span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-zinc-300 transition hover:text-amber-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollToSection("contacto")}
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 lg:inline-flex"
          >
            Participar
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-full border border-white/15 p-2 text-white lg:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-zinc-950 px-5 py-4 lg:hidden">
            <div className="grid gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileOpen(false);
                  }}
                  className="rounded-2xl px-4 py-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/10"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="relative isolate overflow-hidden bg-zinc-950 pt-28 text-white md:pt-36">
          <div className="absolute inset-0 -z-10 opacity-40">
            <div className="absolute left-[-10%] top-[-20%] h-[520px] w-[520px] rounded-full bg-amber-500 blur-3xl" />
            <div className="absolute bottom-[-20%] right-[-10%] h-[620px] w-[620px] rounded-full bg-emerald-900 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.16),transparent_45%)]" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pb-28">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-zinc-200 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-amber-300" /> Plataforma estratégica de moda colombiana
              </div>
              <h1 className="font-serif text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl">
                Donde el diseño colombiano se convierte en industria.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
                Bogotá Fashion Week es una vitrina de ciudad: reúne pasarelas, showrooms, ruedas de negocio, agenda académica y conexiones comerciales para proyectar la moda colombiana hacia nuevos mercados.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => scrollToSection("evento")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-200"
                >
                  Conocer el evento <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection("cifras")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Ver cifras de impacto
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-[2.5rem] border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/40 backdrop-blur">
                <div className="relative h-[520px] overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#111827_0%,#1f2937_35%,#065f46_70%,#b45309_100%)]">
                  <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-white/15 bg-black/35 p-6 backdrop-blur-md">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Micrositio editorial</p>
                        <h3 className="mt-3 font-serif text-3xl font-semibold">Moda, cultura y negocios</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-300">
                          Una experiencia web para público general, marcas, compradores, prensa y patrocinadores.
                        </p>
                      </div>
                      <div className="rounded-full bg-white/15 p-3">
                        <Globe2 size={24} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-10 top-10 h-56 w-40 rounded-t-full border border-amber-200/35 bg-white/10 shadow-2xl backdrop-blur" />
                  <div className="absolute left-28 top-20 h-64 w-44 rounded-t-full border border-white/20 bg-emerald-400/15 shadow-2xl backdrop-blur" />
                  <div className="absolute right-12 top-16 h-72 w-48 rounded-t-full border border-white/20 bg-black/25 shadow-2xl backdrop-blur" />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mx-auto grid max-w-7xl gap-4 px-5 pb-14 lg:grid-cols-4 lg:px-8">
            {stats.map((item, index) => (
              <StatCard key={item.label} item={item} index={index} />
            ))}
          </div>
        </section>

        <section id="evento" className="px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="El evento" title="Una plataforma de moda con visión empresarial">
            BFW no es solamente una pasarela. Es un sistema de conexión entre creatividad, compradores, ciudad, prensa, academia, turismo y servicios profesionales.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {[
              {
                title: "Qué es",
                text: "Un evento que reúne diseño colombiano, marcas emergentes y consolidadas, compradores, medios, aliados institucionales y público especializado.",
              },
              {
                title: "Para qué existe",
                text: "Para fortalecer el sistema moda, impulsar ventas, abrir mercados, visibilizar talento y convertir creatividad en oportunidades comerciales.",
              },
              {
                title: "A quién conecta",
                text: "Diseñadores, compradores, inversionistas, periodistas, estudiantes, entidades públicas, patrocinadores y público amante de la moda.",
              },
            ].map((card) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm"
              >
                <h3 className="font-serif text-3xl font-semibold text-zinc-950">{card.title}</h3>
                <p className="mt-4 leading-8 text-zinc-600">{card.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="historia" className="bg-white px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Historia" title="De vitrina local a plataforma de ciudad">
            La evolución del evento muestra una transición clara: de exhibir moda a construir un ecosistema donde la creatividad dialoga con mercado, internacionalización y desarrollo económico.
          </SectionHeader>

          <div className="mx-auto max-w-6xl">
            <div className="relative grid gap-6 before:absolute before:left-4 before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-zinc-200 md:grid-cols-4 md:before:left-0 md:before:top-8 md:before:h-px md:before:w-full">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="relative rounded-3xl border border-zinc-200 bg-[#f7f1e8] p-6"
                >
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-amber-200">{index + 1}</div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">{item.phase}</p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="experiencia" className="px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Experiencia BFW" title="Lo que ocurre dentro del evento">
            Cada formato cumple una función: emocionar, vender, educar, conectar y posicionar el diseño colombiano ante audiencias especializadas.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {experienceCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="group rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-950/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-amber-200 transition group-hover:bg-amber-300 group-hover:text-zinc-950">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{card.text}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="marcas" className="overflow-hidden bg-zinc-950 px-5 py-24 text-white lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-amber-300">Diseñadores y marcas</p>
              <h2 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">Una vitrina para el talento colombiano.</h2>
              <p className="mt-6 text-lg leading-8 text-zinc-300">
                El micrositio puede funcionar como directorio vivo: cada marca con ficha, categoría, propuesta de valor, fotografías, redes, contacto comercial y participación en BFW.
              </p>
              <div className="mt-8 flex max-w-md items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-zinc-300">
                <Search size={18} />
                <span className="text-sm">Buscar por categoría, marca, producto o mercado</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {designerCategories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium">{category}</span>
                    <ArrowRight className="text-amber-200" size={18} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="impacto" className="px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Negocios e impacto" title="La moda también mueve ciudad, empleo y servicios">
            El valor de BFW está en los encadenamientos: diseño, confección, fotografía, maquillaje, montaje, hoteles, restaurantes, transporte, turismo, comunicaciones y comercio.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
            {[
              { title: "Diseñadores", text: "Visibilidad, validación comercial, compradores, prensa y posicionamiento." },
              { title: "Compradores", text: "Acceso a marcas curadas, diferenciación y nuevos proveedores." },
              { title: "Bogotá", text: "Marca ciudad, visitantes, economía creativa y servicios complementarios." },
              { title: "Colombia", text: "Internacionalización, exportación de diseño e identidad cultural." },
              { title: "Público", text: "Experiencia cultural, formación, inspiración y cercanía con el diseño local." },
            ].map((item) => (
              <article key={item.title} className="rounded-[2rem] bg-white p-6 shadow-sm">
                <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="cifras" className="bg-white px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Cifras" title="Datos que convierten la moda en argumento económico">
            Esta sección debe funcionar como un tablero de impacto: cifras clave, evolución del evento, expectativas comerciales y beneficios por tipo de público.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] bg-zinc-950 p-8 text-white">
              <BarChart3 className="text-amber-300" size={34} />
              <h3 className="mt-6 font-serif text-3xl font-semibold">BFW en números</h3>
              <p className="mt-4 leading-8 text-zinc-300">
                Los indicadores deben contarse como una historia: más asistentes significan más exposición; más citas significan más oportunidades; más compradores significan mayor probabilidad de expansión comercial.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((item) => (
                <div key={item.label} className="rounded-[2rem] border border-zinc-200 bg-[#f7f1e8] p-6">
                  <div className="font-serif text-4xl font-semibold">{item.value}</div>
                  <div className="mt-2 text-sm font-semibold uppercase tracking-wide text-amber-800">{item.label}</div>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="curiosidades" className="px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Curiosidades" title="Lo que el público no siempre ve">
            Backstage, ensayos, patronaje, pruebas de vestuario, casting, montaje, iluminación y negociación comercial son parte silenciosa del espectáculo.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {[
              "Una colección puede tomar meses de investigación, bocetación, patronaje, prueba y ajuste antes de llegar a pasarela.",
              "El comprador internacional no solo mira diseño: evalúa capacidad productiva, consistencia, tiempos de entrega y cumplimiento.",
              "La sostenibilidad dejó de ser un discurso decorativo: hoy puede ser criterio de compra, reputación y diferenciación.",
            ].map((text, index) => (
              <article key={text} className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-amber-200 font-serif text-xl font-semibold">{index + 1}</div>
                <p className="leading-8 text-zinc-700">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="agenda" className="bg-zinc-950 px-5 py-24 text-white lg:px-8">
          <SectionHeader eyebrow="Agenda" title="Programación pensada para distintos públicos">
            La agenda web debería permitir filtrar por día, actividad, pasarela, charla, showroom, rueda de negocio y eventos abiertos al público.
          </SectionHeader>

          <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 backdrop-blur">
            {agenda.map((item, index) => (
              <div key={item.title} className="grid gap-4 border-b border-white/10 p-6 last:border-b-0 md:grid-cols-[120px_120px_1fr_120px] md:items-center">
                <div className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">{item.day}</div>
                <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-200">{item.type}</div>
                <div className="font-serif text-xl font-semibold">{item.title}</div>
                <div className="flex items-center gap-2 text-sm text-zinc-300"><CalendarDays size={16} /> {item.time}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="recursos" className="px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Recursos" title="Materiales descargables y herramientas de participación">
            Esta zona convierte la página en una plataforma útil para diseñadores, compradores, prensa, patrocinadores y entidades aliadas.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {resourceCards.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm">
                  <Icon className="text-amber-700" size={28} />
                  <h3 className="mt-5 font-serif text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-white px-5 py-24 lg:px-8">
          <SectionHeader eyebrow="Rutas por público" title="Una navegación distinta para cada intención">
            El sitio debe reconocer que no todos llegan buscando lo mismo: unos quieren asistir, otros comprar, otros vender, otros cubrir el evento y otros patrocinarlo.
          </SectionHeader>

          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="grid gap-3">
              {Object.entries(audienceRoutes).map(([key, route]) => (
                <button
                  key={key}
                  onClick={() => setRouteKey(key)}
                  className={`rounded-2xl px-5 py-4 text-left transition ${
                    routeKey === key ? "bg-zinc-950 text-white shadow-xl" : "bg-[#f7f1e8] text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  <span className="font-semibold">{route.label}</span>
                </button>
              ))}
            </div>

            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] bg-[#f7f1e8] p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">Ruta recomendada</p>
              <h3 className="mt-3 font-serif text-4xl font-semibold">{selectedRoute.title}</h3>
              <p className="mt-5 rounded-2xl bg-white p-5 font-medium text-zinc-800">{selectedRoute.route}</p>
              <p className="mt-5 leading-8 text-zinc-600">{selectedRoute.description}</p>
            </motion.div>
          </div>
        </section>

        <section id="contacto" className="px-5 py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-zinc-950 text-white shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-8 md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber-300">Participar</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">Conecta con el ecosistema BFW</h2>
              <p className="mt-6 leading-8 text-zinc-300">
                Diseñadores, compradores, prensa, patrocinadores y público general pueden entrar por formularios diferenciados para recibir una respuesta más precisa.
              </p>
              <div className="mt-8 flex items-center gap-3 text-zinc-300">
                <ChevronDown className="text-amber-300" /> Selecciona tu tipo de interés y deja tus datos.
              </div>
            </div>

            <form className="grid gap-4 bg-white p-8 text-zinc-950 md:p-12">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Nombre
                  <input className="rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-zinc-950" placeholder="Tu nombre" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Empresa
                  <input className="rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-zinc-950" placeholder="Marca o entidad" />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Correo
                  <input className="rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-zinc-950" placeholder="correo@empresa.com" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Tipo de interés
                  <select className="rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-zinc-950">
                    <option>Diseñador / marca</option>
                    <option>Comprador</option>
                    <option>Prensa</option>
                    <option>Patrocinador</option>
                    <option>Público general</option>
                  </select>
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium">
                Mensaje
                <textarea className="min-h-32 rounded-2xl border border-zinc-200 px-4 py-3 outline-none transition focus:border-zinc-950" placeholder="Cuéntanos cómo quieres participar" />
              </label>
              <button type="button" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-amber-700">
                Enviar solicitud <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-[#f7f1e8] px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="font-serif text-2xl font-semibold">Bogotá Fashion Week</div>
            <p className="mt-2 text-sm text-zinc-600">Micrositio conceptual para presentar moda, ciudad, cifras e impacto económico.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-zinc-600">
            {navItems.slice(0, 5).map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)} className="hover:text-zinc-950">
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
