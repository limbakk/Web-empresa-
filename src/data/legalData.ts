import {type ConsentCategoryId} from './consentConfig';
import {type LegalRouteId, type Locale} from './routes';

export type {LegalRouteId};

export interface LegalTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
  table?: LegalTable;
}

export interface LegalDocumentContent {
  routeId: LegalRouteId;
  eyebrow: string;
  title: string;
  lead: string;
  draftBannerTitle: string;
  draftBannerBody: string;
  metaItems: {label: string; value: string}[];
  tocHeading: string;
  sections: LegalSection[];
  showCookieManagerButton?: boolean;
  cookieManagerButtonLabel?: string;
  cookieManagerHelper?: string;
  relatedHeading: string;
  relatedNote: string;
  contactCtaLabel: string;
}

export interface LegalUiCopy {
  footerLinks: Record<LegalRouteId, string>;
  cookiePreferencesTrigger: string;
  contactPrivacyNotice: {
    heading: string;
    lead: string;
    items: {label: string; value: string}[];
    linksPrefix: string;
    privacyLinkLabel: string;
    legalLinkLabel: string;
    cookiesLinkLabel: string;
    unconnectedNote: string;
  };
  consentManager: {
    bannerEyebrow: string;
    bannerTitle: string;
    bannerBody: string;
    acceptAllLabel: string;
    rejectAllLabel: string;
    configureLabel: string;
    modalEyebrow: string;
    modalTitle: string;
    modalCloseLabel: string;
    modalCloseBackdropLabel: string;
    inactiveNoticeTitle: string;
    inactiveNoticeBody: string;
    activeNoticeBody: string;
    alwaysActiveLabel: string;
    noServicesLabel: string;
    categoryCopy: Record<ConsentCategoryId, {title: string; description: string}>;
    auditSummaryHeading: string;
    auditSummaryItems: {label: string; value: string}[];
    saveSelectionLabel: string;
    closeLabel: string;
    savedFeedback: string;
    rejectedFeedback: string;
    acceptedFeedback: string;
    policyLinkLabel: string;
    toggleOnLabel: string;
    toggleOffLabel: string;
  };
}

