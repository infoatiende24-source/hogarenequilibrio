"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Leaf,
  Heart,
  Sparkles,
  ArrowRight,
  Phone,
  Clock,
  MapPin,
  CheckCircle2,
  Camera,
  Upload,
  X,
  Loader2,
  MessageCircle,
  ChevronDown,
  Cat,
  Flower2,
  ShieldCheck,
  AlertCircle,
  Star,
  Quote,
  Send,
  Image as ImageIcon,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

/* ───────── Intersection Observer ───────── */
function useSectionObserver() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = ref.current?.querySelectorAll("section");
    if (!sections) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ───────── Main Page ───────── */
export default function HomePage() {
  const mainRef = useSectionObserver();
  const { toast } = useToast();

  /* Navigation */
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { label: "Filosofia", href: "#filosofia" },
    { label: "Metodo", href: "#metodo" },
    { label: "Servicios", href: "#servicios" },
    { label: "Tu Espacio", href: "#tu-espacio" },
    { label: "Gatos", href: "#gatos" },
    { label: "Plantas", href: "#plantas" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  /* Photo capture state */
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [userName, setUserName] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [uploadDragOver, setUploadDragOver] = useState(false);

  /* WhatsApp dialog */
  const [waDialogOpen, setWaDialogOpen] = useState(false);
  const [waMessages, setWaMessages] = useState<Array<{ from: "user" | "bot"; text: string; time: string }>>([]);
  const [waInput, setWaInput] = useState("");
  const waEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (waEndRef.current) waEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [waMessages]);

  const waServiceOptions = [
    { label: "Organizacion del hogar", emoji: "🏠" },
    { label: "Limpieza profunda", emoji: "✨" },
    { label: "Cuidado de gatos", emoji: "🐱" },
    { label: "Cuidado de plantas", emoji: "🌿" },
    { label: "Recuperacion integral", emoji: "💫" },
    { label: "Solicitar diagnostico gratuito", emoji: "📋" },
  ];

  const waServiceReplies: Record<string, string> = {
    "Organizacion del hogar": "Perfecto! La organizacion profesional es uno de mis servicios estrella. Reestructuramos cada espacio para que funcione a tu ritmo. Para conocerte mejor, puedes escribirme directamente al +34 663 113 447 o seguir por aqui. Cuantos metros cuadrados tiene tu hogar?",
    "Limpieza profunda": "Entendido! Mi limpieza integral va mas alla de lo superficial: purificamos el espacio para que vuelva a respirar. Puedo prepararte un presupuesto personalizado. Quieres contarme mas sobre tu espacio?",
    "Cuidado de gatos": "Los gatos son mi especialidad! Tengo una conexion natural y energetica con ellos. Integramos su bienestar en la recuperacion del hogar: ubicacion de areneros, rascadores, plantas seguras... Tu gato sera feliz en su hogar equilibrado. Cuantos gatos tienes?",
    "Cuidado de plantas": "Las plantas vitalizan tu espacio y tu energia! Selecciono y ubico cada planta segun su luz y la energia del hogar. Desde purificadoras de aire hasta plantas que reducen el estres. Que tipo de luz tiene tu hogar?",
    "Recuperacion integral": "Excelente eleccion! Es mi programa estrella. Abordamos organizacion, funcionalidad, limpieza y bienestar con mi metodo energetico propio. El diagnostico inicial es gratuito y sin compromiso. Cuando te vendria bien una visita?",
    "Solicitar diagnostico gratuito": "Genial! El diagnostico es completamente gratuito y sin compromiso. Te escucho, observo tu espacio y te entrego un plan personalizado. Puedes contactarme directamente al +34 663 113 447 o escribirme por aqui para coordinar. Cuando te gustaria que pasemos?",
  };

  const handleServiceSelect = (service: string) => {
    const now = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    setWaMessages((prev) => [
      ...prev,
      { from: "user", text: service, time: now },
    ]);
    setTimeout(() => {
      setWaMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: waServiceReplies[service] || `Gracias por tu interes en ${service}. Te ayudare con gusto! Escribeme al +34 663 113 447 para coordinar. Un abrazo!`,
          time: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1200);
  };

  const openWhatsAppDialog = () => {
    setWaMessages([
      {
        from: "bot",
        text: "Hola! Bienvenido/a a Hogar en Equilibrio. Soy Rebeca. Selecciona un servicio o escribeme lo que necesitas para recuperar tu hogar.",
        time: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setWaDialogOpen(true);
  };

  const sendWaMessage = () => {
    if (!waInput.trim()) return;
    const now = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    setWaMessages((prev) => [...prev, { from: "user", text: waInput, time: now }]);
    const userText = waInput;
    setWaInput("");
    setTimeout(() => {
      setWaMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: `Gracias por tu mensaje, ${userText}. En breve te respondere personalmente. Si necesitas atencion inmediata, puedes escribirme directamente al +34 663 113 447. Un abrazo!`,
          time: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1500);
  };

  /* File upload */
  const handleFileUpload = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({ title: "Por favor, sube una imagen valida", variant: "destructive" });
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setCapturedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setUploadDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  }, [handleFileUpload]);

  /* Send to WhatsApp */
  const handleSendToWhatsApp = async () => {
    if (!capturedImage) {
      toast({ title: "Por favor, sube o toma una foto primero", variant: "destructive" });
      return;
    }
    setIsSending(true);
    try {
      const text = `*Nueva solicitud de Hogar en Equilibrio*%0A%0ANombre: ${userName || "No indicado"}%0A%0AMensaje: ${userMessage || "Solicita propuesta visual para su espacio"}%0A%0A_Foto adjunta del espacio a recuperar_`;
      const waUrl = `https://wa.me/34663113447?text=${text}`;
      window.open(waUrl, "_blank");
      toast({ title: "Abriendo WhatsApp...", description: "Se abrira WhatsApp con tu foto y datos para enviar a Rebeca." });
    } catch {
      toast({ title: "Error al abrir WhatsApp", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };

  const roomTypes = [
    { value: "salon", label: "Salon" },
    { value: "cocina", label: "Cocina" },
    { value: "dormitorio", label: "Dormitorio" },
    { value: "bano", label: "Bano" },
    { value: "despacho", label: "Despacho" },
    { value: "garaje", label: "Garaje" },
    { value: "trastero", label: "Trastero" },
    { value: "otro", label: "Otro" },
  ];

  /* ───────── RENDER ───────── */
  return (
    <div ref={mainRef} className="min-h-screen flex flex-col">
      {/* ═══════ NAVBAR ═══════ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-warm-bg/80 backdrop-blur-md border-b border-border-warm/50">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 md:h-20 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img
              src="/images/fondo_extra.png"
              alt="Hogar en Equilibrio"
              className="h-9 sm:h-12 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-muted-text hover:text-dark-text transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("#tu-espacio")}
              className="bg-sage hover:bg-sage-light text-white rounded-full px-5 text-sm"
            >
              Recuperar mi hogar
            </Button>
          </nav>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-dark-text transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-1.75" : ""}`} />
              <span className={`block h-0.5 bg-dark-text transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-dark-text transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-1.75" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <nav className="lg:hidden bg-warm-bg border-t border-border-warm/50 px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-sm text-muted-text hover:text-dark-text py-1"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("#tu-espacio")}
              className="bg-sage hover:bg-sage-light text-white rounded-full text-sm mt-2"
            >
              Recuperar mi hogar
            </Button>
          </nav>
        )}
      </header>

      <main className="flex-1 pt-14 sm:pt-16 md:pt-20">
        {/* ═══════ HERO ═══════ */}
        <section className="relative min-h-[75svh] sm:min-h-[90vh] md:min-h-[100vh] flex items-center justify-center overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="/images/plantas.png"
              alt="Hogar en Equilibrio - Bienestar y Armonia"
              className="w-full h-full object-cover"
            />
            {/* Overlay - heavy white fade */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-warm-bg" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/20 to-white/30" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <div className="animate-fade-in-up">
              <p className="text-gold font-semibold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs md:text-sm mb-3 sm:mb-5 hero-subtitle-glow">
                BIENESTAR Y ARMONIA DEL HOGAR
              </p>
              <h1 className="font-serif-display text-[1.75rem] sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 sm:mb-6 gold-green-title hero-text-glow">
                Recuperamos hogares.
                <br />
                Recuperamos bienestar.
              </h1>
              <p className="text-white/80 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 sm:mb-10 px-2 animate-fade-in-up-delay-1 hero-subtitle-glow">
                Porque cuando tu hogar vuelve a respirar, tu tambien empiezas a hacerlo.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up-delay-2 px-4 sm:px-0">
                <Button
                  onClick={() => handleNavClick("#tu-espacio")}
                  size="lg"
                  className="bg-gold hover:bg-gold-light text-white rounded-full px-5 sm:px-8 text-sm sm:text-base shadow-lg w-full sm:w-auto"
                >
                  Comenzar la recuperacion
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleNavClick("#filosofia")}
                  size="lg"
                  variant="outline"
                  className="border-white/50 hover:border-white text-white rounded-full px-5 sm:px-8 text-sm sm:text-base backdrop-blur-sm bg-white/15 w-full sm:w-auto"
                >
                  Descubrir mas
                </Button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-warm-bg to-transparent" />
        </section>

        {/* ═══════ TU ESPACIO - CAPTADOR DE CLIENTES ═══════ */}
        <section id="tu-espacio" className="py-12 sm:py-16 md:py-28">
          <div className="max-w-5xl mx-auto px-3 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <p className="text-gold font-medium tracking-widest uppercase text-sm mb-3">
                Tu espacio
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-3 sm:mb-4 gold-green-title">
                Ensenanos tu espacio y recibe tu propuesta personalizada
              </h2>
              <p className="text-muted-text max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
                Sube una foto o haz una foto directamente desde aqui del lugar que quieres organizar.
                Te entregaremos una propuesta de valor y visual de lo que solicitas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 sm:gap-8">
              {/* Left: Upload zone */}
              <div>
                {!capturedImage ? (
                  <div
                    className={`upload-zone rounded-2xl p-5 sm:p-8 md:p-12 flex flex-col items-center justify-center min-h-[260px] sm:min-h-[350px] md:min-h-[420px] bg-card cursor-pointer ${
                      uploadDragOver ? "drag-over" : ""
                    }`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setUploadDragOver(true);
                    }}
                    onDragLeave={() => setUploadDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gold/10 flex items-center justify-center mb-3 sm:mb-5">
                      <Camera className="w-7 h-7 sm:w-10 sm:h-10 text-gold" />
                    </div>
                    <h3 className="font-serif-display text-lg sm:text-xl text-dark-text mb-2 text-center">
                      Sube o haz una foto de tu espacio
                    </h3>
                    <p className="text-muted-text text-sm text-center mb-6">
                      Arrastra una imagen aqui o haz clic para seleccionar
                    </p>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="border-border-warm hover:border-gold rounded-full text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Subir archivo
                      </Button>
                      <Button
                        variant="outline"
                        className="border-border-warm hover:border-gold rounded-full text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          cameraInputRef.current?.click();
                        }}
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Hacer foto
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                    />
                    <input
                      ref={cameraInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                    />
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden bg-card shadow-lg">
                    <img
                      src={capturedImage}
                      alt="Tu espacio para recuperar"
                      className="w-full h-auto max-h-[500px] object-contain"
                    />
                    <button
                      onClick={() => setCapturedImage(null)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-3 left-3 bg-gold/90 text-white text-xs px-3 py-1.5 rounded-full font-medium">
                      Tu espacio
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Form + Send */}
              <div className="flex flex-col gap-5">
                <Card className="border-border-warm/60 bg-card">
                  <CardContent className="p-5 space-y-4">
                    <h3 className="font-semibold text-dark-text text-sm flex items-center gap-2">
                      <Send className="w-4 h-4 text-gold" />
                      Datos para tu propuesta
                    </h3>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Tu nombre</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Como te llamas?"
                        className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Tipo de espacio</label>
                      <select className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                        {roomTypes.map((rt) => (
                          <option key={rt.value} value={rt.value}>{rt.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">
                        Que necesitas? (opcional)
                      </label>
                      <textarea
                        rows={3}
                        value={userMessage}
                        onChange={(e) => setUserMessage(e.target.value)}
                        placeholder="Cuentanos brevemente que necesitas..."
                        className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Button
                  onClick={handleSendToWhatsApp}
                  disabled={!capturedImage || isSending}
                  className="w-full bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold text-white rounded-full py-4 sm:py-5 text-sm sm:text-base font-semibold shadow-lg shadow-gold/20 disabled:opacity-50 transition-all"
                >
                  {isSending ? (
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />
                  ) : (
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  )}
                  <span className="hidden sm:inline">Enviar por WhatsApp y recibir mi propuesta</span>
                  <span className="sm:hidden">Enviar por WhatsApp</span>
                </Button>

                <p className="text-xs text-muted-text text-center">
                  Al enviar, se abrira WhatsApp con tu foto y datos para que Rebeca te prepare una
                  propuesta personalizada. Tambien puedes contactar directamente al{" "}
                  <a href="tel:+34663113447" className="text-gold hover:underline">+34 663 113 447</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ FILOSOFIA ═══════ */}
        <section id="filosofia" className="py-12 sm:py-16 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-3 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
              <div>
                <p className="text-sage font-medium tracking-widest uppercase text-xs sm:text-sm mb-3">
                  Nuestra filosofia
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-4 sm:mb-6 gold-green-title">
                  No organizamos casas.
                  <br />
                  Recuperamos la relacion
                  <br />
                  con tu hogar.
                </h2>
                <p className="text-muted-text leading-relaxed text-sm sm:text-base mb-6 sm:mb-8">
                  Creemos que tu hogar es la extension de quien eres. Cuando se desordena, algo dentro
                  de ti tambien se desordena. Nuestro trabajo no empieza con las manos, empieza con la
                  escucha. Entendemos tu hogar, tu ritmo de vida y tus necesidades para disenar una
                  recuperacion que realmente transforme tu dia a dia.
                </p>
                <div className="flex items-center gap-3 bg-secondary rounded-xl p-4">
                  <div className="text-3xl font-serif-display text-sage font-bold">+200</div>
                  <p className="text-sm text-muted-text">
                    Hogares recuperados con nuestro metodo integral
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  {
                    icon: Heart,
                    title: "Bienestar",
                    desc: "Cada intervencion busca devolver al hogar su capacidad de nutrir el bienestar emocional y fisico de quienes lo habitan.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Tranquilidad",
                    desc: "Eliminamos el ruido visual y mental que disturba la paz domestica, creando espacios donde reinar la calma.",
                  },
                  {
                    icon: Sparkles,
                    title: "Equilibrio",
                    desc: "Buscamos la armonia entre funcionalidad y estetica, entre orden y calidez, entre el espacio y quien lo habita.",
                  },
                ].map((item) => (
                  <Card key={item.title} className="service-card border-border-warm/60 bg-card shadow-sm">
                    <CardContent className="p-5 flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-dark-text text-sm mb-1">{item.title}</h3>
                        <p className="text-muted-text text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ POR QUE IMPORTA ═══════ */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="max-w-6xl mx-auto px-3 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-xs sm:text-sm mb-3">
                Por que importa
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-3 sm:mb-4 gold-green-title">
                Tu hogar influye directamente en como te sientes
              </h2>
              <p className="text-muted-text max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
                La neurociencia lo confirma: nuestro entorno fisico modela nuestro estado emocional,
                nuestra capacidad de concentracion y la calidad de nuestro descanso. Un hogar
                desordenado genera cortisol, la hormona del estres. Un espacio armonico activa la
                sensacion de seguridad y bienestar.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {[
                { value: "90%", label: "de las personas sienten mas estres en espacios desordenados" },
                { value: "23", label: "minutos al dia se pierden buscando objetos en un hogar desorganizado" },
                { value: "75%", label: "de la productividad mejora en espacios ordenados y funcionales" },
              ].map((stat) => (
                <Card key={stat.value} className="service-card border-border-warm/60 bg-card text-center py-6 sm:py-8">
                  <CardContent>
                    <p className="text-4xl md:text-5xl font-serif-display text-sage mb-3">{stat.value}</p>
                    <p className="text-muted-text text-sm leading-relaxed">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ QUIEN ES REBECA ═══════ */}
        <section className="py-12 sm:py-16 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-3 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
              <div className="order-2 md:order-1">
                <p className="text-sage font-medium tracking-widest uppercase text-xs sm:text-sm mb-3">Quien es Rebeca</p>
                <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-4 sm:mb-6 gold-green-title">
                  Detras de cada hogar recuperado, hay una persona que se siente mejor
                </h2>
                <div className="space-y-4 text-muted-text leading-relaxed">
                  <p>
                    Soy Rebeca, fundadora de Hogar en Equilibrio. Mi camino hacia esta profesion nacio
                    de una conviccion profunda: los espacios en los que vivimos determinan en gran medida
                    como nos sentimos, como descansamos y como afrontamos cada dia.
                  </p>
                  <p>
                    He dedicado anos a formarme en organizacion profesional, limpieza especializada y
                    bienestar del hogar, desarrollando un metodo propio que va mas alla de lo superficial.
                    No busco que tu casa parezca una revista: busco que se sienta como tu.
                  </p>
                  <p>
                    Cada hogar que toco es un proyecto unico. Escucho, observo y diseno una recuperacion
                    a medida, porque se que no hay dos vidas iguales, ni deberia haber dos soluciones
                    iguales.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                  {[
                    "Escucha activa y empatia",
                    "Formacion continua",
                    "Enfoque respetuoso",
                    "Metodo propio integral",
                    "Compromiso con bienestar",
                    "Conexion con gatos y plantas",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                      <span className="text-sm text-dark-text">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-sage/10 rounded-2xl -rotate-2" />
                  <img
                    src="/images/perfil.png"
                    alt="Rebeca - Fundadora de Hogar en Equilibrio"
                    className="relative rounded-2xl w-full h-auto object-cover shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ METODO ═══════ */}
        <section id="metodo" className="py-12 sm:py-16 md:py-28">
          <div className="max-w-6xl mx-auto px-3 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-xs sm:text-sm mb-3">Como trabajamos</p>
              <h2 className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-tight mb-3 sm:mb-4 gold-green-title">
                El Metodo Recuperacion Integral
              </h2>
              <p className="text-muted-text max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
                Un proceso pensado para transformar tu hogar de raiz, sin prisas, sin atajos y con un
                unico objetivo: que vuelvas a sentirte bien en casa.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { num: "01", title: "Escucha y diagnostico", desc: "Nos sentamos contigo para entender tu situacion, tus rutinas, tu ritmo de vida y lo que realmente necesitas. No hay formularios genericos: cada conversacion es unica.", img: "/images/escucha.png" },
                { num: "02", title: "Plan de recuperacion", desc: "Disenamos un plan personalizado que abarca cada rincon de tu hogar. Definimos prioridades, tiempos y expectativas reales, siempre con transparencia.", img: "/images/plan.png" },
                { num: "03", title: "Intervencion integral", desc: "Ejecutamos cada fase del plan con precision y cuidado. Desde la organizacion profunda hasta los ultimos detalles de limpieza y funcionalidad.", img: "/images/intervencion.png" },
                { num: "04", title: "Mantenimiento y evolucion", desc: "Te entregamos un hogar transformado y un plan de mantenimiento sencillo. Porque recuperar no sirve de nada si no se sabe mantener.", img: "/images/mantenimiento.png" },
              ].map((step) => (
                <Card key={step.num} className="service-card border-border-warm/60 bg-card overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img src={step.img} alt={step.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <CardContent className="p-5">
                    <span className="text-xs font-bold text-gold tracking-wider">{step.num}</span>
                    <h3 className="font-semibold text-dark-text mt-1 mb-2">{step.title}</h3>
                    <p className="text-muted-text text-sm leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ PROGRAMAS ═══════ */}
        <section className="py-20 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-sm mb-3">Programas</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-4 gold-green-title">
                Tres formas de recuperar tu hogar
              </h2>
              <p className="text-muted-text max-w-2xl mx-auto leading-relaxed">
                Cada programa esta disenado para adaptarse a diferentes necesidades, tiempos y niveles
                de transformacion. Elige el que mejor se ajuste a tu situacion.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                { badge: "Para empezar", title: "Recuperacion Express", desc: "Una intervencion focalizada en las zonas que mas afectan tu dia a dia. Ideal para quienes necesitan resultados visibles en poco tiempo sin comprometerse con un proceso completo.", features: ["Diagnostico rapido", "1-2 dias de intervencion", "Zonas clave del hogar", "Plan de mantenimiento basico"], highlight: false },
                { badge: "Recomendado", badge2: "Lo mas solicitado", title: "Recuperacion Integral", desc: "Nuestro programa estrella. Una transformacion completa de tu hogar abordando organizacion, funcionalidad, limpieza y bienestar. El hogar que mereces, disenado para ti.", features: ["Diagnostico en profundidad", "Plan personalizado", "Intervencion por fases", "Plan de mantenimiento evolutivo"], highlight: true },
                { badge: "A largo plazo", title: "Recuperacion Progresiva", desc: "Para hogares que necesitan una recuperacion gradual o para quienes prefieren ir transformando su espacio paso a paso, sin saturacion y con acompanamiento constante.", features: ["Sesiones periodicas", "Transformacion sin prisas", "Acompanamiento continuo", "Adaptacion a tu ritmo"], highlight: false },
              ].map((plan) => (
                <Card key={plan.title} className={`service-card relative overflow-hidden ${plan.highlight ? "border-sage border-2 shadow-lg scale-[1.02]" : "border-border-warm/60"} bg-card`}>
                  {plan.highlight && <div className="absolute top-0 left-0 right-0 h-1 bg-sage" />}
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-sage/10 text-sage">{plan.badge}</span>
                      {plan.badge2 && <span className="text-xs font-medium px-3 py-1 rounded-full bg-gold/10 text-gold">{plan.badge2}</span>}
                    </div>
                    <h3 className="font-serif-display text-xl text-dark-text mb-3">{plan.title}</h3>
                    <p className="text-muted-text text-sm leading-relaxed mb-6">{plan.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-dark-text">
                          <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => handleNavClick("#contacto")}
                      variant={plan.highlight ? "default" : "outline"}
                      className={`w-full rounded-full ${plan.highlight ? "bg-sage hover:bg-sage-light text-white" : "border-border-warm hover:border-sage"}`}
                    >
                      Solicitar informacion
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════ SERVICIOS ═══════ */}
        <section id="servicios" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-sm mb-3">Servicios</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-4 gold-green-title">
                Bienestar del hogar mediante orden, limpieza, armonia y funcionalidad
              </h2>
            </div>
            <Tabs defaultValue="organizacion" className="w-full">
              <TabsList className="mx-auto flex w-fit bg-secondary/50 rounded-full p-1 mb-10">
                {["Organizacion", "Limpieza", "Recuperacion", "Cuidado"].map((tab) => (
                  <TabsTrigger key={tab} value={tab.toLowerCase()} className="rounded-full px-5 py-2 text-sm data-[state=active]:bg-sage data-[state=active]:text-white data-[state=active]:shadow-sm">
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
              {[
                { value: "organizacion", items: [
                  { title: "Organizacion profesional del hogar", desc: "Reestructuracion completa de espacios para maximizar funcionalidad y bienestar." },
                  { title: "Organizacion de armarios", desc: "Sistemas inteligentes de almacenamiento que simplifican tu dia a dia." },
                  { title: "Organizacion de cocinas", desc: "Espacios culinarios optimizados para que cocinar vuelva a ser un placer." },
                  { title: "Optimizacion de espacios", desc: "Soluciones creativas para que cada rincon trabaje a tu favor." },
                  { title: "Organizacion inteligente", desc: "Sistemas sostenibles que se adaptan a tu ritmo de vida." },
                ]},
                { value: "limpieza", items: [
                  { title: "Limpieza profunda integral", desc: "Limpieza a fondo de cada rincon, devolviendo la higiene y frescura a tu hogar." },
                  { title: "Limpieza post-mudanza", desc: "Preparamos tu nuevo hogar para que sea habitable desde el primer dia." },
                  { title: "Limpieza de mantenimiento", desc: "Programas regulares para mantener tu hogar en optimas condiciones." },
                  { title: "Limpieza ecologica", desc: "Productos y tecnicas respetuosas con el medio ambiente y tu salud." },
                ]},
                { value: "recuperacion", items: [
                  { title: "Recuperacion de espacios abandonados", desc: "Devolvemos la vida a rincones olvidados de tu hogar." },
                  { title: "Recuperacion tras acumulacion", desc: "Intervencion sensible y profesional para hogares con acumulacion excesiva." },
                  { title: "Recuperacion energetica del hogar", desc: "Limpiamos y reequilibramos la energia de tu espacio vital." },
                ]},
                { value: "cuidado", items: [
                  { title: "Cuidado de gatos en el hogar", desc: "Rebeca tiene una facilidad natural y energetica con los gatos, integrando su bienestar en la recuperacion del hogar." },
                  { title: "Cuidado de plantas interior", desc: "Seleccion, ubicacion y mantenimiento de plantas que purifican y vitalizan tu espacio." },
                  { title: "Armonizacion gatos + plantas + hogar", desc: "Creamos espacios donde convivan en equilibrio tus gatos, tus plantas y tu bienestar." },
                ]},
              ].map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {tab.items.map((item) => (
                      <Card key={item.title} className="service-card border-border-warm/60 bg-card">
                        <CardContent className="p-5">
                          <h3 className="font-semibold text-dark-text mb-2 text-sm">{item.title}</h3>
                          <p className="text-muted-text text-sm leading-relaxed">{item.desc}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* ═══════ CUIDADO DE GATOS ═══════ */}
        <section id="gatos" className="py-20 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gold/10 rounded-2xl rotate-1" />
                <img src="/images/gatos.png" alt="Rebeca cuidando gatos con su metodo energetico" className="relative rounded-2xl w-full h-auto object-cover shadow-lg" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Cat className="w-5 h-5 text-gold" />
                  <p className="text-gold font-medium tracking-widest uppercase text-sm">Cuidado de Gatos</p>
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-6 gold-green-title">
                  Una conexion natural
                  <br />
                  que transforma el hogar
                </h2>
                <div className="space-y-4 text-muted-text leading-relaxed">
                  <p>
                    Rebeca tiene una facilidad natural desde siempre con los gatos: equilibrada y
                    direccional. Los gatos responden a su energia de manera unica, lo que le permite
                    integrar el bienestar felino en cada proyecto de recuperacion del hogar.
                  </p>
                  <p>
                    Cuando recuperamos un hogar, tambien cuidamos de quienes lo habitan, incluidos los
                    gatos. Rebeca aplica su metodo energetico para crear armonia entre el espacio, las
                    personas y los animales, asegurando que todos convivan en equilibrio y bienestar.
                  </p>
                  <p>
                    Desde la ubicacion de areneros y rascadores hasta la seleccion de plantas seguras
                    para gatos, cada detalle se piensa para que tu hogar sea un refugio para todos sus
                    habitantes.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                  {["Conexion energetica natural", "Espacios armonizados para gatos", "Ubicacion estrategica de elementos", "Plantas seguras y beneficiosas", "Armonia gatos + hogar", "Metodo integral adaptado"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Cat className="w-4 h-4 text-gold shrink-0" />
                      <span className="text-sm text-dark-text">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ CUIDADO DE PLANTAS ═══════ */}
        <section id="plantas" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="order-2 md:order-1">
                <div className="flex items-center gap-2 mb-4">
                  <Flower2 className="w-5 h-5 text-sage" />
                  <p className="text-sage font-medium tracking-widest uppercase text-sm">Cuidado de Plantas</p>
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-6 gold-green-title">
                  Plantas que vitalizan
                  <br />
                  tu espacio y tu energia
                </h2>
                <div className="space-y-4 text-muted-text leading-relaxed">
                  <p>
                    Rebeca posee una facilidad natural y equilibrada con las plantas desde siempre. Su
                    conexion va mas alla del cuidado basico: entiende donde necesita cada planta, que
                    luz necesita y como contribuye a la energia del hogar.
                  </p>
                  <p>
                    En cada proyecto de recuperacion del hogar, Rebeca integra plantas que purifican el
                    aire, mejoran la humedad y aportan vida a los espacios. Cada planta se selecciona
                    y ubica con intencion, utilizando el mismo metodo energetico que aplica a toda su
                    labor.
                  </p>
                  <p>
                    Las plantas no solo decoran: transforman la energia de un espacio, reducen el
                    estres y mejoran la calidad del aire que respiras. Rebeca te ensena a cuidarlas y
                    a crear un ecosistema domestico que nutre tu bienestar cada dia.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                  {["Seleccion personalizada de plantas", "Ubicacion segun luz y energia", "Plantas purificadoras de aire", "Rutinas de cuidado sencillas", "Armonia plantas + espacio", "Metodo energetico integral"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Flower2 className="w-4 h-4 text-sage shrink-0" />
                      <span className="text-sm text-dark-text">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="order-1 md:order-2 relative">
                <div className="absolute -inset-4 bg-sage/10 rounded-2xl -rotate-1" />
                <img src="/images/plantas.png" alt="Rebeca cuidando plantas con su metodo energetico" className="relative rounded-2xl w-full h-auto object-cover shadow-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════ TESTIMONIOS ═══════ */}
        <section id="testimonios" className="py-20 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-sm mb-3">Testimonios</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-4 gold-green-title">
                Lo que dicen quienes ya han recuperado su hogar
              </h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <Card className="border-border-warm/60 bg-card">
                <CardContent className="p-8 md:p-12 text-center">
                  <Quote className="w-10 h-10 text-sage/30 mx-auto mb-6" />
                  <p className="font-serif-display text-xl md:text-2xl text-dark-text leading-relaxed mb-8 italic">
                    &ldquo;Cuando Rebeca termino, me sente en el sofa y llore. No exagero. Mi casa
                    llevaba anos pidiendo ayuda y yo no sabia por donde empezar. Ahora cada rincon
                    tiene sentido, y yo por fin puedo respirar.&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-gold" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-dark-text text-sm">Marta G.</p>
                      <p className="text-muted-text text-xs">Madre de dos ninos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ═══════ FAQ ═══════ */}
        <section className="py-20 md:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-sage font-medium tracking-widest uppercase text-sm mb-3">Preguntas frecuentes</p>
              <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight gold-green-title">Resolvemos tus dudas</h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {[
                { q: "En que se diferencia Hogar en Equilibrio de una empresa de limpieza tradicional?", a: "No somos una empresa de limpieza. Somos un servicio especializado en recuperar el bienestar a traves del hogar. Nuestra intervencion abarca organizacion, funcionalidad, limpieza y mantenimiento, pero siempre con un enfoque integral y personalizado. No seguimos un protocolo generico: cada hogar recibe un diagnostico y un plan disenado a medida." },
                { q: "Cuanto tiempo tarda una recuperacion integral?", a: "Depende del tamano del hogar y del nivel de intervencion necesaria. Una Recuperacion Express puede completarse en 1-2 dias. Una Recuperacion Integral suele requerir entre 3 y 7 dias de intervencion distribuidos en fases. La Recuperacion Progresiva se adapta a tu ritmo con sesiones periodicas." },
                { q: "Tengo que estar en casa durante la intervencion?", a: "No es estrictamente necesario, pero recomendamos estar presente al menos durante la primera sesion para que podamos entender mejor tus rutinas y preferencias. Las sesiones posteriores pueden realizarse con tu ausencia si lo prefieres." },
                { q: "Que incluye el plan de mantenimiento?", a: "El plan de mantenimiento es un documento personalizado con rutinas sencillas, consejos de organizacion y un calendario de revision. Tambien ofrecemos sesiones de mantenimiento periodicas para asegurarnos de que tu hogar se mantiene en optimas condiciones." },
                { q: "Trabajais en toda Espana?", a: "Si, trabajamos en toda Espana. Para intervenciones fuera de la zona metropolitana, coordinamos los desplazamientos y ajustamos los tiempos segun la ubicacion. Contactanos para consultar disponibilidad en tu zona." },
                { q: "Cual es el precio de una recuperacion integral?", a: "Cada proyecto es unico, pero como referencia orientativa: desde 120 por sesion express, entre 200 y 450 por habitacion completa, y entre 600 y 1500 para una recuperacion integral del hogar. El diagnostico inicial es gratuito y sin compromiso." },
                { q: "Que pasa si no estoy satisfecha con el resultado?", a: "Tu satisfaccion es nuestra prioridad. Si tras la intervencion no estas satisfecha con algun aspecto, lo revisamos sin coste adicional. Ademas, el plan de mantenimiento incluye un seguimiento para asegurar que todo se mantiene segun lo acordado." },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border-warm/60 rounded-xl px-5 data-[state=open]:shadow-sm">
                  <AccordionTrigger className="text-left text-sm font-medium text-dark-text py-4 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-text text-sm leading-relaxed pb-4">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══════ CONTACTO ═══════ */}
        <section id="contacto" className="py-20 md:py-28 bg-warm-muted/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16">
              <div>
                <p className="text-sage font-medium tracking-widest uppercase text-sm mb-3">Contacto</p>
                <h2 className="font-serif-display text-3xl sm:text-4xl leading-tight mb-6 gold-green-title">
                  Cuentanos que necesita tu hogar
                </h2>
                <p className="text-muted-text leading-relaxed mb-8">
                  Cada conversacion es el primer paso hacia la recuperacion de tu hogar. Sin
                  compromiso, sin presion. Solo escucha y honestidad.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Phone, label: "Telefono", value: "+34 663 113 447" },
                    { icon: Clock, label: "Horario", value: "Lunes a viernes: 9:00 - 19:00" },
                    { icon: MapPin, label: "Zona", value: "Toda Espana" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-text">{item.label}</p>
                        <p className="text-sm font-medium text-dark-text">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="border-border-warm/60 bg-card self-start">
                <CardContent className="p-6 md:p-8">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      toast({ title: "Mensaje enviado", description: "Nos pondremos en contacto contigo pronto." });
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Nombre</label>
                      <input type="text" required className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-sage/50" placeholder="Tu nombre" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Email</label>
                      <input type="email" required className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-sage/50" placeholder="tu@email.com" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Telefono</label>
                      <input type="tel" className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-sage/50" placeholder="+34 600 000 000" />
                    </div>
                    <div>
                      <label className="text-sm text-muted-text mb-1 block">Que necesita tu hogar?</label>
                      <textarea rows={4} required className="w-full px-3 py-2.5 rounded-lg border border-border-warm bg-background text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none" placeholder="Cuentanos brevemente tu situacion..." />
                    </div>
                    <Button type="submit" className="w-full bg-sage hover:bg-sage-light text-white rounded-full py-5 text-base">
                      Enviar mensaje
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="bg-dark-text text-white/70 py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-sage-light" />
              <span className="font-serif-display text-white">Hogar en Equilibrio</span>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {navLinks.map((link) => (
                <button key={link.href} onClick={() => handleNavClick(link.href)} className="hover:text-white transition-colors">
                  {link.label}
                </button>
              ))}
            </nav>
            <p className="text-xs text-white/40 text-center md:text-right">
              &copy; {new Date().getFullYear()} Hogar en Equilibrio por Rebeca
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-sm text-white/50">
              Hecho con amor por{" "}
              <a
                href="https://tonireal.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold font-semibold transition-all"
              >
                Toni Real
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════ WHATSAPP FLOATING BUTTON - GOLD PULSING GLOW ═══════ */}
      <button
        onClick={openWhatsAppDialog}
        className="fixed bottom-6 right-6 z-[100] group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Pulsing gold ring 1 */}
        <span className="gold-pulse-ring absolute inset-0 rounded-full bg-gradient-to-r from-gold to-gold-light" />
        {/* Pulsing gold ring 2 - delayed */}
        <span className="gold-pulse-ring absolute inset-0 rounded-full bg-gradient-to-r from-gold-light to-gold" style={{ animationDelay: "1.25s" }} />
        {/* Outer ambient glow */}
        <span className="absolute -inset-3 rounded-full bg-gradient-to-r from-gold/25 to-gold-light/25 blur-lg group-hover:blur-xl group-hover:from-gold/40 group-hover:to-gold-light/40 transition-all" />
        <span className="absolute -inset-6 rounded-full bg-gradient-to-r from-gold/10 to-gold-light/10 blur-2xl" />
        {/* Main button */}
        <div className="gold-glow-button relative w-16 h-16 rounded-full bg-gradient-to-br from-gold via-gold-light to-gold flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95">
          <MessageCircle className="w-8 h-8 text-white drop-shadow-sm" />
        </div>
      </button>

      {/* ═══════ WHATSAPP BUSINESS PREMIUM DIALOG ═══════ */}
      <Dialog open={waDialogOpen} onOpenChange={setWaDialogOpen}>
        <DialogContent className="sm:max-w-md p-0 gap-0 overflow-hidden rounded-2xl border-0 shadow-2xl">
          {/* Header - gold gradient with Rebeca photo */}
          <div className="bg-gradient-to-r from-gold via-gold-light to-gold p-4 text-white">
            <DialogHeader>
              <DialogTitle className="text-white flex items-center gap-3 text-base">
                <img
                  src="/images/perfil.png"
                  alt="Rebeca - Hogar en Equilibrio"
                  className="w-11 h-11 rounded-full object-cover border-2 border-white/40 shadow-md"
                />
                <div className="text-left">
                  <p className="font-semibold text-sm">Rebeca - Hogar en Equilibrio</p>
                  <p className="text-white/70 text-xs">Bienestar y Armonia del Hogar</p>
                </div>
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Messages area */}
          <div className="h-[380px] overflow-y-auto p-4 space-y-3 bg-[#f0f0f0]">
            {waMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                {msg.from === "bot" && (
                  <img src="/images/perfil.png" alt="Rebeca" className="w-7 h-7 rounded-full object-cover mr-2 mt-1 shrink-0" />
                )}
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm ${
                  msg.from === "user"
                    ? "bg-gradient-to-r from-gold to-gold-light text-white rounded-br-sm"
                    : "bg-white text-dark-text rounded-bl-sm"
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1 text-right ${msg.from === "user" ? "text-white/60" : "text-muted-text"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {/* Service options - show only after first bot message */}
            {waMessages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {waServiceOptions.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleServiceSelect(s.label)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white text-dark-text text-xs font-medium shadow-sm hover:shadow-md hover:scale-[1.03] transition-all border border-gold/20 hover:border-gold/50"
                  >
                    <span>{s.emoji}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            <div ref={waEndRef} />
          </div>

          {/* Input area */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={waInput}
                onChange={(e) => setWaInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendWaMessage()}
                placeholder="Escribe un mensaje..."
                className="flex-1 px-4 py-2.5 rounded-full bg-gray-100 text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <button
                onClick={sendWaMessage}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-gold to-gold-light flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}