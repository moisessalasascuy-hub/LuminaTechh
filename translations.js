(() => {
    const entries = [
        ["Saltar al contenido principal", "Skip to main content", "Aller au contenu principal"],
        ["Opciones de accesibilidad", "Accessibility options", "Options d’accessibilité"],
        ["Accesibilidad:", "Accessibility:", "Accessibilité :"],
        ["Disminuir texto", "Decrease text size", "Réduire la taille du texte"],
        ["Tamaño normal", "Default text size", "Taille de texte par défaut"],
        ["Aumentar texto", "Increase text size", "Agrandir le texte"],
        ["Alto contraste", "High contrast", "Contraste élevé"],
        ["Lectura por voz", "Read aloud", "Lecture vocale"],
        ["Detener lectura", "Stop reading", "Arrêter la lecture"],
        ["Actívala y pasa el cursor, pulsa o enfoca un texto para oírlo. No lee toda la página a la vez.", "Turn it on, then hover over, click, or focus text to hear it. It does not read the whole page at once.", "Activez-la, puis survolez, cliquez ou focalisez un texte pour l’entendre. Elle ne lit pas toute la page à la fois."],
        ["Lectura activada. Pasa el cursor, pulsa o enfoca un texto para oírlo.", "Reading enabled. Hover over, click, or focus text to hear it.", "Lecture activée. Survolez, cliquez ou focalisez un texte pour l’entendre."],
        ["Lectura por voz desactivada.", "Read-aloud disabled.", "Lecture vocale désactivée."],
        ["La lectura por voz no está disponible en este navegador.", "Read-aloud is not available in this browser.", "La lecture vocale n’est pas disponible dans ce navigateur."],
        ["Tamaño del texto actualizado.", "Text size updated.", "Taille du texte mise à jour."],
        ["Tamaño del texto restablecido.", "Text size reset.", "Taille du texte réinitialisée."],
        ["Modo de alto contraste activado.", "High contrast mode enabled.", "Mode de contraste élevé activé."],
        ["Modo de alto contraste desactivado.", "High contrast mode disabled.", "Mode de contraste élevé désactivé."],
        ["Producto añadido al carrito.", "Product added to cart.", "Produit ajouté au panier."],
        ["Añadir Lumina CRM al carrito", "Add Lumina CRM to cart", "Ajouter Lumina CRM au panier"],
        ["Añadir DataShield Pro al carrito", "Add DataShield Pro to cart", "Ajouter DataShield Pro au panier"],
        ["Añadir Analytics Hub al carrito", "Add Analytics Hub to cart", "Ajouter Analytics Hub au panier"],
        ["Añadir Desarrollo Web a Medida al carrito", "Add Custom Web Development to cart", "Ajouter le développement Web sur mesure au panier"],
        ["Añadir Automatización con IA al carrito", "Add AI Automation to cart", "Ajouter l’automatisation par IA au panier"],
        ["Añadir Posicionamiento SEO al carrito", "Add SEO Positioning to cart", "Ajouter le référencement SEO au panier"],
        ["Añadir Diseño UX/UI al carrito", "Add UX/UI Design to cart", "Ajouter la conception UX/UI au panier"],
        ["Añadir Migración a la nube al carrito", "Add Cloud Migration to cart", "Ajouter la migration vers le cloud au panier"],
        ["Añadir Soporte Premium al carrito", "Add Premium Support to cart", "Ajouter l’assistance Premium au panier"],
        ["LuminaTech | Soluciones Digitales Avanzadas", "LuminaTech | Advanced Digital Solutions", "LuminaTech | Solutions numériques avancées"],
        ["LuminaTech | Base de datos", "LuminaTech | Database", "LuminaTech | Base de données"],
        ["Navegación principal", "Main navigation", "Navigation principale"],
        ["Abrir menú", "Open menu", "Ouvrir le menu"],
        ["Cerrar menú", "Close menu", "Fermer le menu"],
        ["Inicio", "Home", "Accueil"],
        ["La Empresa", "Company", "L’entreprise"],
        ["Servicios", "Services", "Services"],
        ["Desarrollo Web a Medida", "Custom Web Development", "Développement Web sur mesure"],
        ["Inteligencia Artificial", "Artificial Intelligence", "Intelligence artificielle"],
        ["Posicionamiento SEO", "SEO Positioning", "Référencement SEO"],
        ["Productos", "Products", "Produits"],
        ["Abrir carrito", "Open cart", "Ouvrir le panier"],
        ["Carrito", "Cart", "Panier"],
        ["Contacto", "Contact", "Contact"],
        ["Idioma", "Language", "Langue"],
        ["Español", "Spanish", "Espagnol"],
        ["Transformación Digital para el ", "Digital Transformation for the ", "La transformation numérique pour le "],
        ["Futuro", "Future", "futur"],
        ["Diseñamos, desarrollamos y escalamos soluciones tecnológicas de alto rendimiento para empresas que buscan liderar su sector.", "We design, develop, and scale high-performance technology solutions for companies looking to lead their sector.", "Nous concevons, développons et faisons évoluer des solutions technologiques performantes pour les entreprises qui souhaitent dominer leur secteur."],
        ["Ver servicios y precios", "View services and pricing", "Voir les services et les tarifs"],
        ["Nuestra Filosofía", "Our Philosophy", "Notre philosophie"],
        ["Resultados de LuminaTech", "LuminaTech results", "Résultats de LuminaTech"],
        ["Proyectos Entregados", "Projects Delivered", "Projets réalisés"],
        ["Satisfacción", "Satisfaction", "Satisfaction"],
        ["Soporte Técnico", "Technical Support", "Assistance technique"],
        ["Conoce LuminaTech", "Discover LuminaTech", "Découvrez LuminaTech"],
        ["Reproduce el vídeo y selecciona el idioma de la página y de los subtítulos.", "Play the video and choose the language for the page and subtitles.", "Lisez la vidéo et choisissez la langue de la page et des sous-titres."],
        ["Vídeo de LuminaTech (subtítulos en español si están disponibles)", "LuminaTech video (Spanish subtitles if available)", "Vidéo LuminaTech (sous-titres en espagnol si disponibles)"],
        ["Los subtítulos dependen de las pistas que haya publicado el canal. También puedes activarlos o cambiar su idioma desde los controles de YouTube.", "Subtitles depend on the tracks published by the channel. You can also turn them on or change their language in YouTube's controls.", "Les sous-titres dépendent des pistes publiées par la chaîne. Vous pouvez également les activer ou changer leur langue dans les commandes YouTube."],
        ["Si el reproductor no carga, abre el vídeo en YouTube (nueva pestaña).", "If the player does not load, open the video on YouTube (new tab).", "Si le lecteur ne se charge pas, ouvrez la vidéo sur YouTube (nouvel onglet)."],
        ["SERVICIOS PROFESIONALES", "PROFESSIONAL SERVICES", "SERVICES PROFESSIONNELS"],
        ["Soluciones listas para impulsar tu negocio", "Solutions ready to grow your business", "Des solutions prêtes à propulser votre entreprise"],
        ["Elige un servicio y registra un pedido de demostración.", "Choose a service and place a demo order.", "Choisissez un service et passez une commande de démonstration."],
        ["Más elegido", "Most popular", "Le plus choisi"],
        ["Una web rápida, responsive y preparada para convertir visitas en clientes.", "A fast, responsive website designed to turn visitors into customers.", "Un site rapide et adaptatif, conçu pour convertir les visiteurs en clients."],
        ["Comprar ahora", "Buy now", "Acheter maintenant"],
        ["Automatización con IA", "AI Automation", "Automatisation par IA"],
        ["Automatiza tareas repetitivas y mejora la atención con inteligencia artificial.", "Automate repetitive tasks and improve customer service with artificial intelligence.", "Automatisez les tâches répétitives et améliorez le service client grâce à l’intelligence artificielle."],
        ["Optimización técnica y de contenidos para que tus clientes te encuentren.", "Technical and content optimization to help customers find you.", "Optimisation technique et éditoriale pour aider vos clients à vous trouver."],
        ["Diseño UX/UI", "UX/UI Design", "Conception UX/UI"],
        ["Interfaces claras y atractivas que hacen que cada interacción sea sencilla.", "Clear, engaging interfaces that make every interaction easy.", "Des interfaces claires et attrayantes qui simplifient chaque interaction."],
        ["Migración a la nube", "Cloud Migration", "Migration vers le cloud"],
        ["Lleva tus sistemas a la nube con un plan seguro, ordenado y sin interrupciones.", "Move your systems to the cloud with a secure, structured plan and no disruption.", "Migrez vos systèmes vers le cloud avec un plan sécurisé, structuré et sans interruption."],
        ["Soporte Premium", "Premium Support", "Assistance Premium"],
        ["Asistencia técnica prioritaria para mantener tu negocio siempre operativo.", "Priority technical support to keep your business running.", "Une assistance technique prioritaire pour assurer le fonctionnement continu de votre activité."],
        ["Sobre LuminaTech", "About LuminaTech", "À propos de LuminaTech"],
        ["Nuestra Historia y Misión", "Our Story and Mission", "Notre histoire et notre mission"],
        ["Fundada por pioneros en el sector tecnológico, LuminaTech nació con el propósito de democratizar el acceso a la tecnología empresarial de alto nivel. Creemos que cada empresa tiene un potencial oculto que puede desbloquearse mediante el software adecuado.", "Founded by technology pioneers, LuminaTech was created to make high-end business technology accessible to all. We believe every company has untapped potential that the right software can unlock.", "Fondée par des pionniers du secteur technologique, LuminaTech a pour mission de démocratiser l’accès aux technologies d’entreprise de pointe. Nous pensons que chaque entreprise possède un potentiel inexploité que les bons logiciels peuvent révéler."],
        ["No somos solo proveedores; somos tus ", "We are more than a vendor; we are your ", "Nous ne sommes pas de simples prestataires ; nous sommes vos "],
        ["socios tecnológicos", "technology partners", "partenaires technologiques"],
        [". Nos integramos en tus procesos para entender tu negocio desde dentro.", ". We become part of your processes to understand your business from the inside.", ". Nous nous intégrons à vos processus pour comprendre votre activité de l’intérieur."],
        ["Nuestros Valores", "Our Values", "Nos valeurs"],
        ["Transparencia:", "Transparency:", "Transparence :"],
        ["Comunicación clara en cada fase del proyecto.", "Clear communication at every stage of the project.", "Une communication claire à chaque étape du projet."],
        ["Excelencia:", "Excellence:", "Excellence :"],
        ["Código limpio, escalable y seguro.", "Clean, scalable, and secure code.", "Un code propre, évolutif et sécurisé."],
        ["Innovación:", "Innovation:", "Innovation :"],
        ["Uso de frameworks de última generación.", "Use of cutting-edge frameworks.", "Utilisation de frameworks de dernière génération."],
        ["Ilustración del equipo LuminaTech", "Illustration of the LuminaTech team", "Illustration de l’équipe LuminaTech"],
        ["🏢 Equipo LuminaTech", "🏢 LuminaTech team", "🏢 Équipe LuminaTech"],
        ["Productos Destacados", "Featured Products", "Produits phares"],
        ["Soluciones \"Plug & Play\" listas para implementar en tu empresa.", "\"Plug & Play\" solutions ready to implement in your business.", "Des solutions « Plug & Play » prêtes à être déployées dans votre entreprise."],
        ["Gestiona tus clientes, automatiza correos y analiza tus ventas desde un único panel en la nube.", "Manage customers, automate emails, and analyze sales from a single cloud dashboard.", "Gérez vos clients, automatisez vos e-mails et analysez vos ventes depuis un tableau de bord cloud unique."],
        ["Añadir al carrito", "Add to cart", "Ajouter au panier"],
        ["Ver características ", "View features ", "Voir les fonctionnalités "],
        ["Sistema de copias de seguridad automatizadas y encriptadas para proteger la información de tu empresa.", "An automated, encrypted backup system to protect your business data.", "Un système de sauvegarde automatisé et chiffré pour protéger les données de votre entreprise."],
        ["Dashboard centralizado que conecta tus cuentas de Google, Meta y ERP para reportes en tiempo real.", "A centralized dashboard connecting your Google, Meta, and ERP accounts for real-time reports.", "Un tableau de bord centralisé qui relie vos comptes Google, Meta et ERP pour des rapports en temps réel."],
        ["Cerrar ventana", "Close dialog", "Fermer la fenêtre"],
        ["Innovando hoy el mañana.", "Innovating today for tomorrow.", "Innover aujourd’hui pour demain."],
        ["Legal", "Legal", "Mentions légales"],
        ["29 € / usuario al mes.", "€29 / user per month.", "29 € / utilisateur par mois."],
        ["registrada.", "recorded.", "enregistrée."],
        ["Es una demostración; no se hizo ningún cargo.", "This is a demo; no charge was made.", "Il s’agit d’une démonstration ; aucun paiement n’a été effectué."],
        ["Comprueba que LuminaTech esté abierto en", "Make sure LuminaTech is running at", "Vérifiez que LuminaTech est en cours d’exécution à"],
        ["Aviso Legal", "Legal Notice", "Mentions légales"],
        ["Privacidad", "Privacy", "Confidentialité"],
        ["Base de datos", "Database", "Base de données"],
        ["pago único", "one-time payment", "paiement unique"],
        ["/ mes", "/ month", "/ mois"],
        ["Tu carrito", "Your Cart", "Votre panier"],
        ["Tu carrito está vacío. Añade un producto para continuar.", "Your cart is empty. Add a product to continue.", "Votre panier est vide. Ajoutez un produit pour continuer."],
        ["Eliminar producto", "Remove product", "Supprimer le produit"],
        ["Eliminar producto:", "Remove product:", "Supprimer le produit :"],
        ["Total mensual", "Monthly total", "Total mensuel"],
        ["Pagar con tarjeta", "Pay by card", "Payer par carte"],
        ["Pago con tarjeta", "Card payment", "Paiement par carte"],
        ["Modo demostración. No se realizará ningún cargo real.", "Demo mode. No actual charge will be made.", "Mode démo. Aucun paiement réel ne sera effectué."],
        ["Total del pedido:", "Order total:", "Total de la commande :"],
        ["Nombre del comprador", "Buyer's name", "Nom de l’acheteur"],
        ["Nombre y apellidos", "First and last name", "Nom et prénom"],
        ["Número de tarjeta", "Card number", "Numéro de carte"],
        ["Vencimiento", "Expiry date", "Date d’expiration"],
        ["CVV", "CVV", "Cryptogramme"],
        ["Pagar", "Pay", "Payer"],
        ["Procesando pago...", "Processing payment...", "Traitement du paiement..."],
        ["Pago realizado", "Payment complete", "Paiement effectué"],
        ["Continuar comprando", "Continue shopping", "Continuer vos achats"],
        ["No se pudo registrar el pedido. Comprueba que LuminaTech esté abierto en ", "Could not record the order. Make sure LuminaTech is running at ", "Impossible d’enregistrer la commande. Vérifiez que LuminaTech est en cours d’exécution à "],
        ["Detalle:", "Details:", "Détail :"],
        ["Hablemos de tu proyecto", "Let's talk about your project", "Parlons de votre projet"],
        ["Déjanos tus datos y un consultor técnico se pondrá en contacto contigo en menos de 24 horas.", "Leave your details and a technical consultant will contact you within 24 hours.", "Laissez-nous vos coordonnées et un consultant technique vous contactera sous 24 heures."],
        ["Nombre de la empresa", "Company name", "Nom de l’entreprise"],
        ["Correo electrónico", "Email address", "Adresse e-mail"],
        ["¿En qué podemos ayudarte?", "How can we help you?", "Comment pouvons-nous vous aider ?"],
        ["Enviar Mensaje", "Send Message", "Envoyer le message"],
        ["Enviando...", "Sending...", "Envoi en cours..."],
        ["Mensaje registrado", "Message received", "Message enregistré"],
        ["Un consultor técnico se pondrá en contacto contigo en menos de 24 horas.", "A technical consultant will contact you within 24 hours.", "Un consultant technique vous contactera sous 24 heures."],
        ["Cerrar", "Close", "Fermer"],
        ["Características", "Features", "Fonctionnalités"],
        ["El CRM diseñado para empresas que odian los sistemas complejos.", "The CRM designed for businesses that hate complicated systems.", "Le CRM conçu pour les entreprises qui détestent les systèmes complexes."],
        ["Licencias desde:", "Licenses from:", "Licences à partir de :"],
        ["Gestión de embudos de ventas visuales.", "Visual sales pipeline management.", "Gestion visuelle des pipelines de vente."],
        ["Automatización de emails comerciales.", "Sales email automation.", "Automatisation des e-mails commerciaux."],
        ["Integración directa con WhatsApp Business.", "Direct integration with WhatsApp Business.", "Intégration directe avec WhatsApp Business."],
        ["La seguridad de tu empresa no es opcional. DataShield Pro cifra tus bases de datos y realiza respaldos automáticos cada hora.", "Your business security is not optional. DataShield Pro encrypts your databases and runs automatic hourly backups.", "La sécurité de votre entreprise n’est pas une option. DataShield Pro chiffre vos bases de données et effectue des sauvegardes automatiques toutes les heures."],
        ["Recuperación ante desastres garantizada en menos de 15 minutos.", "Disaster recovery guaranteed in under 15 minutes.", "Récupération après sinistre garantie en moins de 15 minutes."],
        ["Toma decisiones basadas en datos reales, no en intuiciones. Conectamos todas tus fuentes de datos en un solo panel interactivo.", "Make decisions based on real data, not guesswork. We connect all your data sources in one interactive dashboard.", "Prenez des décisions fondées sur des données réelles, pas sur l’intuition. Nous réunissons toutes vos sources de données dans un tableau de bord interactif."],
        ["Saltar a la navegación", "Skip to navigation", "Passer à la navigation"],
        ["Volver al sitio principal", "Back to main site", "Retour au site principal"],
        ["productos", "products", "produits"],
        ["contacto", "contact", "contact"],
        ["Base de datos LuminaTech", "LuminaTech Database", "Base de données LuminaTech"],
        ["Contactos, pedidos y actividad registrada.", "Contacts, orders, and recorded activity.", "Contacts, commandes et activité enregistrée."],
        ["Actualizar datos", "Refresh data", "Actualiser les données"],
        ["Importes de pedidos (demo)", "Order amounts (demo)", "Montants des commandes (démo)"],
        ["Actividad registrada", "Recorded activity", "Activité enregistrée"],
        ["Contactos", "Contacts", "Contacts"],
        ["Pedidos", "Orders", "Commandes"],
        ["Últimos eventos", "Recent events", "Derniers événements"],
        ["Contraseña del panel de administración", "Admin panel password", "Mot de passe du panneau d’administration"],
        ["No se pudo consultar la base de datos", "Could not retrieve database data", "Impossible de récupérer les données de la base"],
        ["No se pudo consultar la base de datos.", "Could not retrieve database data.", "Impossible de récupérer les données de la base."],
        ["No se pudo registrar el pedido", "Could not record the order", "Impossible d’enregistrer la commande"],
        ["No se pudo registrar el pedido.", "Could not record the order.", "Impossible d’enregistrer la commande."],
        ["No se pudo completar la operación", "Could not complete the operation", "Impossible de terminer l’opération"],
        ["El tipo de evento es obligatorio", "The event type is required", "Le type d’événement est obligatoire"],
        ["Completa todos los campos", "Complete all fields", "Veuillez remplir tous les champs"],
        ["Correo electrónico no válido", "Invalid email address", "Adresse e-mail invalide"],
        ["Escribe el nombre del comprador", "Enter the buyer's name", "Saisissez le nom de l’acheteur"],
        ["El pedido no contiene productos válidos", "The order contains no valid products", "La commande ne contient aucun produit valide"],
        ["Ruta no encontrada", "Route not found", "Route introuvable"],
        ["Error interno del servidor", "Internal server error", "Erreur interne du serveur"],
        ["Se necesita la contraseña del panel", "The admin panel password is required", "Le mot de passe du panneau d’administration est requis"],
        ["No hay registros todavía.", "There are no records yet.", "Il n’y a pas encore d’enregistrements."],
        ["No hay datos para mostrar.", "There is no data to display.", "Aucune donnée à afficher."],
        ["Comprueba que el servidor esté iniciado.", "Check that the server is running.", "Vérifiez que le serveur est démarré."],
        ["Empresa", "Company", "Entreprise"],
        ["Correo", "Email", "E-mail"],
        ["Mensaje", "Message", "Message"],
        ["Fecha", "Date", "Date"],
        ["Compra", "Purchase", "Achat"],
        ["Total", "Total", "Total"],
        ["Iniciales del comprador", "Buyer's initials", "Initiales de l’acheteur"],
        ["Estado del pago", "Payment status", "État du paiement"],
        ["Tipo", "Type", "Type"],
        ["Detalles", "Details", "Détails"],
        ["Eventos registrados", "Recorded events", "Événements enregistrés"],
        ["Pago realizado (demo)", "Payment completed (demo)", "Paiement effectué (démo)"],
        ["Contraseña", "Password", "Mot de passe"],
        ["Base de datos", "Database", "Base de données"]
    ];
    const translations = Object.fromEntries(entries.map(([es, en, fr]) => [es.trim(), { es: es.trim(), en: en.trim(), fr: fr.trim() }]));
    const reverse = Object.fromEntries(entries.flatMap(([es, en, fr]) => [[en.trim(), es.trim()], [fr.trim(), es.trim()]]));
    const supported = new Set(["es", "en", "fr"]);
    const sourceTitle = document.title;

    function translateText(value, language) {
        const leading = value.match(/^\s*/)[0];
        const trailing = value.match(/\s*$/)[0];
        const phrase = value.trim();
        if (!phrase) return value;
        const original = reverse[phrase] || phrase;
        const translated = translations[original];
        return translated ? `${leading}${translated[language]}${trailing}` : value;
    }

    function translateTree(root, language) {
        if (root.nodeType === Node.TEXT_NODE) {
            root.nodeValue = translateText(root.nodeValue, language);
            return;
        }
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) node.nodeValue = translateText(node.nodeValue, language);
        const elements = root.nodeType === Node.ELEMENT_NODE ? [root, ...root.querySelectorAll("*")] : [...root.querySelectorAll("*")];
        elements.forEach(element => {
            ["aria-label", "placeholder", "title", "alt"].forEach(attribute => {
                if (element.hasAttribute(attribute)) element.setAttribute(attribute, translateText(element.getAttribute(attribute), language));
            });
        });
    }

    function setLanguage(language) {
        if (!supported.has(language)) return;
        document.documentElement.lang = language;
        translateTree(document.body, language);
        document.title = translateText(sourceTitle, language);
        const languageSelect = document.getElementById("language-selector");
        if (languageSelect) languageSelect.value = language;
        const iframe = document.getElementById("youtube-video");
        if (iframe) {
            const videoTitle = {
                es: "Vídeo de LuminaTech (subtítulos en español si están disponibles)",
                en: "LuminaTech video (English subtitles if available)",
                fr: "Vidéo LuminaTech (sous-titres en français si disponibles)"
            };
            const url = new URL(iframe.src);
            if (url.searchParams.get("hl") !== language || url.searchParams.get("cc_lang_pref") !== language) {
                url.searchParams.set("hl", language);
                url.searchParams.set("cc_lang_pref", language);
                iframe.src = url.toString();
            }
            iframe.lang = language;
            iframe.title = videoTitle[language];
        }
        try {
            localStorage.setItem("luminatech-language", language);
        } catch (error) {
            console.warn("No se pudo guardar la preferencia de idioma.", error);
        }
    }

    window.LuminaI18n = { setLanguage, translateText };
    const initialLanguage = (() => {
        try {
            const saved = localStorage.getItem("luminatech-language");
            return supported.has(saved) ? saved : "es";
        } catch (error) {
            return "es";
        }
    })();
    setLanguage(initialLanguage);
    document.addEventListener("change", event => {
        if (event.target.id === "language-selector") setLanguage(event.target.value);
    });
    new MutationObserver(records => records.forEach(record => {
        record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
                translateTree(node, document.documentElement.lang);
            }
        });
    })).observe(document.body, { childList: true, subtree: true });
})();
