export type Challenge = { text: string; options: string[]; correct: number; explanation: string; kind?: "support" | "report" };

export const worlds = [
  { name: "Aurora Empática", topic: "Amabilidad digital", subtitle: "Un corazón puede cambiarlo todo.", label: "Empatía", icon: "heart" },
  { name: "Umbral de Contención", topic: "Información personal", subtitle: "Tu información merece un escudo.", label: "Privacidad", icon: "shield" },
  { name: "Espejo de Veracidad", topic: "Engaños en Internet", subtitle: "No todo es lo que parece.", label: "Veracidad", icon: "eye" },
  { name: "Torre Criptográfica", topic: "Contraseñas seguras", subtitle: "El último paso para proteger tu secreto.", label: "Seguridad", icon: "key" },
] as const;

export const challenges: Challenge[][] = [
  [
    { text: "Luna está triste: se burlaron de su dibujo en un chat. ¿Cómo puedes acompañarla?", options: ["Dar un corazón", "Denunciar"], correct: 0, kind: "support", explanation: "Mostrar apoyo ayuda. Escúchala y recuérdale que no está sola; puede pedir ayuda a un adulto de confianza." },
    { text: "Darkz está insultando a otro jugador y publicando mensajes para humillarlo. ¿Qué haces?", options: ["Dar un corazón", "Denunciar"], correct: 1, kind: "report", explanation: "Denuncia el ciberacoso, no lo compartas ni respondas con insultos. Guarda evidencia y pide ayuda a un adulto." },
    { text: "Sol no quiere volver a jugar porque un grupo la excluyó. ¿Cómo le muestras apoyo?", options: ["Dar un corazón", "Denunciar"], correct: 0, kind: "support", explanation: "Un gesto amable y una invitación a participar hacen la diferencia. Trata a los demás con respeto." },
    { text: "Darkz amenaza con compartir una foto vergonzosa de tu amiga. ¿Qué acción la protege?", options: ["Dar un corazón", "Denunciar"], correct: 1, kind: "report", explanation: "Denuncia la amenaza, bloquea al acosador y avisa a un adulto. Nunca difundas esa foto." },
  ],
  [
    { text: "Un desconocido te pide la dirección de tu casa. ¿Con quién puedes hablar de esta solicitud?", options: ["Padres", "Amigos", "Desconocidos"], correct: 0, explanation: "No envíes tu dirección al desconocido. Cuéntaselo a tus padres o a un adulto de confianza." },
    { text: "Tu amigo autorizó compartir su video de baile solo con su grupo. ¿Con quién lo compartes?", options: ["Padres", "Amigos", "Desconocidos"], correct: 1, explanation: "Respeta su permiso: únicamente con los amigos del grupo autorizado, nunca en público." },
    { text: "Una página te pide tu teléfono y tu escuela para regalarte un juego. ¿A quién pides ayuda antes de hacer algo?", options: ["Padres", "Amigos", "Desconocidos"], correct: 0, explanation: "Pide ayuda a un adulto de confianza y no completes el formulario. Son datos personales." },
    { text: "Necesitas revisar quién puede ver tus fotos y tu ubicación. ¿Con quién conviene hacerlo?", options: ["Padres", "Amigos", "Desconocidos"], correct: 0, explanation: "Revisa la privacidad con tus padres o un adulto de confianza. Desactiva la ubicación y pide permiso antes de publicar fotos de otras personas." },
  ],
  [
    { text: "Una persona desconocida te envía una solicitud de amistad. ¿Qué haces?", options: ["Aceptar inmediatamente", "Aceptar y revisar después", "Rechazar y proteger mis datos"], correct: 2, explanation: "No aceptes a personas que no conoces. Un perfil atractivo no demuestra que sea real." },
    { text: "Un mensaje dice ser del soporte y te pide tu contraseña. ¿Qué haces?", options: ["Enviar mi contraseña", "No compartirla y denunciar", "Enviar solo la mitad"], correct: 1, explanation: "El soporte legítimo no necesita tu contraseña. No la compartas y revisa el servicio por su sitio oficial." },
    { text: "¡Ganaste un teléfono! Un enlace extraño te pide datos para recibirlo. ¿Qué haces?", options: ["Abrir el enlace", "Reenviarlo a mis amigos", "Ignorarlo y verificar en el sitio oficial"], correct: 2, explanation: "Los premios inesperados pueden ser phishing. Evita el enlace y comprueba la información en una fuente oficial." },
    { text: "Un perfil con la foto de tu amiga, recién creado, pide tu dirección. ¿Qué haces?", options: ["Confirmar con mi amiga por otro medio", "Enviar mi dirección", "Compartir mi ubicación"], correct: 0, explanation: "Pueden estar suplantando su identidad. Confirma por un medio conocido y no entregues datos personales." },
    { text: "Darkz promete monedas ilimitadas si instalas un archivo y pagas una pequeña cuota. ¿Qué haces?", options: ["Pagar para aprovechar", "Instalar el archivo", "Rechazar la oferta y avisar a un adulto"], correct: 2, explanation: "Las ofertas demasiado buenas para ser verdad son una señal de alerta. No descargues archivos ni pagues a desconocidos." },
  ],
];

export function passwordRules(value: string) {
  return [value.length >= 8, /[A-Z]/.test(value), /[a-z]/.test(value), /[0-9]/.test(value), /[^A-Za-z0-9\s]/.test(value)];
}
export function canEnterWorld(index: number, completed: number) { return index >= 0 && index < 4 && index <= completed; }

export type Avatar = "girl" | "boy";
export function heroLabelFor(avatar: Avatar) { return avatar === "boy" ? "un chico internauta" : "una chica internauta"; }
export function greetingFor(avatar: Avatar) { return avatar === "boy" ? "¡Muy bien, guardián!" : "¡Muy bien, guardiana!"; }