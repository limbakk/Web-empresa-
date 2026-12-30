import {type CategoryKey, type Locale} from './routes';

export interface AssistantUiCopy {
  triggerLabel: string;
  triggerAriaLabel: string;
  footerTriggerLabel: string;
  title: string;
  subtitle: string;
  closeLabel: string;
  closeBackdropLabel: string;
  resetLabel: string;
  checkingStatus: string;
  unavailableBadge: string;
  unavailableTitle: string;
  unavailableBodies: {
    disabled: string;
    missing_key: string;
    unsupported_provider: string;
    network: string;
  };
  unavailableContactCta: string;
  unavailableRetryCta: string;
  welcomeHeading: string;
  welcomeBody: string;
  starterPromptsLabel: string;
  starterPrompts: string[];
  privacyNote: string;
  inputLabel: string;
  inputPlaceholder: string;
  sendLabel: string;
  sendingLabel: string;
  assistantSpeaker: string;
  visitorSpeaker: string;
  handoffContactLabel: string;
  handoffServiceLabel: (serviceLabel: string) => string;
  errors: {
    rate_limited: string;
    provider_rate_limited: string;
    timeout: string;
    assistant_unavailable: string;
    message_too_long: string;
    generic: string;
  };
  retryLabel: string;
  scopeLabels: Record<CategoryKey, string>;
}

