import { useEffect, useId, useRef, useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send
} from 'lucide-react';

import { contact } from '../data/contact';
import Reveal from '../components/home/Reveal';

import '../styles/home.css';
import '../styles/contact.css';

/* ======================================
   Campos y reglas
====================================== */

const needs = [
  'Diagnóstico de planta',
  'Automatización industrial',
  'Integración OT/IT (SCADA, MES, ERP)',
  'Gemelo digital o simulación',
  'Celda robotizada',
  'Evaluación económica de un proyecto',
  'Otro'
];

const industries = [
  'Alimentos y bebidas',
  'Lácteos',
  'Farmacéutica y cosmética',
  'Química y procesos',
  'Manufactura discreta',
  'Otra'
];

interface FormValues {
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  need: string;
  industry: string;
  message: string;
  consent: boolean;
  website: string; // trampa para robots: debe quedar vacía
}

type FieldName = Exclude<keyof FormValues, 'website'>;
type Errors = Partial<Record<FieldName, string>>;

const empty: FormValues = {
  name: '',
  company: '',
  role: '',
  email: '',
  phone: '',
  need: '',
  industry: '',
  message: '',
  consent: false,
  website: ''
};

const MESSAGE_MIN = 20;
const MESSAGE_MAX = 1500;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const company = values.company.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Escribe tu nombre.';
  else if (name.length < 3) errors.name = 'El nombre debe tener al menos 3 letras.';

  if (!company) errors.company = 'Escribe el nombre de la empresa o planta.';

  if (!email) errors.email = 'Escribe tu correo para poder responderte.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Revisa el correo: debe tener la forma nombre@empresa.com.';

  if (phone && !PHONE_RE.test(phone)) {
    errors.phone = 'Usa solo números, espacios y el signo +. Ej.: +57 300 123 4567.';
  }

  if (!values.need) errors.need = 'Elige qué necesitas.';

  if (!message) errors.message = 'Cuéntanos qué necesitas.';
  else if (message.length < MESSAGE_MIN) {
    errors.message = `Escribe al menos ${MESSAGE_MIN} caracteres para entender tu caso.`;
  } else if (message.length > MESSAGE_MAX) {
    errors.message = `El mensaje supera los ${MESSAGE_MAX} caracteres.`;
  }

  if (!values.consent) {
    errors.consent = 'Necesitamos tu autorización para usar estos datos y responderte.';
  }

  return errors;
}

const fieldOrder: FieldName[] = [
  'name', 'company', 'role', 'email', 'phone', 'need', 'industry', 'message', 'consent'
];

const labels: Record<FieldName, string> = {
  name: 'Nombre',
  company: 'Empresa',
  role: 'Cargo',
  email: 'Correo',
  phone: 'Teléfono',
  need: 'Qué necesitas',
  industry: 'Industria',
  message: 'Mensaje',
  consent: 'Autorización de datos'
};

const faqs = [
  {
    q: '¿Tengo que invertir en todo el proyecto de una vez?',
    a: 'No. Trabajamos por etapas y cada una termina en una compuerta con criterios medibles. Si no se cumplen, te detienes con la ingeniería ya recibida y sin comprar equipos.'
  },
  {
    q: '¿Sirve si mi planta tiene equipos antiguos?',
    a: 'Sí. El diagnóstico parte de cómo opera hoy la planta, y el MES puede registrar el estado y los paros también de los equipos que ya tienes.'
  },
  {
    q: '¿IntegraMotion vende o instala equipos?',
    a: 'No. Hacemos la ingeniería, la integración y la gerencia del proyecto. La compra, el montaje y las obras los hacen terceros que tú contratas, y nosotros los especificamos y supervisamos.'
  }
];