export const LEGAL_DOCUMENTS: Record<Locale, Record<LegalRouteId, LegalDocumentContent>> = {
  'es-ES': {
    legalNotice: {
      routeId: 'legalNotice',
      eyebrow: 'Marco legal · Borrador provisional',
      title: 'Aviso legal',
      lead: 'Información general e identificativa del titular del sitio web conforme a la Ley 34/2002 (LSSI-CE). Este texto es un borrador pendiente de completar y revisar antes de su publicación definitiva.',
      draftBannerTitle: 'Borrador provisional — requiere revisión legal y datos definitivos',
      draftBannerBody:
        'Este documento es una plantilla orientativa y no constituye asesoramiento jurídico ni certifica cumplimiento legal. Sustituye todos los campos entre corchetes [ ] y solicita revisión profesional antes de lanzar el sitio en producción.',
      metaItems: [
        {label: 'Versión', value: '[Borrador v0.1]'},
        {label: 'Última revisión', value: '[DD/MM/AAAA]'},
        {label: 'Ámbito previsto', value: 'España / Unión Europea (LSSI-CE)'},
        {label: 'Estado', value: 'No indexable (noindex) hasta aprobación'},
      ],
      tocHeading: 'Contenido',
      relatedHeading: 'Otros documentos legales',
      relatedNote:
        'Consulta también el tratamiento de datos personales, el uso técnico de tecnologías de almacenamiento y las condiciones generales de contratación.',
      contactCtaLabel: 'Ir a contacto',
      sections: [
        {
          id: 'identificacion-titular',
          number: '01',
          title: 'Datos identificativos del titular',
          paragraphs: [
            'En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se ponen a disposición los datos del titular de este sitio web:',
          ],
          table: {
            caption: 'Identificación del titular del sitio web (pendiente de completar)',
            headers: ['Campo', 'Dato / marcador'],
            rows: [
              ['Nombre comercial', '[Nombre de la Agencia]'],
              ['Denominación / razón social o nombre completo', '[Razón social o nombre del titular]'],
              ['NIF / CIF / VAT', '[NIF/CIF pendiente]'],
              ['Domicilio fiscal o social', '[Dirección postal completa, código postal, ciudad, país]'],
              ['Correo electrónico de contacto', '[correo@dominio.com]'],
              ['Teléfono de contacto', '[Teléfono]'],
              ['Dominio principal', 'https://[dominio.com]'],
              [
                'Datos registrales (si aplica)',
                '[Registro Mercantil, tomo, libro, folio, hoja / o indicar no aplicable]',
              ],
              [
                'Colegio profesional o autorización administrativa (si aplica)',
                '[No aplicable / indicar si corresponde]',
              ],
            ],
          },
        },
        {
          id: 'objeto-alcance',
          number: '02',
          title: 'Objeto y ámbito de uso',
          paragraphs: [
            'El presente sitio web tiene por objeto ofrecer información sobre los servicios digitales de [Nombre de la Agencia]: webs profesionales para empresas, soluciones y aplicaciones digitales a medida, mantenimiento y mejora web, y servicios de SEO y AEO, así como facilitar canales de consulta comercial.',
            'El acceso a este sitio atribuye la condición de usuario y no supone por sí solo el inicio de una relación comercial o contractual. Toda contratación se regirá por el presupuesto o contrato específico aceptado por escrito entre las partes.',
          ],
        },
        {
          id: 'condiciones-uso',
          number: '03',
          title: 'Condiciones de uso y obligaciones',
          paragraphs: [
            'La persona usuaria se compromete a hacer un uso lícito, diligente y conforme a la buena fe del sitio web y de sus contenidos, absteniéndose de:',
          ],
          bullets: [
            'Utilizar el sitio para actividades ilícitas, contrarias al orden público o que vulneren derechos de terceros.',
            'Introducir malware, scripts maliciosos o intentar alterar el funcionamiento, disponibilidad o seguridad del sitio o de su alojamiento.',
            'Facilitar datos falsos o de terceros sin autorización en los canales de contacto cuando estén operativos.',
            'Reproducir, distribuir o reutilizar con fines comerciales contenidos protegidos sin autorización expresa del titular.',
          ],
        },
        {
          id: 'propiedad-intelectual',
          number: '04',
          title: 'Propiedad intelectual e industrial',
          paragraphs: [
            'Salvo indicación expresa en contrario, la estructura, el diseño visual, los textos originales, el código fuente propio y los elementos gráficos propios de este sitio web pertenecen a [Razón social o nombre del titular] o cuentan con las licencias correspondientes.',
            'Los proyectos mostrados actualmente en el portafolio son conceptos de muestra claramente identificados y no representan marcas ni encargos de clientes reales. Cuando se incorporen trabajos reales autorizados o recursos de terceros, se respetarán las titularidades y licencias aplicables.',
          ],
        },
        {
          id: 'responsabilidad',
          number: '05',
          title: 'Exclusión de garantías y responsabilidad',
          paragraphs: [
            'El titular procura mantener la información del sitio actualizada y disponible, pero no puede garantizar la inexistencia absoluta de errores técnicos, interrupciones puntuales de servicio o inexactitudes derivadas de cambios externos.',
            'Las referencias a resultados en SEO, AEO o proyectos digitales no constituyen garantías de posicionamiento en buscadores ni de menciones en sistemas de respuesta automatizados. [Nombre de la Agencia] no se responsabiliza del uso indebido que las personas usuarias realicen de los contenidos ni de los daños derivados de factores fuera de su control razonable, dentro de los límites permitidos por la legislación vigente.',
          ],
        },
        {
          id: 'enlaces-externos',
          number: '06',
          title: 'Enlaces externos',
          paragraphs: [
            'Actualmente el sitio no incluye widgets publicitarios ni mapas incrustados de terceros. En caso de incorporarse enlaces salientes hacia sitios web externos en el futuro, el titular no ejerce control sobre sus contenidos ni políticas de privacidad, recomendándose revisar las condiciones propias de cada sitio enlazado.',
          ],
        },
        {
          id: 'comunicaciones-electronicas',
          number: '07',
          title: 'Canales de contacto y estado actual del formulario',
          paragraphs: [
            'Mientras no se configure un servidor o proveedor de correo autorizado, el formulario de contacto de este sitio no envía datos automáticamente a ningún servidor ni almacena mensajes. Cualquier consulta realizada antes de activar dicho servicio deberá remitirse por los canales definitivos que se publiquen en [correo@dominio.com].',
            'El titular no envía comunicaciones comerciales no solicitadas en incumplimiento del artículo 21 de la LSSI-CE.',
          ],
        },
        {
          id: 'modificaciones-ley-aplicable',
          number: '08',
          title: 'Modificaciones, legislación aplicable y jurisdicción',
          paragraphs: [
            'El titular se reserva el derecho de actualizar este aviso legal para adaptarlo a cambios normativos, técnicos o del propio negocio.',
            'La relación entre el titular y la persona usuaria se regirá por [legislación aplicable, p. ej., legislación española vigente] y, en caso de controversia, las partes se someterán a [juzgados y tribunales competentes o fuero legalmente imperativo si interviene una persona consumidora], pendiente de confirmación con asesoría jurídica.',
          ],
        },
      ],
    },
    privacyPolicy: {
      routeId: 'privacyPolicy',
      eyebrow: 'Protección de datos · Borrador provisional',
      title: 'Política de privacidad',
      lead: 'Borrador estructurado conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). Todos los datos operativos pendientes aparecen entre corchetes para su validación antes de publicar.',
      draftBannerTitle: 'Borrador provisional — requiere revisión legal y datos definitivos',
      draftBannerBody:
        'Esta política refleja únicamente los tratamientos reales detectados hoy en la web (sin cookies ni analítica y con formulario desconectado) e incluye marcadores para los futuros proveedores y plazos que el responsable deberá completar y validar jurídicamente.',
      metaItems: [
        {label: 'Versión', value: '[Borrador v0.1]'},
        {label: 'Última revisión', value: '[DD/MM/AAAA]'},
        {label: 'Marco de referencia', value: 'RGPD (UE) y LOPDGDD (España)'},
        {label: 'Estado', value: 'No indexable (noindex) hasta aprobación'},
      ],
      tocHeading: 'Contenido',
      relatedHeading: 'Otros documentos legales',
      relatedNote:
        'Revisa el aviso legal, la auditoría real de cookies y almacenamiento, y las condiciones generales de contratación.',
      contactCtaLabel: 'Ir a contacto',
      sections: [
        {
          id: 'responsable',
          number: '01',
          title: 'Responsable del tratamiento',
          paragraphs: [
            'La entidad responsable del tratamiento de los datos personales que puedan recabarse a través de este sitio web o de los canales de contacto es:',
          ],
          table: {
            caption: 'Datos del responsable del tratamiento (pendiente de completar)',
            headers: ['Campo', 'Dato / marcador'],
            rows: [
              ['Responsable', '[Razón social o nombre del titular]'],
              ['NIF / CIF / VAT', '[NIF/CIF pendiente]'],
              ['Domicilio', '[Dirección postal completa, ciudad, país]'],
              ['Correo de privacidad / contacto', '[correo@dominio.com]'],
              ['Teléfono', '[Teléfono]'],
              [
                'Delegado/a de Protección de Datos (DPO), si procede',
                '[No obligatorio / indicar contacto si se designa]',
              ],
            ],
          },
        },
        {
          id: 'datos-recogidos',
          number: '02',
          title: 'Qué datos personales se recogen (y estado actual)',
          paragraphs: [
            'En el estado técnico actual de la aplicación, el sitio web no ejecuta cookies de seguimiento, no escribe almacenamiento persistente en el navegador ni envía automáticamente datos del formulario de contacto a ningún servidor externo.',
            'Cuando el canal de envío de consultas se active o la persona interesada escriba directamente a [correo@dominio.com], podrán tratarse los siguientes datos:',
          ],
          bullets: [
            'Datos identificativos y de contacto: nombre, correo electrónico y, opcionalmente, empresa u organización.',
            'Datos del proyecto o consulta: servicios seleccionados, fase orientativa y descripción facilitada voluntariamente en el mensaje.',
            'Datos técnicos estrictamente necesarios del servidor de alojamiento (por ejemplo, dirección IP, fecha/hora y registros de seguridad HTTP), según la configuración de [Proveedor de alojamiento definitivo].',
          ],
          note: 'No se solicitan ni deben enviarse categorías especiales de datos personales (salud, ideología, datos biométricos, etc.) a través del formulario general.',
        },
        {
          id: 'finalidades-bases',
          number: '03',
          title: 'Finalidades y bases jurídicas del tratamiento',
          table: {
            caption: 'Matriz orientativa de finalidades y bases legales (validar con asesoría)',
            headers: ['Finalidad', 'Base jurídica (RGPD)', 'Observaciones'],
            rows: [
              [
                'Atender consultas, responder solicitudes de información y preparar presupuestos solicitados.',
                'Art. 6.1.b (medidas precontractuales a petición del interesado) y/o Art. 6.1.f (interés legítimo en atender contactos recibidos).',
                'Aplica cuando el endpoint de contacto esté conectado o se reciba un correo directo.',
              ],
              [
                'Ejecutar, facturar y dar soporte a proyectos y servicios contratados.',
                'Art. 6.1.b (ejecución de contrato) y Art. 6.1.c (obligación legal fiscal y contable).',
                'Regulado por el contrato o presupuesto aceptado.',
              ],
              [
                'Garantizar la seguridad técnica y disponibilidad del sitio web.',
                'Art. 6.1.f (interés legítimo en proteger la infraestructura).',
                'Registros técnicos gestionados por [Proveedor de alojamiento].',
              ],
              [
                'Analítica o comunicaciones comerciales opcionales (si se añaden en el futuro).',
                'No activas actualmente. Requerirán consentimiento previo expreso (Art. 6.1.a).',
                'Esta política se actualizará antes de activar cualquier herramienta de este tipo.',
              ],
            ],
          },
        },
        {
          id: 'conservacion',
          number: '04',
          title: 'Plazos de conservación',
          paragraphs: [
            'Los datos personales se conservarán únicamente durante el tiempo necesario para cumplir la finalidad para la que se recogieron y atender posibles responsabilidades legales:',
          ],
          bullets: [
            'Consultas y presupuestos no contratados: [indicar plazo, p. ej., durante la gestión de la solicitud y un máximo de X meses tras la última comunicación].',
            'Relación contractual y facturación: durante la vigencia del contrato y posteriormente bloqueados durante los plazos exigidos por la normativa fiscal, mercantil y contable aplicable ([p. ej., 4 a 6 años según obligación en España; confirmar con asesoría]).',
            'Registros técnicos de servidor y seguridad: según la política de retención configurada en [Proveedor de alojamiento definitivo / plazo en días].',
          ],
        },
        {
          id: 'destinatarios-encargados',
          number: '05',
          title: 'Destinatarios y encargados del tratamiento',
          paragraphs: [
            'No se cederán datos personales a terceros salvo obligación legal o cuando sea estrictamente necesario para prestar el servicio solicitado. Actualmente no existen servicios de analítica, publicidad ni CRM conectados en el código del sitio.',
            'Antes de la publicación definitiva deberán identificarse los encargados del tratamiento realmente contratados (con contrato conforme al artículo 28 del RGPD):',
          ],
          bullets: [
            'Alojamiento web y CDN: [Proveedor de alojamiento definitivo y ubicación de servidores].',
            'Servicio de correo electrónico corporativo: [Proveedor de correo electrónico definitivo].',
            'Backend o receptor del formulario de contacto (si se activa VITE_CONTACT_ENDPOINT): [Servicio / servidor receptor definitivo].',
            'Asesoría fiscal / facturación (solo para clientes contratados): [Despacho o software de facturación, si aplica].',
          ],
        },
        {
          id: 'transferencias-internacionales',
          number: '06',
          title: 'Transferencias internacionales de datos',
          paragraphs: [
            'Para evitar transferencias automáticas de direcciones IP en la carga inicial, este sitio ha eliminado las fuentes externas de Google Fonts y utiliza tipografías nativas del sistema operativo.',
            'Cuando se seleccionen el proveedor de alojamiento, correo o recepción de formularios, se deberá verificar si algún encargado trata datos fuera del Espacio Económico Europeo (EEE). En caso afirmativo, esta sección detallará la garantía aplicable (decisión de adecuación de la Comisión Europea, Cláusulas Contractuales Tipo u otro mecanismo del Capítulo V del RGPD) o confirmará expresamente que [no se realizan transferencias internacionales].',
          ],
        },
        {
          id: 'derechos-usuarios',
          number: '07',
          title: 'Derechos de las personas interesadas',
          paragraphs: [
            'Cualquier persona tiene derecho a ejercer, en los términos previstos por el RGPD y la LOPDGDD, los derechos de:',
          ],
          bullets: [
            'Acceso a sus datos personales y confirmación de si están siendo tratados.',
            'Rectificación de datos inexactos o incompletos.',
            'Supresión cuando los datos ya no sean necesarios para las finalidades previstas.',
            'Limitación del tratamiento en los supuestos legalmente contemplados.',
            'Oposición al tratamiento basado en interés legítimo, salvo motivos legítimos imperiosos.',
            'Portabilidad de los datos cuando el tratamiento sea automatizado y proceda legalmente.',
            'Retirada del consentimiento en cualquier momento, sin afectar a la licitud del tratamiento previo.',
          ],
          note: 'Para ejercer estos derechos, envía una solicitud indicando el derecho que deseas ejercitar a [correo@dominio.com] (o a la dirección postal [Dirección completa]). Podremos solicitar acreditación razonable de identidad si existe duda fundada.',
        },
        {
          id: 'reclamaciones',
          number: '08',
          title: 'Derecho a reclamar ante la autoridad de control',
          paragraphs: [
            'Si consideras que el tratamiento de tus datos no se ajusta a la normativa vigente, puedes presentar una reclamación ante la autoridad de control competente. En España, dicha autoridad es la Agencia Española de Protección de Datos (AEPD), accesible en www.aepd.es ([verificar autoridad competente si el establecimiento principal o residencia se encuentra en otro Estado miembro]).',
          ],
        },
        {
          id: 'seguridad-cambios',
          number: '09',
          title: 'Medidas de seguridad y actualización de esta política',
          paragraphs: [
            'El titular adoptará medidas técnicas y organizativas proporcionales al riesgo para proteger los datos personales frente a accesos no autorizados, pérdida o alteración ([confirmar HTTPS/TLS, control de accesos y copias de seguridad en el entorno de producción]).',
            'Esta política se actualizará antes de conectar formularios, analítica, herramientas de terceros o cualquier nuevo tratamiento de datos.',
          ],
        },
      ],
    },
    cookiePolicy: {
      routeId: 'cookiePolicy',
      eyebrow: 'Auditoría técnica · Borrador provisional',
      title: 'Política de cookies',
      lead: 'Inventario transparente basado en las tecnologías reales detectadas actualmente en el código del sitio web. Sin trackers artificiales ni banners innecesarios.',
      draftBannerTitle: 'Borrador provisional — verificar tras elegir alojamiento y herramientas finales',
      draftBannerBody:
        'Esta auditoría refleja únicamente la aplicación actual (cero cookies, cero almacenamiento local y cero peticiones a fuentes o trackers externos). Deberá revisarse en el entorno de producción definitivo si el proveedor de alojamiento, CDN o futuras integraciones añaden cookies o almacenamiento.',
      metaItems: [
        {label: 'Versión', value: '[Borrador v0.1]'},
        {label: 'Última auditoría de código', value: '[DD/MM/AAAA]'},
        {label: 'Cookies activas detectadas', value: '0 (ninguna)'},
        {label: 'Estado', value: 'No indexable (noindex) hasta aprobación'},
      ],
      tocHeading: 'Contenido',
      relatedHeading: 'Otros documentos legales',
      relatedNote:
        'Consulta también el aviso legal, la política de privacidad y las condiciones generales de contratación.',
      contactCtaLabel: 'Ir a contacto',
      showCookieManagerButton: true,
      cookieManagerButtonLabel: 'Ver estado de preferencias de cookies',
      cookieManagerHelper:
        'Actualmente no se muestra ningún banner emergente porque no existen cookies ni rastreadores no esenciales activos.',
      sections: [
        {
          id: 'que-son-cookies',
          number: '01',
          title: '¿Qué son las cookies y tecnologías similares?',
          paragraphs: [
            'Las cookies son pequeños archivos de texto que un sitio web puede almacenar en el navegador del dispositivo. Tecnologías similares incluyen localStorage, sessionStorage, IndexedDB o solicitudes a dominios de terceros que pueden transmitir datos técnicos como la dirección IP.',
            'Conforme al artículo 22.2 de la LSSI-CE y las guías europeas y de la AEPD, solo se requiere consentimiento previo para las cookies o tecnologías de almacenamiento que no sean estrictamente necesarias para el funcionamiento técnico del servicio solicitado.',
          ],
        },
        {
          id: 'auditoria-actual',
          number: '02',
          title: 'Inventario real detectado en este sitio web',
          paragraphs: [
            'Tras revisar el código fuente y los recursos cargados en la aplicación actual, este es el inventario exacto:',
          ],
          table: {
            caption: 'Auditoría técnica actual de cookies, almacenamiento y servicios externos',
            headers: ['Tecnología / recurso', 'Categoría', 'Finalidad', 'Duración / estado'],
            rows: [
              [
                'Cookies propias o de terceros (document.cookie)',
                'Ninguna',
                'El código de la aplicación no crea ni lee ninguna cookie.',
                'No aplicable (0 activas)',
              ],
              [
                'localStorage / sessionStorage / IndexedDB',
                'Ninguna',
                'Actualmente no se guarda ningún dato en el almacenamiento del navegador.',
                'No aplicable (0 claves activas)',
              ],
              [
                'Tipografías del sistema (sin Google Fonts)',
                'Estrictamente local',
                'Las fuentes externas se han eliminado; el texto se renderiza con fuentes nativas del sistema operativo sin conexiones a terceros.',
                '0 peticiones externas',
              ],
              [
                'Analítica, publicidad, píxeles o widgets sociales',
                'No instalados',
                'No se incluye Google Analytics, Tag Manager, Meta Pixel, mapas incrustados ni chats de terceros.',
                'No aplicable (desactivado)',
              ],
              [
                'Envío del formulario (VITE_CONTACT_ENDPOINT)',
                'Funcional bajo demanda',
                'Solo envía un POST HTTP si la persona usuaria pulsa enviar y existe un endpoint HTTPS o /api/ configurado en producción.',
                'Sin configurar actualmente',
              ],
              [
                'Posibles cookies técnicas de hosting / CDN',
                'Por verificar en producción',
                'Algunos proveedores de alojamiento o cortafuegos pueden establecer cookies técnicas de seguridad o balanceo.',
                '[Verificar con el proveedor definitivo]',
              ],
            ],
          },
        },
        {
          id: 'por-que-no-hay-banner',
          number: '03',
          title: '¿Por qué no aparece un banner de consentimiento ahora mismo?',
          paragraphs: [
            'Porque este sitio web no utiliza cookies no esenciales, almacenamiento de seguimiento ni analítica de terceros. Mostrar un aviso de aceptación o rechazo cuando no existen rastreadores que activar solo añadiría fricción sin base real.',
            'La aplicación incluye un gestor de preferencias preparado y accesible (en estado inactivo). Si en el futuro se añade algún servicio de preferencias, analítica o marketing, el sistema activará automáticamente el panel con opciones equitativas de aceptar, rechazar y configurar, bloqueando cualquier carga opcional hasta contar con consentimiento válido.',
          ],
        },
        {
          id: 'gestion-futura',
          number: '04',
          title: 'Clasificación y registro futuro si se añaden servicios',
          bullets: [
            'Necesarias (siempre activas si proceden): imprescindibles para la seguridad, entrega técnica o gestión del propio estado de consentimiento.',
            'Preferencias (actualmente 0 servicios): recordarían elecciones opcionales del usuario si alguna función llegara a requerirlo.',
            'Analítica (actualmente 0 servicios): medición estadística de uso; se cargaría solo tras consentimiento expreso.',
            'Marketing (actualmente 0 servicios): publicidad o perfilado; actualmente no se realiza ninguna actividad de este tipo.',
          ],
          note: 'En el momento en que se registre un servicio no esencial, la clave técnica local (agency_cookie_consent_v1) guardaría únicamente tu decisión de consentimiento durante [plazo a definir antes de activar, p. ej., 6 a 12 meses]. Hoy no se crea dicha clave.',
        },
        {
          id: 'control-navegador',
          number: '05',
          title: 'Cómo gestionar o bloquear cookies desde tu navegador',
          paragraphs: [
            'Aunque este sitio no instala cookies propias, puedes revisar, limitar o eliminar cookies y almacenamiento local en cualquier momento desde la configuración de tu navegador (Chrome, Safari, Firefox, Edge u otros).',
          ],
        },
        {
          id: 'actualizaciones-cookies',
          number: '06',
          title: 'Actualización de esta política',
          paragraphs: [
            'Cualquier incorporación futura de fuentes externas, analítica, mapas incrustados, vídeos externos, soporte por chat o cookies del servidor de producción deberá auditarse y reflejarse aquí antes de su activación pública.',
          ],
        },
      ],
    },
    termsOfService: {
      routeId: 'termsOfService',
      eyebrow: 'Contratación de servicios · Borrador provisional',
      title: 'Condiciones de contratación',
      lead: 'Marco orientativo de contratación para las ocho líneas de servicio de la agencia. Todas las políticas comerciales abiertas permanecen marcadas entre corchetes para su definición y revisión legal.',
      draftBannerTitle: 'Borrador provisional — completar políticas comerciales y revisar legalmente',
      draftBannerBody:
        'Este documento no establece precios, plazos, penalizaciones ni garantías inventadas. Sirve como estructura previa para incorporar las condiciones reales de contratación y someterlas a revisión jurídica antes de usarlas con clientes.',
      metaItems: [
        {label: 'Versión', value: '[Borrador v0.1]'},
        {label: 'Última revisión', value: '[DD/MM/AAAA]'},
        {label: 'Servicios cubiertos', value: 'Web, Apps, Mantenimiento, SEO/AEO, Redes, Foto/Vídeo, Merchandising e IA'},
        {label: 'Estado', value: 'No indexable (noindex) hasta aprobación'},
      ],
      tocHeading: 'Contenido',
      relatedHeading: 'Otros documentos legales',
      relatedNote:
        'Revisa también el aviso legal, la política de privacidad y la política de cookies.',
      contactCtaLabel: 'Solicitar propuesta',
      sections: [
        {
          id: 'objeto-servicios',
          number: '01',
          title: 'Objeto y servicios incluidos',
          paragraphs: [
            'Las presentes condiciones establecen el marco general aplicable a la contratación de los servicios ofrecidos por [Razón social o nombre del titular] («[Nombre de la Agencia]»):',
          ],
          bullets: [
            'Webs profesionales para empresas.',
            'Soluciones y aplicaciones digitales a medida.',
            'Mantenimiento y mejora web.',
            'Servicios de SEO y AEO.',
            'Redes sociales y presencia digital (con campañas publicitarias definidas aparte).',
            'Fotografía, vídeo y producción de contenido (coordinando especialistas externos cuando proceda).',
            'Merchandising y productos personalizados (producción física mediante proveedores externos).',
            'Inteligencia Artificial y Asistentes Virtuales (chatbot informativo web, sin reservas automáticas, CRM ni automatizaciones externas).',
          ],
          note: 'Cada encargo se concreta en una propuesta, presupuesto u hoja de alcance específica aceptada por ambas partes. En caso de discrepancia, prevalecerá lo pactado en la propuesta particular.',
        },
        {
          id: 'presupuestos-contratacion',
          number: '02',
          title: 'Presupuestos, validez y perfeccionamiento',
          paragraphs: [
            'Los precios no se muestran de forma fija en la web porque cada proyecto se dimensiona según su alcance real. El presupuesto detallará tareas incluidas, entregables, exclusiones, calendario estimado e importe total.',
            'La vigencia de cada presupuesto será de [número de días, p. ej., 15 o 30 días naturales] salvo indicación distinta. El contrato se considerará perfeccionado tras [aceptación escrita por correo / firma de propuesta y, si procede, pago inicial acordado].',
          ],
        },
        {
          id: 'precios-pagos',
          number: '03',
          title: 'Precios, impuestos y condiciones de pago',
          bullets: [
            'Importe e impuestos: los precios se expresarán en [EUR / moneda aplicable], indicando claramente si incluyen o excluyen [IVA u otros impuestos aplicables].',
            'Modalidad de pago: [p. ej., hitos por fases, pago inicial + entrega final, o facturación mensual en servicios recurrentes — definir política].',
            'Medios de pago admitidos: [transferencia bancaria / otros medios confirmados].',
            'Plazo de abono de facturas: [número de días desde emisión de factura].',
            'Costes de terceros (dominios, alojamiento, licencias o APIs): [indicar si se contratan directamente por el cliente o se facturan aparte].',
          ],
        },
        {
          id: 'entrega-colaboracion',
          number: '04',
          title: 'Plazos de entrega y colaboración del cliente',
          paragraphs: [
            'Los plazos estimados en la propuesta dependen del inicio efectivo del proyecto y de la recepción oportuna de materiales, accesos, validaciones y comentarios por parte del cliente.',
            'Los retrasos en la entrega de contenidos, aprobaciones o accesos técnicos podrán ajustar proporcionalmente el calendario de entrega previsto. La entrega y validación final se documentarán mediante [correo de conformidad / acta de entrega].',
          ],
        },
        {
          id: 'revisiones-cambios',
          number: '05',
          title: 'Revisiones y cambios de alcance',
          paragraphs: [
            'Cada presupuesto especificará el número o ciclo de rondas de revisión incluidas dentro del alcance acordado: [definir política de revisiones, p. ej., X rondas dentro del alcance].',
            'Las funcionalidades, páginas, integraciones o modificaciones solicitadas fuera del alcance inicial se presupuestarán aparte antes de su ejecución, evitando cargos sorpresa.',
          ],
        },
        {
          id: 'mantenimiento-soporte',
          number: '06',
          title: 'Mantenimiento, soporte y mejoras continuas',
          paragraphs: [
            'Los servicios de mantenimiento y mejora web cubren únicamente las tareas y horas o alcance definidos en la propuesta correspondiente. Salvo pacto expreso por escrito, no se garantizan tiempos de respuesta críticos (SLA) ni soporte 24/7.',
            'Para planes recurrentes, las condiciones de periodicidad, renovación, actualización de tarifas y preaviso de baja se fijarán en cada contrato: [definir plazo de preaviso y permanencia, si existe].',
          ],
        },
        {
          id: 'seo-aeo-expectativas',
          number: '07',
          title: 'Alcance realista en servicios de SEO y AEO',
          paragraphs: [
            'Los trabajos de SEO y AEO constituyen obligaciones de medios orientadas a mejorar la estructura técnica, la claridad semántica, los datos estructurados y la calidad informativa del sitio.',
            'Ningún proveedor puede garantizar posiciones específicas en buscadores, volúmenes concretos de tráfico ni menciones o recomendaciones en sistemas de respuesta con IA, ya que dependen de algoritmos y factores externos ajenos a la agencia.',
          ],
        },
        {
          id: 'cancelaciones-propiedad',
          number: '08',
          title: 'Cancelaciones, cesión de derechos y propiedad intelectual',
          paragraphs: [
            'En caso de cancelación anticipada por cualquiera de las partes, se regulará la liquidación del trabajo efectivamente realizado hasta la fecha conforme a [política de cancelación y preaviso pendiente de definir]. Si en algún supuesto interviene una persona consumidora o usuaria, se respetarán los derechos legales imperativos aplicables.',
            'Salvo pacto distinto, la cesión de derechos de uso o titularidad sobre los entregables específicos desarrollados para el cliente se producirá [tras el abono íntegro de los importes acordados], excluyendo herramientas previas, librerías de terceros o software libre sujetos a sus propias licencias.',
          ],
        },
        {
          id: 'responsabilidades-ley',
          number: '09',
          title: 'Responsabilidades, confidencialidad y resolución de controversias',
          paragraphs: [
            'El cliente garantiza disponer de los derechos y autorizaciones sobre los textos, imágenes, marcas, bases de datos y contenidos legales que aporte para su proyecto. Ambas partes se comprometen a mantener confidencial la información sensible intercambiada durante la colaboración.',
            'Cualquier límite de responsabilidad se ajustará a [cláusula de limitación revisada por asesoría legal], sin excluir responsabilidades legalmente irrenunciables. La ley aplicable y jurisdicción competente serán [legislación y juzgados competentes pendientes de confirmar, respetando el fuero imperativo en caso de personas consumidoras].',
          ],
        },
      ],
    },
  },
  en: {
    legalNotice: {
      routeId: 'legalNotice',
      eyebrow: 'Legal framework · Provisional draft',
      title: 'Legal notice',
      lead: 'General ownership and identification details for this website prepared for Spanish and EU LSSI-CE requirements. This document is a provisional draft awaiting final details and legal review.',
      draftBannerTitle: 'Provisional draft — legal review and real details required',
      draftBannerBody:
        'This document is a structural draft only. It does not constitute legal advice or certify compliance. Replace every bracketed [ ] placeholder and have qualified counsel review it before publishing.',
      metaItems: [
        {label: 'Version', value: '[Draft v0.1]'},
        {label: 'Last reviewed', value: '[DD/MM/YYYY]'},
        {label: 'Target framework', value: 'Spain / EU (LSSI-CE)'},
        {label: 'Index status', value: 'Noindex until approved'},
      ],
      tocHeading: 'Contents',
      relatedHeading: 'Other legal pages',
      relatedNote:
        'Also review how personal data is processed, the live cookie and storage audit, and the draft service terms.',
      contactCtaLabel: 'Go to contact',
      sections: [
        {
          id: 'identificacion-titular',
          number: '01',
          title: 'Website owner identification',
          paragraphs: [
            'In line with the general information duties under Spain’s Information Society Services Act (Law 34/2002, LSSI-CE, Article 10), the owner identification details are structured below:',
          ],
          table: {
            caption: 'Website owner identification (placeholders to be completed)',
            headers: ['Field', 'Value / placeholder'],
            rows: [
              ['Trading name', '[Agency Name]'],
              ['Legal entity or full individual name', '[Legal Entity / Owner Name]'],
              ['Tax / VAT ID (NIF / CIF)', '[Tax ID pending]'],
              ['Registered or business address', '[Full street address, postal code, city, country]'],
              ['Contact email', '[email@domain.com]'],
              ['Contact telephone', '[Phone]'],
              ['Primary domain', 'https://[domain.com]'],
              [
                'Commercial Registry details (if applicable)',
                '[Registry, volume, book, page, sheet / or state not applicable]',
              ],
              [
                'Regulated profession or license (if applicable)',
                '[Not applicable / specify if required]',
              ],
            ],
          },
        },
        {
          id: 'objeto-alcance',
          number: '02',
          title: 'Purpose and scope',
          paragraphs: [
            'This website provides information about the digital services offered by [Agency Name]—professional business websites, custom digital solutions and applications, website maintenance and improvements, and SEO and AEO services—and provides enquiry channels.',
            'Browsing this website does not create a client or contractual relationship. Any paid engagement is governed strictly by a written proposal or agreement accepted by both parties.',
          ],
        },
        {
          id: 'condiciones-uso',
          number: '03',
          title: 'Permitted use and visitor obligations',
          paragraphs: [
            'Visitors agree to use this website lawfully, in good faith, and without harming the site or third parties, and specifically agree not to:',
          ],
          bullets: [
            'Use the website for unlawful purposes or activities that infringe third-party rights.',
            'Introduce malicious code or attempt to disrupt availability, hosting, or security.',
            'Submit false information or third-party personal data without authorization once enquiry channels are live.',
            'Reproduce, distribute, or commercially reuse protected materials without express permission.',
          ],
        },
        {
          id: 'propiedad-intelectual',
          number: '04',
          title: 'Intellectual and industrial property',
          paragraphs: [
            'Unless stated otherwise, the visual design, layout, original copy, custom source code, and proprietary graphics on this website belong to [Legal Entity / Owner Name] or are used under valid license.',
            'Portfolio entries currently displayed on this site are clearly labeled placeholder concepts and do not represent real client brands or commissions. Any future authorized client work or third-party assets will remain subject to their respective rights and licenses.',
          ],
        },
        {
          id: 'responsabilidad',
          number: '05',
          title: 'Disclaimer and liability limits',
          paragraphs: [
            'Reasonable care is taken to keep website information accurate and available, though uninterrupted access or freedom from external technical disruptions cannot be guaranteed.',
            'Descriptions of SEO, AEO, or digital services do not guarantee search engine rankings or mentions inside AI answer systems. [Agency Name] is not liable for misuse of published information or events beyond its reasonable control, to the extent permitted by applicable law.',
          ],
        },
        {
          id: 'enlaces-externos',
          number: '06',
          title: 'External links',
          paragraphs: [
            'This website currently does not embed third-party advertising widgets, maps, or tracking players. If external links are added in the future, the owner does not control their content or privacy practices, and visitors should review each external site’s own terms.',
          ],
        },
        {
          id: 'comunicaciones-electronicas',
          number: '07',
          title: 'Contact channels and current form status',
          paragraphs: [
            'Until an authorized server or mail endpoint is explicitly configured, the website contact form does not transmit messages automatically or store submissions. Enquiries prior to launch should be directed to the confirmed channel published at [email@domain.com].',
            'Unsolicited commercial emails are not sent in breach of applicable e-privacy and LSSI-CE rules.',
          ],
        },
        {
          id: 'modificaciones-ley-aplicable',
          number: '08',
          title: 'Updates, governing law, and jurisdiction',
          paragraphs: [
            'This notice may be updated to reflect regulatory, technical, or business changes.',
            'Use of this website is governed by [applicable law, e.g., Spanish law], and disputes shall be submitted to [competent courts, subject to mandatory consumer venue rules where applicable], pending confirmation by legal counsel.',
          ],
        },
      ],
    },
    privacyPolicy: {
      routeId: 'privacyPolicy',
      eyebrow: 'Data protection · Provisional draft',
      title: 'Privacy policy',
      lead: 'Provisional draft structured for the EU GDPR (Regulation 2016/679) and Spain’s LOPDGDD (Organic Law 3/2018). Missing controller, provider, and retention details remain explicitly bracketed.',
      draftBannerTitle: 'Provisional draft — legal review and real details required',
      draftBannerBody:
        'This policy reflects only the real technical state observed on this site today (no cookies, no analytics, and an unconnected form), with placeholders for the hosting, email, and retention decisions to be confirmed before launch.',
      metaItems: [
        {label: 'Version', value: '[Draft v0.1]'},
        {label: 'Last reviewed', value: '[DD/MM/YYYY]'},
        {label: 'Target framework', value: 'EU GDPR & Spanish LOPDGDD'},
        {label: 'Index status', value: 'Noindex until approved'},
      ],
      tocHeading: 'Contents',
      relatedHeading: 'Other legal pages',
      relatedNote:
        'Review the legal notice, the actual cookie and storage audit, and the draft service terms.',
      contactCtaLabel: 'Go to contact',
      sections: [
        {
          id: 'responsable',
          number: '01',
          title: 'Data controller',
          paragraphs: [
            'The controller responsible for personal data processed through this website or its enquiry channels is:',
          ],
          table: {
            caption: 'Data controller identification (to be completed before launch)',
            headers: ['Field', 'Value / placeholder'],
            rows: [
              ['Controller', '[Legal Entity / Owner Name]'],
              ['Tax / VAT ID (NIF / CIF)', '[Tax ID pending]'],
              ['Postal address', '[Full street address, city, country]'],
              ['Privacy / contact email', '[email@domain.com]'],
              ['Telephone', '[Phone]'],
              [
                'Data Protection Officer (if required)',
                '[Not required / add contact if designated]',
              ],
            ],
          },
        },
        {
          id: 'datos-recogidos',
          number: '02',
          title: 'Personal data collected (and current state)',
          paragraphs: [
            'In its current build, this website sets no tracking cookies, stores nothing persistently in browser storage, and does not transmit contact form entries to any backend server.',
            'Once a live contact endpoint is enabled—or when you write directly to [email@domain.com]—the following categories of personal data may be processed:',
          ],
          bullets: [
            'Identification and contact details: name, email address, and optional company or organization.',
            'Enquiry details: selected service lines, optional project stage, and any details voluntarily shared in your message.',
            'Basic server and security request logs (such as IP address, timestamp, and HTTP metadata) as handled by [Final hosting provider].',
          ],
          note: 'Please do not include special-category personal data (health, political beliefs, biometric data, etc.) in general project enquiries.',
        },
        {
          id: 'finalidades-bases',
          number: '03',
          title: 'Purposes and legal bases',
          table: {
            caption: 'Provisional processing matrix (confirm with legal counsel)',
            headers: ['Purpose', 'Legal basis (GDPR)', 'Notes'],
            rows: [
              [
                'Responding to enquiries and preparing requested project proposals.',
                'Art. 6(1)(b) (pre-contractual steps requested by the data subject) and/or Art. 6(1)(f) (legitimate interest).',
                'Applies once the contact endpoint is connected or direct email is used.',
              ],
              [
                'Delivering, invoicing, and supporting contracted projects.',
                'Art. 6(1)(b) (contract performance) and Art. 6(1)(c) (tax/accounting legal obligation).',
                'Governed by the accepted proposal or contract.',
              ],
              [
                'Maintaining website security and availability.',
                'Art. 6(1)(f) (legitimate interest in securing infrastructure).',
                'Handled via [Final hosting provider] logs.',
              ],
              [
                'Optional analytics or marketing communications (if added later).',
                'Not active today. Would require prior explicit consent (Art. 6(1)(a)).',
                'This policy must be updated before any such tool is turned on.',
              ],
            ],
          },
        },
        {
          id: 'conservacion',
          number: '04',
          title: 'Retention periods',
          paragraphs: [
            'Personal data is retained only as long as needed for its stated purpose and applicable legal obligations:',
          ],
          bullets: [
            'Unconverted enquiries and quotes: [specify duration, e.g., while handling the request and up to X months after last contact].',
            'Client contracts and invoices: for the duration of the engagement and blocked thereafter for statutory tax, commercial, and accounting retention periods ([e.g., 4–6 years under Spanish rules; confirm with advisor]).',
            'Technical server logs: according to the retention policy configured at [Final hosting provider / days].',
          ],
        },
        {
          id: 'destinatarios-encargados',
          number: '05',
          title: 'Recipients and processors',
          paragraphs: [
            'Personal data is not sold or disclosed to third parties except where legally required or necessary to deliver a requested service. No analytics, advertising, or CRM platforms are connected in this codebase.',
            'Prior to launch, list every real processor engaged under a GDPR Article 28 data processing agreement:',
          ],
          bullets: [
            'Web hosting and CDN: [Final hosting provider and server region].',
            'Corporate email service: [Final email provider].',
            'Contact form backend / endpoint (if VITE_CONTACT_ENDPOINT is configured): [Final receiving service].',
            'Accounting / invoicing advisor (contracted clients only): [Specify provider or mark not applicable].',
          ],
        },
        {
          id: 'transferencias-internacionales',
          number: '06',
          title: 'International data transfers',
          paragraphs: [
            'To avoid automatic third-party IP transfers on initial page load, external Google Fonts links have been removed from this website in favor of native operating-system fonts.',
            'Once hosting, email, and form delivery providers are chosen, verify whether any processor transfers personal data outside the European Economic Area (EEA). If so, specify the applicable Chapter V GDPR safeguard (EU adequacy decision, Standard Contractual Clauses, etc.) or explicitly confirm that [no international transfers occur].',
          ],
        },
        {
          id: 'derechos-usuarios',
          number: '07',
          title: 'Your privacy rights',
          paragraphs: [
            'Under the GDPR and Spanish LOPDGDD, data subjects may request to exercise their rights to:',
          ],
          bullets: [
            'Access personal data and confirm whether it is being processed.',
            'Rectify inaccurate or incomplete information.',
            'Erase data where no longer required for the original purpose.',
            'Restrict processing in the circumstances defined by law.',
            'Object to processing based on legitimate interest, subject to overriding grounds.',
            'Portability of data processed automatically where legally applicable.',
            'Withdraw consent at any time without affecting prior lawful processing.',
          ],
          note: 'To exercise any right, write to [email@domain.com] (or [Full postal address]) indicating the right requested. Reasonable proof of identity may be asked only where justified.',
        },
        {
          id: 'reclamaciones',
          number: '08',
          title: 'Right to lodge a complaint',
          paragraphs: [
            'If you believe your data has been handled improperly, you may lodge a complaint with your supervisory authority. In Spain, this is the Agencia Española de Protección de Datos (AEPD) at www.aepd.es ([verify the competent authority if your main establishment or residence is in another EU/EEA country]).',
          ],
        },
        {
          id: 'seguridad-cambios',
          number: '09',
          title: 'Security measures and updates',
          paragraphs: [
            'Appropriate technical and organizational safeguards will be maintained in production ([confirm HTTPS/TLS, access controls, and backups in live hosting]).',
            'This policy will be updated before connecting forms, analytics, third-party tools, or any new processing activity.',
          ],
        },
      ],
    },
    cookiePolicy: {
      routeId: 'cookiePolicy',
      eyebrow: 'Technical audit · Provisional draft',
      title: 'Cookie policy',
      lead: 'A factual audit based on the technologies actually detected in this website’s source code—no artificial trackers and no unnecessary popup banners.',
      draftBannerTitle: 'Provisional draft — verify after hosting and live integrations are selected',
      draftBannerBody:
        'This inventory reflects the current codebase only (zero cookies, zero browser storage keys, and zero external font or tracking requests). Re-check in the live production environment if your host, CDN, or future integrations add storage or cookies.',
      metaItems: [
        {label: 'Version', value: '[Draft v0.1]'},
        {label: 'Last code audit', value: '[DD/MM/YYYY]'},
        {label: 'Active cookies detected', value: '0 (none)'},
        {label: 'Index status', value: 'Noindex until approved'},
      ],
      tocHeading: 'Contents',
      relatedHeading: 'Other legal pages',
      relatedNote:
        'Also review the legal notice, privacy policy, and provisional service terms.',
      contactCtaLabel: 'Go to contact',
      showCookieManagerButton: true,
      cookieManagerButtonLabel: 'Inspect cookie preference status',
      cookieManagerHelper:
        'No consent popup is shown on arrival because no non-essential cookies or tracking scripts are currently active.',
      sections: [
        {
          id: 'que-son-cookies',
          number: '01',
          title: 'What are cookies and similar technologies?',
          paragraphs: [
            'Cookies are small text files stored in your browser by a website. Similar technologies include localStorage, sessionStorage, IndexedDB, and third-party network requests that expose technical metadata such as your IP address.',
            'Under Article 22.2 of Spain’s LSSI-CE and EU ePrivacy guidance, prior consent is required only for storage or tracking that is not strictly necessary to deliver the service requested by the visitor.',
          ],
        },
        {
          id: 'auditoria-actual',
          number: '02',
          title: 'Actual technologies detected on this website',
          paragraphs: [
            'Based on inspection of the current source code and static assets, here is the complete technical inventory:',
          ],
          table: {
            caption: 'Live audit of cookies, browser storage, and external requests',
            headers: ['Technology / resource', 'Category', 'Purpose', 'Duration / status'],
            rows: [
              [
                'First- or third-party cookies (document.cookie)',
                'None',
                'Application code neither sets nor reads any browser cookie.',
                'Not applicable (0 active)',
              ],
              [
                'localStorage / sessionStorage / IndexedDB',
                'None',
                'No keys are currently written to browser storage.',
                'Not applicable (0 keys)',
              ],
              [
                'System fonts (Google Fonts removed)',
                'Local only',
                'External font requests have been removed; text renders with native OS fonts with zero third-party calls.',
                '0 external requests',
              ],
              [
                'Analytics, ads, pixels, maps, or chat widgets',
                'Not installed',
                'No Google Analytics, Tag Manager, Meta Pixel, embedded maps, or third-party chat scripts exist.',
                'Not applicable (disabled)',
              ],
              [
                'Contact form delivery (VITE_CONTACT_ENDPOINT)',
                'On-demand functional',
                'Sends an HTTP POST only if you submit the form AND an HTTPS or /api/ endpoint is configured at build time.',
                'Not currently configured',
              ],
              [
                'Potential hosting / CDN technical cookies',
                'To verify in production',
                'Some hosts or firewalls may set strictly technical security or load-balancing cookies.',
                '[Verify with final host]',
              ],
            ],
          },
        },
        {
          id: 'por-que-no-hay-banner',
          number: '03',
          title: 'Why there is no consent popup today',
          paragraphs: [
            'Because this website runs no non-essential cookies, tracking storage, or third-party analytics. Displaying an accept/reject popup when nothing optional exists only creates friction without a genuine legal or technical trigger.',
            'An accessible Cookie Preference Manager is already built into the site in an inactive state. If optional preferences, analytics, or marketing tools are explicitly registered in the future, equal-prominence Accept, Reject, and Configure controls will automatically activate and block optional loading until valid consent is given.',
          ],
        },
        {
          id: 'gestion-futura',
          number: '04',
          title: 'Categories reserved for future services',
          bullets: [
            'Necessary (always active if needed): strictly required for security, page delivery, or storing a consent choice.',
            'Preferences (0 services today): would store optional UI preferences if ever introduced.',
            'Analytics (0 services today): audience measurement, blocked until explicit opt-in consent.',
            'Marketing (0 services today): advertising or profiling; none is performed.',
          ],
          note: 'Only if a non-essential service is registered later will the technical storage key (agency_cookie_consent_v1) save your choice for [duration to define before launch, e.g., 6–12 months]. Nothing is written today.',
        },
        {
          id: 'control-navegador',
          number: '05',
          title: 'Browser-level controls',
          paragraphs: [
            'Although this site sets no cookies today, you can always inspect, block, or clear cookies and site storage in your browser settings (Chrome, Safari, Firefox, Edge, and others).',
          ],
        },
        {
          id: 'actualizaciones-cookies',
          number: '06',
          title: 'Policy updates',
          paragraphs: [
            'Before adding external fonts, analytics, embedded video/maps, chat widgets, or hosting-level tracking cookies, this table and the preference registry must be audited and updated prior to launch.',
          ],
        },
      ],
    },
    termsOfService: {
      routeId: 'termsOfService',
      eyebrow: 'Service terms · Provisional draft',
      title: 'Terms of service',
      lead: 'Provisional engagement framework for the agency’s eight service areas. All open commercial policies remain clearly bracketed pending definition and legal review.',
      draftBannerTitle: 'Provisional draft — finalize commercial policies and legal review',
      draftBannerBody:
        'These terms intentionally avoid inventing prices, turnaround guarantees, cancellation fees, or SLAs. Fill in your confirmed commercial policies and have legal counsel review them before contracting with clients.',
      metaItems: [
        {label: 'Version', value: '[Draft v0.1]'},
        {label: 'Last reviewed', value: '[DD/MM/YYYY]'},
        {label: 'Covered services', value: 'Web, Apps, Maintenance, SEO/AEO, Social, Photo/Video, Merchandising & AI'},
        {label: 'Index status', value: 'Noindex until approved'},
      ],
      tocHeading: 'Contents',
      relatedHeading: 'Other legal pages',
      relatedNote:
        'Also review the legal notice, privacy policy, and cookie audit.',
      contactCtaLabel: 'Request a proposal',
      sections: [
        {
          id: 'objeto-servicios',
          number: '01',
          title: 'Scope of services',
          paragraphs: [
            'These draft terms outline the general framework for contracting the eight service lines offered by [Legal Entity / Owner Name] (“[Agency Name]”):',
          ],
          bullets: [
            'Professional websites for businesses.',
            'Custom digital solutions and applications.',
            'Website maintenance and improvements.',
            'SEO and AEO services.',
            'Social media and digital presence (paid advertising scoped separately).',
            'Photography, video, and content production (coordinated with external specialists where applicable).',
            'Merchandising and custom products (physical manufacturing via external suppliers).',
            'Artificial Intelligence & Virtual Assistants (informational website chatbot only; excludes automated bookings, CRM, order management, and external automation).',
          ],
          note: 'Each engagement is governed by a specific written quotation or statement of work. If terms conflict, the signed proposal prevails.',
        },
        {
          id: 'presupuestos-contratacion',
          number: '02',
          title: 'Quotations, validity, and acceptance',
          paragraphs: [
            'Fixed pricing is not published on the website because each engagement is scoped around real needs. Proposals specify included work, deliverables, exclusions, estimated timing, and total fee.',
            'Quotes remain valid for [number of days, e.g., 15 or 30 calendar days] unless stated otherwise. An agreement begins upon [written email confirmation / signed proposal and, where applicable, agreed deposit].',
          ],
        },
        {
          id: 'precios-pagos',
          number: '03',
          title: 'Fees, taxes, and payment schedule',
          bullets: [
            'Currency and tax: fees are quoted in [EUR / applicable currency], stating whether [VAT or other applicable taxes] are included or excluded.',
            'Payment schedule: [e.g., milestone splits, deposit + final balance, or monthly billing for ongoing care — define policy].',
            'Accepted payment methods: [bank transfer / other confirmed methods].',
            'Invoice due period: [number of days from invoice issue].',
            'Third-party costs (domains, hosting, licenses, APIs): [specify whether billed directly to the client or re-invoiced separately].',
          ],
        },
        {
          id: 'entrega-colaboracion',
          number: '04',
          title: 'Delivery timelines and client inputs',
          paragraphs: [
            'Estimated timelines depend on prompt start conditions and timely receipt of content, approvals, credentials, and feedback from the client.',
            'Delays in providing assets or feedback shift delivery dates proportionally. Handover and acceptance will be recorded via [confirmation email / handover checklist].',
          ],
        },
        {
          id: 'revisiones-cambios',
          number: '05',
          title: 'Revisions and scope changes',
          paragraphs: [
            'Each quotation states the included revision rounds within the agreed scope: [define revision policy, e.g., X included rounds within scope].',
            'Additional pages, features, integrations, or requests outside the initial scope are quoted separately before execution to avoid unexpected charges.',
          ],
        },
        {
          id: 'mantenimiento-soporte',
          number: '06',
          title: 'Maintenance and ongoing support',
          paragraphs: [
            'Maintenance and improvement work covers only the tasks, hours, or scope agreed in writing. Unless explicitly contracted, 24/7 support or guaranteed critical-incident SLAs are not included.',
            'For recurring arrangements, billing cadence, renewal rules, rate adjustments, and termination notice are specified per agreement: [define notice period and any minimum term].',
          ],
        },
        {
          id: 'seo-aeo-expectativas',
          number: '07',
          title: 'Realistic expectations for SEO and AEO',
          paragraphs: [
            'SEO and AEO engagements are best-efforts services aimed at improving technical foundations, semantic clarity, structured data, and answer-ready content.',
            'No provider can guarantee specific search rankings, traffic volume, or automated AI citations, as third-party algorithms and external factors remain outside the agency’s control.',
          ],
        },
        {
          id: 'cancelaciones-propiedad',
          number: '08',
          title: 'Cancellations and intellectual property',
          paragraphs: [
            'Early termination by either party settles fees for work genuinely completed up to the notice date under [cancellation and notice policy to be confirmed]. Where mandatory consumer rights apply, those statutory protections remain unaffected.',
            'Unless otherwise agreed, transfer of usage rights or ownership over bespoke deliverables takes effect [upon full payment of all agreed fees], excluding pre-existing tools, third-party libraries, and open-source software governed by their own licenses.',
          ],
        },
        {
          id: 'responsabilidades-ley',
          number: '09',
          title: 'Responsibilities, confidentiality, and governing law',
          paragraphs: [
            'The client confirms they hold necessary rights over copy, images, trademarks, datasets, and legal notices supplied for the project. Both parties agree to treat non-public business information confidentially.',
            'Any liability cap is subject to [counsel-reviewed limitation clause], without excluding non-waivable statutory liability. Governing law and competent courts shall be [applicable law and jurisdiction pending confirmation, respecting mandatory consumer venues where applicable].',
          ],
        },
      ],
    },
  },
};

