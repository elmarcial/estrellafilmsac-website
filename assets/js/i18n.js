/* Bilingual EN / ES dictionary + language switching.
   Any element with data-i18n="key" gets its text replaced.
   data-i18n-attr="placeholder:key" (comma separated) translates attributes.
   Language persists in localStorage ("efac-lang"). */
(function () {
  "use strict";
  var KEY = "efac-lang";
  var dict = {
    en: {
      "meta.home.title": "Estrella Films AC | Alejandro Garcia Photography — Atlantic City & South Jersey",
      "meta.home.desc": "Estrella Films AC — Alejandro Garcia. Photo, film and live streaming for quinceañeras, weddings, couples and portraits in Atlantic City & South Jersey.",
      "meta.about.title": "About | Estrella Films AC — Alejandro Garcia",
      "meta.about.desc": "Meet Alejandro Garcia, founder of Estrella Films AC: photo, film and live streaming in Atlantic City & South Jersey.",
      "meta.portfolio.title": "Portfolio | Estrella Films AC — Alejandro Garcia",
      "meta.portfolio.desc": "Portfolio of Estrella Films AC: quinceañeras, weddings, couples and portraits photographed by Alejandro Garcia.",
      "meta.404.title": "Page Not Found | Estrella Films AC",
      "skip": "Skip to content",
      "nav.home": "Home",
      "nav.portfolio": "Portfolio",
      "nav.services": "Services",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.book": "Book",
      "nav.menu": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",

      "hero.kicker": "Estrella Films AC",
      "hero.title1": "Estrella",
      "hero.title2": "Films AC",
      "hero.sub": "Alejandro Garcia · Photo, Film & Live Streaming",
      "hero.loc": "Atlantic City & South Jersey",
      "hero.cta1": "View Portfolio",
      "hero.cta2": "Book a Session",

      "exp.eyebrow": "Services",
      "exp.title": "Signature Experiences",
      "exp.lead": "From a quinceañera's dream session to a wedding day, every story is photographed and filmed with care for light, detail and emotion.",
      "exp.quince": "Quinceañeras / XV Años",
      "exp.weddings": "Weddings",
      "exp.couples": "Couples & Engagements",
      "exp.portraits": "Portraits & Beauty",
      "exp.film": "Film & Cinema",
      "exp.live": "Live Streaming",
      "exp.view": "View Gallery",
      "exp.inquire": "Inquire",

      "gallery.eyebrow": "Portfolio",
      "gallery.title": "Selected Works",
      "gallery.lead": "A curated selection of recent sessions.",
      "filter.all": "All",
      "filter.quinceaneras": "Quinceañeras",
      "filter.weddings": "Weddings",
      "filter.couples": "Couples",
      "filter.portraits": "Portraits",
      "gallery.full": "View Full Portfolio",

      "lb.close": "Close",
      "lb.prev": "Previous image",
      "lb.next": "Next image",

      "steps.eyebrow": "The Process",
      "steps.title": "How It Works",
      "steps.1.t": "Inquiry",
      "steps.1.d": "Tell us about your event, date and vision through the inquiry form or social media.",
      "steps.2.t": "Creative Direction",
      "steps.2.d": "Together we plan the looks, locations, outfits and the photo, film or live streaming coverage you need.",
      "steps.3.t": "Production Day",
      "steps.3.d": "We guide every pose and moment so you can relax and enjoy the day.",
      "steps.4.t": "Curated Delivery",
      "steps.4.d": "Your images and video are carefully edited and delivered, ready to keep and share.",

      "about.eyebrow": "About",
      "about.title": "About Alejandro",
      "about.p1": "Alejandro Garcia is the founder of Estrella Films AC, a photo, film and live streaming studio serving Atlantic City & South Jersey.",
      "about.p2": "His work celebrates life's milestones — quinceañeras, weddings, engagements and portraits — with an editorial eye for light, color and emotion.",
      "about.sign": "— Alejandro Garcia",
      "about.more": "More About Us",

      "inq.eyebrow": "Contact",
      "inq.title": "Inquire / Book Your Date",
      "inq.lead": "Share a few details about your celebration and we will get back to you to plan your session.",
      "inq.phone": "Phone / WhatsApp",
      "inq.email": "Email",
      "inq.location": "Location",
      "inq.location.v": "Atlantic City & South Jersey",
      "inq.follow": "Follow",
      "ph.phone": "[Add Phone / WhatsApp]",
      "ph.email": "[Add Email]",

      "form.name": "Name",
      "form.email": "Email",
      "form.phone": "Phone / WhatsApp",
      "form.type": "Event Type",
      "form.type.ph": "Select an event type",
      "form.type.quince": "Quinceañera / XV Años",
      "form.type.wedding": "Wedding",
      "form.type.couples": "Couples / Engagement",
      "form.type.portrait": "Portrait / Beauty",
      "form.type.film": "Film / Video",
      "form.type.live": "Live Streaming",
      "form.type.other": "Other",
      "form.date": "Event Date",
      "form.location": "Location",
      "form.notes": "Vision / Notes",
      "form.notes.ph": "Tell us about your ideas, locations and style…",
      "form.submit": "Send Inquiry",
      "form.required": "Required",
      "form.err.name": "Please enter your name.",
      "form.err.email": "Please enter a valid email address.",
      "form.err.type": "Please select an event type.",
      "form.success": "Thank you! Your inquiry has been prepared. This form is not yet connected to an inbox — please reach us on Instagram or Facebook in the meantime.",

      "cta.title": "Let’s Create Something Timeless",
      "cta.text": "Reserve your date for photo, film or live streaming coverage.",
      "cta.btn": "Book a Session",

      "footer.tag": "Photo, Film & Live Streaming · Atlantic City & South Jersey",
      "footer.nav": "Explore",
      "footer.contact": "Contact",
      "footer.follow": "Follow",
      "footer.copy": "© 2027 Estrella Films AC. All rights reserved.",
      "footer.founder": "Alejandro Garcia · Founder",

      "aboutpage.eyebrow": "Estrella Films AC",
      "aboutpage.title": "About",
      "aboutpage.p1": "I’m an editorial photographer and filmmaker based in Atlantic City & South Jersey, and the founder of Estrella Films AC.",
      "aboutpage.p2": "Estrella Films AC offers photo, film and live streaming services for the moments families want to remember forever — quinceañeras, weddings, engagements, portraits and special celebrations.",
      "aboutpage.p3": "Every session is planned around the person in front of the camera: the dress, the light, the location and the details that make the day their own. The goal is imagery that feels timeless and true to the story.",
      "aboutpage.p4": "From dramatic outdoor quinceañera sessions with horses, smoke and golden-hour light to quiet, intimate wedding moments, I love creating images with a cinematic, fine-art feel.",
      "aboutpage.contact": "Contact Us",
      "aboutpage.caption": "Alejandro Garcia · Estrella Films AC",
      "caps.eyebrow": "What We Do",
      "caps.title": "Photo · Film · Live Streaming",
      "caps.1.t": "Photo",
      "caps.1.d": "Editorial photography for quinceañeras, weddings, couples, portraits and studio sessions.",
      "caps.2.t": "Film",
      "caps.2.d": "Cinematic video that captures the movement, sound and emotion of your celebration.",
      "caps.3.t": "Live Streaming",
      "caps.3.d": "Live streaming so family and friends who cannot attend can share the moment from anywhere.",

      "port.eyebrow": "Portfolio",
      "port.title": "Portfolio",
      "port.lead": "Quinceañeras, weddings, couples and portraits — a collection of stories told through light.",
      "port.1.t": "Quinceañeras / XV Años",
      "port.1.d": "A quinceañera is a once-in-a-lifetime celebration. Our sessions are designed around each young woman’s style — elegant ball gowns, tiaras, studio lighting, outdoor locations and dramatic concepts with horses, smoke and golden-hour skies.",
      "port.2.t": "Weddings",
      "port.2.d": "From the quiet moments of getting ready to the ceremony, the first look and the celebration, we document wedding days with a timeless, editorial approach — in every season.",
      "port.3.t": "Couples & Engagements",
      "port.3.d": "Relaxed, natural portraits for couples and engagements, on location or in the studio, that capture the connection between two people.",
      "port.4.t": "Portraits & Beauty",
      "port.4.d": "Beauty, fashion and studio portraiture, including traditional and cultural looks, with careful attention to light, pose and expression.",
      "port.view": "See Gallery",
      "port.gallery.title": "Full Gallery",

      "nf.title": "404",
      "nf.text": "The page you are looking for could not be found.",
      "nf.btn": "Back to Home"
    },
    es: {
      "meta.home.title": "Estrella Films AC | Fotografía de Alejandro Garcia — Atlantic City y South Jersey",
      "meta.home.desc": "Estrella Films AC — Alejandro Garcia. Foto, cine y transmisión en vivo para quinceañeras, bodas, parejas y retratos en Atlantic City y South Jersey.",
      "meta.about.title": "Nosotros | Estrella Films AC — Alejandro Garcia",
      "meta.about.desc": "Conoce a Alejandro Garcia, fundador de Estrella Films AC: foto, cine y transmisión en vivo en Atlantic City y South Jersey.",
      "meta.portfolio.title": "Portafolio | Estrella Films AC — Alejandro Garcia",
      "meta.portfolio.desc": "Portafolio de Estrella Films AC: quinceañeras, bodas, parejas y retratos fotografiados por Alejandro Garcia.",
      "meta.404.title": "Página no encontrada | Estrella Films AC",
      "skip": "Saltar al contenido",
      "nav.home": "Inicio",
      "nav.portfolio": "Portafolio",
      "nav.services": "Servicios",
      "nav.about": "Nosotros",
      "nav.contact": "Contacto",
      "nav.book": "Reservar",
      "nav.menu": "Abrir menú",
      "nav.close": "Cerrar menú",
      "lang.label": "Idioma",

      "hero.kicker": "Estrella Films AC",
      "hero.title1": "Estrella",
      "hero.title2": "Films AC",
      "hero.sub": "Alejandro Garcia · Foto, Cine y Transmisión en Vivo",
      "hero.loc": "Atlantic City y South Jersey",
      "hero.cta1": "Ver Portafolio",
      "hero.cta2": "Reservar una Sesión",

      "exp.eyebrow": "Servicios",
      "exp.title": "Experiencias Especiales",
      "exp.lead": "Desde la sesión soñada de una quinceañera hasta el día de una boda, cada historia se fotografía y se filma cuidando la luz, el detalle y la emoción.",
      "exp.quince": "Quinceañeras / XV Años",
      "exp.weddings": "Bodas",
      "exp.couples": "Parejas y Compromisos",
      "exp.portraits": "Retratos y Belleza",
      "exp.film": "Cine y Video",
      "exp.live": "Transmisión en Vivo",
      "exp.view": "Ver Galería",
      "exp.inquire": "Consultar",

      "gallery.eyebrow": "Portafolio",
      "gallery.title": "Trabajos Selectos",
      "gallery.lead": "Una selección de sesiones recientes.",
      "filter.all": "Todas",
      "filter.quinceaneras": "Quinceañeras",
      "filter.weddings": "Bodas",
      "filter.couples": "Parejas",
      "filter.portraits": "Retratos",
      "gallery.full": "Ver Portafolio Completo",

      "lb.close": "Cerrar",
      "lb.prev": "Imagen anterior",
      "lb.next": "Imagen siguiente",

      "steps.eyebrow": "El Proceso",
      "steps.title": "Cómo Trabajamos",
      "steps.1.t": "Consulta",
      "steps.1.d": "Cuéntanos sobre tu evento, la fecha y tu visión a través del formulario o de nuestras redes sociales.",
      "steps.2.t": "Dirección Creativa",
      "steps.2.d": "Juntos planeamos los estilos, locaciones, vestuarios y la cobertura de foto, cine o transmisión en vivo que necesitas.",
      "steps.3.t": "Día de Producción",
      "steps.3.d": "Guiamos cada pose y cada momento para que puedas relajarte y disfrutar el día.",
      "steps.4.t": "Entrega Cuidadosa",
      "steps.4.d": "Tus imágenes y videos se editan con cuidado y se entregan listos para conservar y compartir.",

      "about.eyebrow": "Nosotros",
      "about.title": "Sobre Alejandro",
      "about.p1": "Alejandro Garcia es el fundador de Estrella Films AC, un estudio de fotografía, cine y transmisión en vivo que atiende a Atlantic City y South Jersey.",
      "about.p2": "Su trabajo celebra los grandes momentos de la vida — quinceañeras, bodas, compromisos y retratos — con una mirada editorial hacia la luz, el color y la emoción.",
      "about.sign": "— Alejandro Garcia",
      "about.more": "Conoce Más",

      "inq.eyebrow": "Contacto",
      "inq.title": "Consulta / Reserva tu Fecha",
      "inq.lead": "Comparte algunos detalles sobre tu celebración y nos pondremos en contacto contigo para planear tu sesión.",
      "inq.phone": "Teléfono / WhatsApp",
      "inq.email": "Correo",
      "inq.location": "Ubicación",
      "inq.location.v": "Atlantic City y South Jersey",
      "inq.follow": "Síguenos",
      "ph.phone": "[Agregar teléfono / WhatsApp]",
      "ph.email": "[Agregar correo]",

      "form.name": "Nombre",
      "form.email": "Correo electrónico",
      "form.phone": "Teléfono / WhatsApp",
      "form.type": "Tipo de evento",
      "form.type.ph": "Selecciona un tipo de evento",
      "form.type.quince": "Quinceañera / XV Años",
      "form.type.wedding": "Boda",
      "form.type.couples": "Pareja / Compromiso",
      "form.type.portrait": "Retrato / Belleza",
      "form.type.film": "Cine / Video",
      "form.type.live": "Transmisión en vivo",
      "form.type.other": "Otro",
      "form.date": "Fecha del evento",
      "form.location": "Lugar",
      "form.notes": "Visión / Notas",
      "form.notes.ph": "Cuéntanos tus ideas, locaciones y estilo…",
      "form.submit": "Enviar Consulta",
      "form.required": "Obligatorio",
      "form.err.name": "Por favor escribe tu nombre.",
      "form.err.email": "Por favor escribe un correo electrónico válido.",
      "form.err.type": "Por favor selecciona un tipo de evento.",
      "form.success": "¡Gracias! Tu consulta está lista. Este formulario aún no está conectado a un buzón; mientras tanto, escríbenos por Instagram o Facebook.",

      "cta.title": "Creemos Algo Atemporal",
      "cta.text": "Reserva tu fecha para cobertura de foto, cine o transmisión en vivo.",
      "cta.btn": "Reservar una Sesión",

      "footer.tag": "Foto, Cine y Transmisión en Vivo · Atlantic City y South Jersey",
      "footer.nav": "Explora",
      "footer.contact": "Contacto",
      "footer.follow": "Síguenos",
      "footer.copy": "© 2027 Estrella Films AC. Todos los derechos reservados.",
      "footer.founder": "Alejandro Garcia · Fundador",

      "aboutpage.eyebrow": "Estrella Films AC",
      "aboutpage.title": "Nosotros",
      "aboutpage.p1": "Soy fotógrafo y cineasta editorial radicado en Atlantic City y South Jersey, y fundador de Estrella Films AC.",
      "aboutpage.p2": "Estrella Films AC ofrece servicios de fotografía, cine y transmisión en vivo para los momentos que las familias quieren recordar para siempre: quinceañeras, bodas, compromisos, retratos y celebraciones especiales.",
      "aboutpage.p3": "Cada sesión se planea alrededor de la persona frente a la cámara: el vestido, la luz, la locación y los detalles que hacen único ese día. El objetivo son imágenes atemporales y fieles a la historia.",
      "aboutpage.p4": "Desde sesiones dramáticas de quinceañera al aire libre con caballos, humo y luz dorada hasta los momentos íntimos de una boda, me encanta crear imágenes con un estilo cinematográfico y de bellas artes.",
      "aboutpage.contact": "Contáctanos",
      "aboutpage.caption": "Alejandro Garcia · Estrella Films AC",
      "caps.eyebrow": "Lo Que Hacemos",
      "caps.title": "Foto · Cine · Transmisión en Vivo",
      "caps.1.t": "Foto",
      "caps.1.d": "Fotografía editorial para quinceañeras, bodas, parejas, retratos y sesiones de estudio.",
      "caps.2.t": "Cine",
      "caps.2.d": "Video cinematográfico que captura el movimiento, el sonido y la emoción de tu celebración.",
      "caps.3.t": "Transmisión en Vivo",
      "caps.3.d": "Transmisión en vivo para que familiares y amigos que no pueden asistir compartan el momento desde cualquier lugar.",

      "port.eyebrow": "Portafolio",
      "port.title": "Portafolio",
      "port.lead": "Quinceañeras, bodas, parejas y retratos: una colección de historias contadas a través de la luz.",
      "port.1.t": "Quinceañeras / XV Años",
      "port.1.d": "Una quinceañera es una celebración única en la vida. Nuestras sesiones se diseñan alrededor del estilo de cada joven: elegantes vestidos de gala, coronas, iluminación de estudio, locaciones al aire libre y conceptos dramáticos con caballos, humo y cielos dorados.",
      "port.2.t": "Bodas",
      "port.2.d": "Desde los momentos tranquilos de la preparación hasta la ceremonia, el primer vistazo y la celebración, documentamos las bodas con un enfoque atemporal y editorial, en todas las estaciones.",
      "port.3.t": "Parejas y Compromisos",
      "port.3.d": "Retratos naturales y relajados para parejas y compromisos, en locación o en estudio, que capturan la conexión entre dos personas.",
      "port.4.t": "Retratos y Belleza",
      "port.4.d": "Retratos de belleza, moda y estudio, incluyendo estilos tradicionales y culturales, con cuidadosa atención a la luz, la pose y la expresión.",
      "port.view": "Ver Galería",
      "port.gallery.title": "Galería Completa",

      "nf.title": "404",
      "nf.text": "No pudimos encontrar la página que buscas.",
      "nf.btn": "Volver al Inicio"
    }
  };

  // Image alt text (data-i18n-alt="key")
  var alts = {
    en: {
      "alt.logo.ag": "Alejandro Garcia Photography",
      "alt.logo.gold": "Estrella Films AC Photography logo",
      "alt.hero": "Silhouette of a quinceañera in a dramatic scene with flames and golden smoke",
      "quince-sunset-15-balloons": "Quinceañera in a turquoise gown holding silver 15 balloons at sunset",
      "quince-horse-red-gown": "Quinceañera in a red gown riding a horse draped in red",
      "quince-blue-gown-modern-architecture": "Quinceañera in a blue and gold gown in front of modern architecture",
      "quince-charro-black-red-dress": "Quinceañera in a black and red charro-style dress and sombrero",
      "quince-red-gown-forest": "Quinceañera in a red gown standing in a forest",
      "quince-blue-gown-stone-ruins": "Quinceañera in a blue gown beside stone ruins",
      "quince-horse-blue-gold-gown": "Quinceañera in a blue and gold gown seated on a horse",
      "quince-lilac-gown-by-tree": "Quinceañera in a lilac gown with a long train beside a tree",
      "quince-blue-gown-garden-deer": "Quinceañera in a blue gown under a garden arbor with a deer nearby",
      "quince-blue-gown-sunset-dock": "Quinceañera in a blue gown spread across a dock at sunset",
      "quince-pink-gown-orange-smoke": "Quinceañera in a pink gown surrounded by orange smoke",
      "quince-red-gown-colored-smoke": "Quinceañera in a red gown with purple and red smoke",
      "wedding-bride-getting-ready": "Bride in a robe getting ready before the wedding",
      "wedding-rings": "Wedding bands reflected on a dark surface",
      "wedding-bride-and-dress-window": "Bride looking at her wedding dress hanging by a window",
      "wedding-couple-night-fountain": "Bride and groom at night beside a fountain",
      "wedding-ceremony-aisle": "Wedding ceremony seen down the aisle",
      "wedding-couple-sunset-bridge": "Bride and groom on a bridge at sunset",
      "wedding-pink-gown-smoke": "Bride in a pink gown surrounded by warm smoke",
      "wedding-couple-winter-snow": "Bride and groom embracing in the snow",
      "wedding-couple-flowing-veil": "Groom dipping the bride as her veil flows in the wind",
      "couples-lakeside-sunset": "Couple standing by a lake at dusk",
      "couples-lakeside-portrait": "Couple posing together by a lake",
      "couples-formal-portrait": "Couple in formal attire posing in a garden",
      "couples-bride-groom-forest": "Bride and groom in a forest with the bride's long train",
      "couples-classic-car": "Couple posing with a classic black car",
      "couples-studio-portrait": "Couple portrait in the studio",
      "portrait-studio-ball-gown": "Studio portrait of a young woman in a ball gown holding roses",
      "portrait-beauty-black-and-white": "Black and white beauty portrait",
      "portrait-traditional-red-gold": "Portrait in a traditional red and gold dress with an ornate headdress",
      "portrait-beauty-blue-sky": "Beauty portrait against a blue sky",
      "portrait-blue-peacock-gown": "Portrait of a young woman in a blue peacock-feather gown",
      "portrait-beauty-closeup": "Beauty close-up portrait",
      "portrait-ballerina": "Ballerina in a white tutu in a studio pose"
    },
    es: {
      "alt.logo.ag": "Alejandro Garcia Fotografía",
      "alt.logo.gold": "Logotipo de Estrella Films AC Photography",
      "alt.hero": "Silueta de una quinceañera en una escena dramática con llamas y humo dorado",
      "quince-sunset-15-balloons": "Quinceañera con vestido turquesa sosteniendo globos plateados de 15 al atardecer",
      "quince-horse-red-gown": "Quinceañera con vestido rojo montando un caballo cubierto de rojo",
      "quince-blue-gown-modern-architecture": "Quinceañera con vestido azul y dorado frente a una arquitectura moderna",
      "quince-charro-black-red-dress": "Quinceañera con vestido estilo charro negro y rojo y sombrero",
      "quince-red-gown-forest": "Quinceañera con vestido rojo de pie en un bosque",
      "quince-blue-gown-stone-ruins": "Quinceañera con vestido azul junto a ruinas de piedra",
      "quince-horse-blue-gold-gown": "Quinceañera con vestido azul y dorado sentada sobre un caballo",
      "quince-lilac-gown-by-tree": "Quinceañera con vestido lila y larga cola junto a un árbol",
      "quince-blue-gown-garden-deer": "Quinceañera con vestido azul bajo un arco de jardín con un venado cerca",
      "quince-blue-gown-sunset-dock": "Quinceañera con vestido azul extendido sobre un muelle al atardecer",
      "quince-pink-gown-orange-smoke": "Quinceañera con vestido rosa rodeada de humo naranja",
      "quince-red-gown-colored-smoke": "Quinceañera con vestido rojo con humo morado y rojo",
      "wedding-bride-getting-ready": "Novia en bata preparándose antes de la boda",
      "wedding-rings": "Argollas de boda reflejadas sobre una superficie oscura",
      "wedding-bride-and-dress-window": "Novia mirando su vestido de novia colgado junto a una ventana",
      "wedding-couple-night-fountain": "Novios de noche junto a una fuente",
      "wedding-ceremony-aisle": "Ceremonia de boda vista desde el pasillo",
      "wedding-couple-sunset-bridge": "Novios en un puente al atardecer",
      "wedding-pink-gown-smoke": "Novia con vestido rosa rodeada de humo cálido",
      "wedding-couple-winter-snow": "Novios abrazados en la nieve",
      "wedding-couple-flowing-veil": "Novio inclinando a la novia mientras su velo vuela con el viento",
      "couples-lakeside-sunset": "Pareja junto a un lago al anochecer",
      "couples-lakeside-portrait": "Pareja posando junta junto a un lago",
      "couples-formal-portrait": "Pareja con ropa formal posando en un jardín",
      "couples-bride-groom-forest": "Novios en un bosque con la larga cola del vestido de la novia",
      "couples-classic-car": "Pareja posando con un auto clásico negro",
      "couples-studio-portrait": "Retrato de pareja en el estudio",
      "portrait-studio-ball-gown": "Retrato de estudio de una joven con vestido de gala sosteniendo rosas",
      "portrait-beauty-black-and-white": "Retrato de belleza en blanco y negro",
      "portrait-traditional-red-gold": "Retrato con vestido tradicional rojo y dorado y tocado ornamental",
      "portrait-beauty-blue-sky": "Retrato de belleza contra un cielo azul",
      "portrait-blue-peacock-gown": "Retrato de una joven con vestido azul de plumas de pavo real",
      "portrait-beauty-closeup": "Retrato de belleza en primer plano",
      "portrait-ballerina": "Bailarina con tutú blanco en una pose de estudio"
    }
  };

  var current = "en";
  function read() {
    try { var v = localStorage.getItem(KEY); if (v === "es" || v === "en") return v; } catch (e) {}
    var n = (navigator.language || "").toLowerCase();
    return n.indexOf("es") === 0 ? "es" : "en";
  }
  function t(key) {
    var d = dict[current] || dict.en;
    return (key in d) ? d[key] : (dict.en[key] !== undefined ? dict.en[key] : key);
  }
  function alt(key) {
    var d = alts[current] || alts.en;
    return (key in d) ? d[key] : alts.en[key];
  }
  function apply(lang) {
    current = (lang === "es") ? "es" : "en";
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        var p = pair.split(":"); if (p.length !== 2) return;
        el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var a = alt(el.getAttribute("data-i18n-alt"));
      if (a) el.setAttribute("alt", a);
    });
    var page = document.body.getAttribute("data-page");
    if (page) {
      var tk = "meta." + page + ".title"; if (dict.en[tk]) document.title = t(tk);
      var md = document.querySelector('meta[name="description"]');
      var dk = "meta." + page + ".desc"; if (md && dict.en[dk]) md.setAttribute("content", t(dk));
    }
    document.querySelectorAll(".lang-toggle button[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === current ? "true" : "false");
    });
    var mt = document.querySelector(".menu-toggle");
    if (mt) mt.setAttribute("aria-label", t(mt.getAttribute("aria-expanded") === "true" ? "nav.close" : "nav.menu"));
    document.dispatchEvent(new CustomEvent("languagechange:efac", { detail: { lang: current } }));
  }
  function set(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang-toggle button[data-lang]");
    if (b) set(b.getAttribute("data-lang"));
  });
  window.EFACi18n = { t: t, alt: alt, get lang() { return current; }, set: set, apply: apply };
  apply(read());
})();