/* ======================================
   Página
====================================== */

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [values, setValues] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [submitted, setSubmitted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Tras un envío con errores, el foco va al resumen (ya visible)
  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus();
  }, [attempt]);
  const formId = useId();

  const hasChannel = Boolean(contact.formspreeId || contact.email);
  const visibleErrors = (Object.keys(errors) as FieldName[]).filter(
    key => submitted || touched[key]
  );

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = event.target;
    const next = {
      ...values,
      [name]: type === 'checkbox' ? (event.target as HTMLInputElement).checked : value
    };
    setValues(next);
    // Si el campo ya mostraba un error, se revalida al escribir
    if (touched[name as FieldName] || submitted) setErrors(validate(next));
  };

  const blur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = event.target.name as FieldName;
    setTouched(current => ({ ...current, [name]: true }));
    setErrors(validate(values));
  };

  const fieldProps = (name: FieldName) => {
    const show = Boolean(errors[name] && (submitted || touched[name]));
    return {
      id: `${formId}-${name}`,
      name,
      onChange: update,
      onBlur: blur,
      'aria-invalid': show || undefined,
      'aria-describedby': show ? `${formId}-${name}-error` : undefined
    };
  };

  const errorFor = (name: FieldName) =>
    errors[name] && (submitted || touched[name]) ? (
      <p className="ct-error" id={`${formId}-${name}-error`}>
        <AlertCircle size={15} aria-hidden="true" />
        {errors[name]}
      </p>
    ) : null;

  const buildBody = () => {
    const lines: [string, string][] = [
      ['Nombre', values.name.trim()],
      ['Empresa', values.company.trim()],
      ['Cargo', values.role.trim()],
      ['Correo', values.email.trim()],
      ['Teléfono', values.phone.trim()],
      ['Necesidad', values.need],
      ['Industria', values.industry]
    ];
    const header = lines
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\n');
    return `${header}\n\n${values.message.trim()}`;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return; // evita el doble envío

    setSubmitted(true);
    const found = validate(values);
    setErrors(found);

    const first = fieldOrder.find(key => found[key]);
    if (first) {
      setAttempt(current => current + 1);
      return;
    }

    // Un robot llenó el campo oculto: se simula éxito y no se envía nada
    if (values.website) {
      setStatus('sent');
      return;
    }

    if (contact.formspreeId) {
      setStatus('sending');
      try {
        const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nombre: values.name.trim(),
            empresa: values.company.trim(),
            cargo: values.role.trim(),
            email: values.email.trim(),
            telefono: values.phone.trim(),
            necesidad: values.need,
            industria: values.industry,
            mensaje: values.message.trim(),
            _subject: `Solicitud web: ${values.need} · ${values.company.trim()}`
          })
        });
        if (!response.ok) throw new Error(String(response.status));
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }

    if (contact.email) {
      const subject = `Solicitud web: ${values.need} · ${values.company.trim()}`;
      window.location.href =
        `mailto:${contact.email}?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(buildBody())}`;
      setStatus('sent');
      return;
    }

    setStatus('error');
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setStatus('idle');
  };

  const messageLength = values.message.trim().length;

  return (
    <div className="ct-page">
      {/* Encabezado */}
      <section className="ct-hero" aria-labelledby="contact-title">
        <div className="container">
          <p className="ct-kicker">Contacto</p>
          <h1 id="contact-title">Cuéntanos sobre tu planta</h1>
          <p className="v-lead">
            Escríbenos qué proceso quieres mejorar. Con esa
            información preparamos una primera conversación sobre
            por dónde empezar.
          </p>
        </div>
      </section>

      <section className="ct-main">
        <div className="container ct-layout">
          {/* Formulario */}
          <div className="ct-form-card">
            {status === 'sent' ? (
              <div className="ct-done" role="status">
                <CheckCircle2 size={44} aria-hidden="true" />
                <h2>
                  {contact.formspreeId ? 'Mensaje enviado' : 'Tu correo está listo para enviar'}
                </h2>
                <p>
                  {contact.formspreeId
                    ? `Gracias, ${values.name.trim().split(' ')[0] || 'recibimos tu mensaje'}. Te responderemos a ${values.email.trim()}.`
                    : 'Se abrió tu programa de correo con el mensaje escrito. Revísalo y presiona Enviar para que nos llegue.'}
                </p>
                {!contact.formspreeId && contact.email && (
                  <p className="ct-done__alt">
                    ¿No se abrió? Escríbenos directamente a{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                  </p>
                )}
                <button type="button" className="v-btn v-btn--ghost" onClick={reset}>
                  Escribir otro mensaje
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={submit} aria-labelledby="form-title">
                <h2 id="form-title" className="ct-form-title">
                  Envíanos tu solicitud
                </h2>
                <p className="ct-form-note">
                  Los campos con <span aria-hidden="true">*</span>
                  <span className="v-visually-hidden">asterisco</span> son obligatorios.
                </p>

                {/* Resumen de errores al intentar enviar */}
                <div
                  ref={summaryRef}
                  tabIndex={-1}
                  className={submitted && visibleErrors.length ? 'ct-summary' : 'ct-summary ct-summary--hidden'}
                  role="alert"
                >
                  {submitted && visibleErrors.length > 0 && (
                    <>
                      <p>
                        <AlertCircle size={18} aria-hidden="true" />
                        Revisa {visibleErrors.length === 1 ? 'este campo' : `estos ${visibleErrors.length} campos`}:
                      </p>
                      <ul>
                        {fieldOrder
                          .filter(key => errors[key])
                          .map(key => (
                            <li key={key}>
                              <a
                                href={`#${formId}-${key}`}
                                onClick={event => {
                                  event.preventDefault();
                                  document.getElementById(`${formId}-${key}`)?.focus();
                                }}
                              >
                                {labels[key]}: {errors[key]}
                              </a>
                            </li>
                          ))}
                      </ul>
                    </>
                  )}
                </div>

                {status === 'error' && (
                  <div className="ct-summary" role="alert">
                    <p>
                      <AlertCircle size={18} aria-hidden="true" />
                      {hasChannel
                        ? 'No pudimos enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.'
                        : 'El formulario todavía no tiene un correo de destino configurado.'}
                    </p>
                    {contact.email && (
                      <p className="ct-summary__alt">
                        También puedes escribirnos a{' '}
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                      </p>
                    )}
                  </div>
                )}

                <div className="ct-grid">
                  <div className="ct-field">
                    <label htmlFor={`${formId}-name`}>Nombre y apellido *</label>
                    <input
                      {...fieldProps('name')}
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      value={values.name}
                      required
                    />
                    {errorFor('name')}
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`${formId}-company`}>Empresa o planta *</label>
                    <input
                      {...fieldProps('company')}
                      type="text"
                      autoComplete="organization"
                      maxLength={100}
                      value={values.company}
                      required
                    />
                    {errorFor('company')}
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`${formId}-email`}>Correo *</label>
                    <input
                      {...fieldProps('email')}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={120}
                      placeholder="nombre@empresa.com"
                      value={values.email}
                      required
                    />
                    {errorFor('email')}
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`${formId}-phone`}>
                      Teléfono <span className="ct-optional">(opcional)</span>
                    </label>
                    <input
                      {...fieldProps('phone')}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={20}
                      placeholder="+57 300 123 4567"
                      value={values.phone}
                    />
                    {errorFor('phone')}
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`${formId}-role`}>
                      Cargo <span className="ct-optional">(opcional)</span>
                    </label>
                    <input
                      {...fieldProps('role')}
                      type="text"
                      autoComplete="organization-title"
                      maxLength={80}
                      value={values.role}
                    />
                  </div>

                  <div className="ct-field">
                    <label htmlFor={`${formId}-industry`}>
                      Industria <span className="ct-optional">(opcional)</span>
                    </label>
                    <div className="ct-select">
                      <select {...fieldProps('industry')} value={values.industry}>
                        <option value="">Selecciona una opción</option>
                        {industries.map(item => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                      <ChevronDown size={18} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="ct-field ct-field--full">
                    <label htmlFor={`${formId}-need`}>¿Qué necesitas? *</label>
                    <div className="ct-select">
                      <select {...fieldProps('need')} value={values.need} required>
                        <option value="">Selecciona una opción</option>
                        {needs.map(item => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                      <ChevronDown size={18} aria-hidden="true" />
                    </div>
                    {errorFor('need')}
                  </div>

                  <div className="ct-field ct-field--full">
                    <label htmlFor={`${formId}-message`}>Cuéntanos tu caso *</label>
                    <textarea
                      {...fieldProps('message')}
                      rows={6}
                      maxLength={MESSAGE_MAX}
                      placeholder="Qué proceso quieres mejorar, qué problema tienes hoy y, si lo sabes, en qué plazo."
                      value={values.message}
                      required
                    />
                    <div className="ct-field__foot">
                      {errorFor('message') ?? <span />}
                      <span
                        className={
                          messageLength > 0 && messageLength < MESSAGE_MIN
                            ? 'ct-count ct-count--low'
                            : 'ct-count'
                        }
                        aria-live="polite"
                      >
                        {messageLength} / {MESSAGE_MAX}
                      </span>
                    </div>
                  </div>

                  {/* Trampa para robots: oculta para las personas */}
                  <div className="ct-trap" aria-hidden="true">
                    <label htmlFor={`${formId}-website`}>No llenar este campo</label>
                    <input
                      id={`${formId}-website`}
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={update}
                    />
                  </div>

                  <div className="ct-field ct-field--full">
                    <label className="ct-check" htmlFor={`${formId}-consent`}>
                      <input
                        {...fieldProps('consent')}
                        type="checkbox"
                        checked={values.consent}
                        required
                      />
                      <span>
                        Autorizo a IntegraMotion a usar estos datos solo para
                        responder esta solicitud, según la Ley 1581 de 2012
                        de protección de datos personales. *
                      </span>
                    </label>
                    {errorFor('consent')}
                  </div>
                </div>

                <button
                  type="submit"
                  className="v-btn ct-submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={18} className="ct-spin" aria-hidden="true" />
                      Enviando…
                    </>
                  ) : (
                    <>
                      <Send size={17} aria-hidden="true" />
                      Enviar solicitud
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Columna lateral */}
          <aside className="ct-side" aria-label="Otras formas de contacto">
            {(contact.email || contact.phone || contact.location || contact.linkedin) && (
              <Reveal className="ct-block">
                <h2>Datos de contacto</h2>
                <ul className="ct-channels">
                  {contact.email && (
                    <li>
                      <Mail size={20} aria-hidden="true" />
                      <div>
                        <span>Correo</span>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      </div>
                    </li>
                  )}
                  {contact.phone && (
                    <li>
                      <Phone size={20} aria-hidden="true" />
                      <div>
                        <span>Teléfono</span>
                        <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>
                          {contact.phoneLabel || contact.phone}
                        </a>
                      </div>
                    </li>
                  )}
                  {contact.location && (
                    <li>
                      <MapPin size={20} aria-hidden="true" />
                      <div>
                        <span>Ubicación</span>
                        <p>{contact.location}</p>
                      </div>
                    </li>
                  )}
                  {contact.linkedin && (
                    <li>
                      <Linkedin size={20} aria-hidden="true" />
                      <div>
                        <span>LinkedIn</span>
                        <a href={contact.linkedin} target="_blank" rel="noreferrer">
                          Ver perfil de la empresa
                        </a>
                      </div>
                    </li>
                  )}
                </ul>
              </Reveal>
            )}

            <Reveal className="ct-block" delay={80}>
              <h2>Qué pasa después</h2>
              <ol className="ct-steps">
                <li>
                  <strong>Leemos tu caso</strong>
                  <span>Revisamos el proceso y la necesidad que nos cuentas.</span>
                </li>
                <li>
                  <strong>Te escribimos</strong>
                  <span>Respondemos al correo que dejaste para acordar una conversación.</span>
                </li>
                <li>
                  <strong>Proponemos un diagnóstico</strong>
                  <span>Si tiene sentido, definimos el alcance de la etapa 0.</span>
                </li>
              </ol>
            </Reveal>

            <Reveal className="ct-block" delay={160}>
              <h2>Preguntas frecuentes</h2>
              <div className="ct-faq">
                {faqs.map(item => (
                  <details key={item.q}>
                    <summary>
                      {item.q}
                      <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
              <Link to="/servicios" className="v-link">
                Conocer los servicios
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