export const LEGAL_UI_COPY: Record<Locale, LegalUiCopy> = {
  'es-ES': {
    footerLinks: {
      legalNotice: 'Aviso legal',
      privacyPolicy: 'Política de privacidad',
      cookiePolicy: 'Política de cookies',
      termsOfService: 'Condiciones de contratación',
    },
    cookiePreferencesTrigger: 'Preferencias de cookies',
    contactPrivacyNotice: {
      heading: 'Información básica de protección de datos (borrador)',
      lead: 'Al usar este formulario (una vez conectado el servidor de envío), se aplicará la siguiente información:',
      items: [
        {label: 'Responsable', value: '[Razón social o nombre del titular]'},
        {
          label: 'Finalidad',
          value: 'Atender tu consulta y, si lo solicitas, preparar una propuesta o presupuesto.',
        },
        {
          label: 'Base legal',
          value: 'Medidas precontractuales a petición tuya e interés legítimo en responder.',
        },
        {
          label: 'Derechos',
          value:
            'Acceso, rectificación, supresión, oposición, limitación y portabilidad en [correo@dominio.com].',
        },
      ],
      linksPrefix: 'Consulta los borradores legales:',
      privacyLinkLabel: 'Política de privacidad',
      legalLinkLabel: 'Aviso legal',
      cookiesLinkLabel: 'Política de cookies',
      unconnectedNote:
        'Actualmente el formulario no transmite ni guarda datos en ningún servidor; los campos solo se validan en tu navegador.',
    },
    consentManager: {
      bannerEyebrow: 'Privacidad y cookies',
      bannerTitle: 'Tú decides qué tecnologías opcionales permitir',
      bannerBody:
        'Utilizamos solo las funciones estrictamente necesarias. Con tu permiso, podríamos activar categorías opcionales para mejorar el sitio. Puedes aceptar todas, rechazar las no esenciales o configurar tus preferencias con la misma facilidad.',
      acceptAllLabel: 'Aceptar todas',
      rejectAllLabel: 'Rechazar no esenciales',
      configureLabel: 'Configurar',
      modalEyebrow: 'Gestión de privacidad',
      modalTitle: 'Preferencias de cookies y almacenamiento',
      modalCloseLabel: 'Cerrar preferencias de cookies',
      modalCloseBackdropLabel: 'Cerrar ventana de preferencias de cookies',
      inactiveNoticeTitle: 'No hay cookies ni rastreadores no esenciales activos',
      inactiveNoticeBody:
        'La auditoría actual del código confirma que este sitio no establece cookies, no guarda datos en localStorage/sessionStorage y no realiza peticiones a fuentes ni analítica externa. Por eso no mostramos ningún banner emergente.',
      activeNoticeBody:
        'Ninguna categoría no esencial se activa antes de tu consentimiento explícito. Puedes cambiar o retirar tu elección en cualquier momento.',
      alwaysActiveLabel: 'Siempre activa',
      noServicesLabel: '0 servicios instalados actualmente',
      categoryCopy: {
        necessary: {
          title: 'Estrictamente necesarias',
          description:
            'Imprescindibles para la navegación básica, seguridad del servidor o recordar una decisión de consentimiento si alguna vez existieran rastreadores opcionales.',
        },
        preferences: {
          title: 'Preferencias',
          description: 'Permitirían recordar ajustes opcionales elegidos por la persona usuaria.',
        },
        analytics: {
          title: 'Analítica',
          description:
            'Ayudarían a medir el uso agregado del sitio. Nunca se cargan sin consentimiento previo.',
        },
        marketing: {
          title: 'Marketing',
          description:
            'Destinadas a publicidad o seguimiento comercial. Actualmente no se realiza ninguna actividad de marketing.',
        },
      },
      auditSummaryHeading: 'Resumen técnico detectado hoy',
      auditSummaryItems: [
        {label: 'Cookies activas', value: '0'},
        {label: 'Claves en almacenamiento local', value: '0'},
        {label: 'Fuentes externas / trackers', value: '0'},
        {label: 'Endpoint de formulario', value: 'Sin configurar'},
      ],
      saveSelectionLabel: 'Guardar selección',
      closeLabel: 'Cerrar',
      savedFeedback: 'Preferencias guardadas.',
      rejectedFeedback: 'Solo se mantienen funciones necesarias.',
      acceptedFeedback: 'Todas las categorías opcionales permitidas.',
      policyLinkLabel: 'Leer política de cookies',
      toggleOnLabel: 'Permitida',
      toggleOffLabel: 'Bloqueada',
    },
  },
  en: {
    footerLinks: {
      legalNotice: 'Legal notice',
      privacyPolicy: 'Privacy policy',
      cookiePolicy: 'Cookie policy',
      termsOfService: 'Terms of service',
    },
    cookiePreferencesTrigger: 'Cookie preferences',
    contactPrivacyNotice: {
      heading: 'Layered privacy information (draft)',
      lead: 'Once a live submission endpoint is connected, the following basic data protection terms apply:',
      items: [
        {label: 'Controller', value: '[Legal Entity / Owner Name]'},
        {
          label: 'Purpose',
          value: 'Responding to your enquiry and preparing a proposal when requested.',
        },
        {
          label: 'Legal basis',
          value: 'Pre-contractual steps at your request and legitimate interest in replying.',
        },
        {
          label: 'Rights',
          value:
            'Access, rectification, erasure, objection, restriction, and portability via [email@domain.com].',
        },
      ],
      linksPrefix: 'Review the draft legal pages:',
      privacyLinkLabel: 'Privacy policy',
      legalLinkLabel: 'Legal notice',
      cookiesLinkLabel: 'Cookie policy',
      unconnectedNote:
        'Currently this form does not transmit or store data on any server; validation runs locally in your browser only.',
    },
    consentManager: {
      bannerEyebrow: 'Privacy & cookies',
      bannerTitle: 'Choose which optional technologies to allow',
      bannerBody:
        'Only strictly necessary features run by default. Optional categories are never activated without valid consent. You can accept all, reject non-essential technologies, or configure each category equally.',
      acceptAllLabel: 'Accept all',
      rejectAllLabel: 'Reject non-essential',
      configureLabel: 'Configure',
      modalEyebrow: 'Privacy controls',
      modalTitle: 'Cookie and storage preferences',
      modalCloseLabel: 'Close cookie preferences',
      modalCloseBackdropLabel: 'Close cookie preferences backdrop',
      inactiveNoticeTitle: 'No non-essential cookies or trackers are active',
      inactiveNoticeBody:
        'The current code audit confirms this website sets zero cookies, writes zero browser storage keys, and makes zero external font or analytics requests. No arrival popup banner is shown.',
      activeNoticeBody:
        'No non-essential category loads before explicit consent. You can update or withdraw your choice at any time.',
      alwaysActiveLabel: 'Always active',
      noServicesLabel: '0 services currently installed',
      categoryCopy: {
        necessary: {
          title: 'Strictly necessary',
          description:
            'Essential for basic delivery, server security, or remembering a consent choice if optional trackers are ever added.',
        },
        preferences: {
          title: 'Preferences',
          description: 'Would remember optional display preferences chosen by the visitor.',
        },
        analytics: {
          title: 'Analytics',
          description:
            'Would measure aggregated site usage. Never loaded without prior opt-in consent.',
        },
        marketing: {
          title: 'Marketing',
          description:
            'Used for advertising or behavioral tracking. No marketing tracking exists on this site.',
        },
      },
      auditSummaryHeading: 'Live technical audit snapshot',
      auditSummaryItems: [
        {label: 'Active cookies', value: '0'},
        {label: 'Browser storage keys', value: '0'},
        {label: 'External fonts / trackers', value: '0'},
        {label: 'Form delivery endpoint', value: 'Unconfigured'},
      ],
      saveSelectionLabel: 'Save selection',
      closeLabel: 'Close',
      savedFeedback: 'Preferences saved.',
      rejectedFeedback: 'Only necessary functionality remains active.',
      acceptedFeedback: 'All optional categories allowed.',
      policyLinkLabel: 'Read cookie policy',
      toggleOnLabel: 'Allowed',
      toggleOffLabel: 'Blocked',
    },
  },
};