export const ASSISTANT_UI_COPY: Record<Locale, AssistantUiCopy> = {
  'es-ES': {
    triggerLabel: 'Asistente',
    triggerAriaLabel: 'Abrir asistente virtual de la agencia',
    footerTriggerLabel: 'Asistente virtual',
    title: 'Asistente de la agencia',
    subtitle: 'Consultas sobre servicios, alcance y precios de referencia',
    closeLabel: 'Cerrar asistente',
    closeBackdropLabel: 'Cerrar panel del asistente',
    resetLabel: 'Reiniciar',
    checkingStatus: 'Comprobando disponibilidad…',
    unavailableBadge: 'Actualmente inactivo',
    unavailableTitle: 'El asistente en directo no está habilitado todavía',
    unavailableBodies: {
      disabled:
        'Esta función permanece desactivada para visitantes públicos hasta que se aprueben las credenciales, las condiciones de privacidad y la configuración de producción. Mientras tanto, puedes usar el formulario de contacto o WhatsApp si está disponible.',
      missing_key:
        'El servicio del asistente no está configurado en el servidor en este momento. Puedes escribirnos directamente a través del formulario de contacto.',
      unsupported_provider:
        'La configuración del proveedor del asistente no está disponible actualmente. Usa el formulario de contacto para consultar tu proyecto.',
      network:
        'No hemos podido comprobar el estado del asistente en este momento. Inténtalo de nuevo o ve directamente al formulario de contacto.',
    },
    unavailableContactCta: 'Ir al formulario de contacto',
    unavailableRetryCta: 'Reintentar comprobación',
    welcomeHeading: '¿Qué necesitas consultar?',
    welcomeBody:
      'Puedo explicarte nuestras ocho líneas de servicio, orientarte sobre qué encaja con tu negocio y señalar qué datos siguen pendientes de presupuesto.',
    starterPromptsLabel: 'Preguntas frecuentes para empezar',
    starterPrompts: [
      '¿Qué servicios ofrece la agencia?',
      '¿Qué incluye la oferta inicial de chatbot con IA?',
      '¿Qué precios de referencia tenéis para una web?',
    ],
    privacyNote:
      'Las conversaciones no se guardan ni se persisten. No incluyas datos sensibles o contraseñas.',
    inputLabel: 'Escribe tu consulta',
    inputPlaceholder: 'Pregunta sobre servicios, alcance o cómo empezar…',
    sendLabel: 'Enviar',
    sendingLabel: 'Pensando respuesta…',
    assistantSpeaker: 'Asistente',
    visitorSpeaker: 'Tú',
    handoffContactLabel: 'Hablar mediante el formulario de contacto',
    handoffServiceLabel: (serviceLabel) => `Consultar ${serviceLabel}`,
    errors: {
      rate_limited:
        'Has enviado varias consultas seguidas. Espera un momento antes de volver a intentarlo.',
      provider_rate_limited:
        'El servicio está recibiendo muchas solicitudes ahora mismo. Inténtalo en unos segundos o usa el formulario de contacto.',
      timeout:
        'La respuesta tardó más de lo previsto. Puedes reintentar o enviarnos tu consulta por el formulario.',
      assistant_unavailable:
        'El asistente ha dejado de estar disponible temporalmente. Puedes continuar mediante el formulario de contacto.',
      message_too_long:
        'El mensaje supera el límite de caracteres permitido. Resume tu consulta e inténtalo de nuevo.',
      generic:
        'No se ha podido obtener respuesta en este momento. Puedes reintentar o usar el formulario de contacto.',
    },
    retryLabel: 'Reintentar',
    scopeLabels: {
      websites: 'Webs para empresas',
      applications: 'Apps a medida',
      maintenance: 'Mantenimiento',
      seo: 'SEO y AEO',
      social: 'Redes y presencia',
      media: 'Fotografía y vídeo',
      merchandising: 'Merchandising',
      ai: 'IA y asistentes',
    },
  },
  en: {
    triggerLabel: 'Assistant',
    triggerAriaLabel: 'Open agency virtual assistant',
    footerTriggerLabel: 'Virtual assistant',
    title: 'Agency assistant',
    subtitle: 'Questions on services, scope, and reference pricing',
    closeLabel: 'Close assistant',
    closeBackdropLabel: 'Close assistant drawer',
    resetLabel: 'Reset',
    checkingStatus: 'Checking availability…',
    unavailableBadge: 'Currently inactive',
    unavailableTitle: 'The live assistant is not enabled yet',
    unavailableBodies: {
      disabled:
        'This feature remains disabled for public visitors until credentials, privacy terms, and production settings are explicitly approved. In the meantime, please use our contact form or WhatsApp when configured.',
      missing_key:
        'The assistant service is not configured on the server right now. You can reach us directly through the contact form.',
      unsupported_provider:
        'The configured assistant provider is currently unavailable. Please use the contact form to discuss your project.',
      network:
        'We could not verify assistant availability right now. Please try again or go straight to the contact form.',
    },
    unavailableContactCta: 'Go to contact form',
    unavailableRetryCta: 'Check again',
    welcomeHeading: 'How can we help you explore?',
    welcomeBody:
      'I can explain our eight service lines, help you see which option fits your business, and clarify what remains pending quotation.',
    starterPromptsLabel: 'Suggested starting questions',
    starterPrompts: [
      'What services does the agency offer?',
      'What is included in the initial AI chatbot offering?',
      'What reference pricing do you have for a website?',
    ],
    privacyNote:
      'Conversations are not saved or persisted. Please avoid sharing sensitive personal details or passwords.',
    inputLabel: 'Write your question',
    inputPlaceholder: 'Ask about services, scope, or how to get started…',
    sendLabel: 'Send',
    sendingLabel: 'Drafting reply…',
    assistantSpeaker: 'Assistant',
    visitorSpeaker: 'You',
    handoffContactLabel: 'Continue via the contact form',
    handoffServiceLabel: (serviceLabel) => `Ask about ${serviceLabel}`,
    errors: {
      rate_limited:
        'Several messages were sent in a short window. Please wait a moment before trying again.',
      provider_rate_limited:
        'The service is temporarily busy. Please try again shortly or use the contact form.',
      timeout:
        'The reply took longer than expected. Please retry or send us your question via the contact form.',
      assistant_unavailable:
        'The assistant is temporarily unavailable. Please continue via the contact form.',
      message_too_long:
        'Your message exceeds the character limit. Please shorten it and try again.',
      generic:
        'We could not fetch a reply right now. Please retry or use the contact form.',
    },
    retryLabel: 'Retry',
    scopeLabels: {
      websites: 'Business websites',
      applications: 'Custom apps',
      maintenance: 'Maintenance',
      seo: 'SEO & AEO',
      social: 'Social presence',
      media: 'Photo & video',
      merchandising: 'Merchandising',
      ai: 'AI & assistants',
    },
  },
};
