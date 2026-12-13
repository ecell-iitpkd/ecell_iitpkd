import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { campusAddress, contactEmail } from './contactDetails.js';
import './Contacts.css';

const API_URL = (import.meta.env.VITE_API_URL?.trim() || (import.meta.env.DEV ? 'http://localhost:3000' : ''))
    .replace(/\/+$/, '');
const SEND_ERROR = 'We couldn’t send your message. Please try again or email us directly.';
const FORM_ERRORS = [400, 413, 429];

function Contacts() {
    const [status, setStatus] = useState(null);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({ defaultValues: { name: '', email: '', subject: '', message: '' } });

    async function sendMessage(values) {
        setStatus(null);
        if (!API_URL) {
            setStatus({ type: 'error', message: SEND_ERROR });
            return;
        }
        try {
            const response = await fetch(`${API_URL}/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            });
            const data = await response.json();
            if (response.ok && data?.success === true) {
                reset();
                setStatus({ type: 'success', message: 'Your message was sent.' });
            } else {
                const message = FORM_ERRORS.includes(response.status) && typeof data?.message === 'string'
                    ? data.message
                    : SEND_ERROR;
                setStatus({ type: 'error', message });
            }
        } catch {
            setStatus({ type: 'error', message: SEND_ERROR });
        }
    }

    return (
        <div className="container contact-page">
            <header className="page-heading contact-page__intro">
                <h1>Contact E-Cell</h1>
                <p>Ask about events, working with the team, or entrepreneurship at IIT Palakkad.</p>
            </header>

            <div className="contact-page__layout">
                <section className="contact-panel" aria-labelledby="contact-form-title">
                    <h2 id="contact-form-title">Send a message</h2>
                    <form
                        id="contactForm"
                        className="contact-form"
                        aria-labelledby="contact-form-title"
                        onSubmit={handleSubmit(sendMessage, () => setStatus(null))}
                        noValidate
                    >
                        <div className="contact-form__field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                autoComplete="name"
                                maxLength={100}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                                required
                                readOnly={isSubmitting}
                                {...register('name', {
                                    validate: (name) => name.trim().length >= 2 || 'Enter at least 2 characters for your name.',
                                })}
                            />
                            {errors.name && <p id="contact-name-error" className="contact-form__error">{errors.name.message}</p>}
                        </div>

                        <div className="contact-form__field">
                            <label htmlFor="contact-email">Email <span>(optional)</span></label>
                            <input
                                id="contact-email"
                                type="email"
                                autoComplete="email"
                                maxLength={254}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'contact-email-error contact-email-hint' : 'contact-email-hint'}
                                readOnly={isSubmitting}
                                {...register('email', {
                                    validate: (email) => !email.trim() || /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email.trim()) || 'Enter a valid email address.',
                                })}
                            />
                            {errors.email && <p id="contact-email-error" className="contact-form__error">{errors.email.message}</p>}
                            <p id="contact-email-hint" className="contact-form__hint">Include your email address if you’d like a reply.</p>
                        </div>

                        <div className="contact-form__field contact-form__field--wide">
                            <label htmlFor="contact-subject">Subject <span>(optional)</span></label>
                            <input
                                id="contact-subject"
                                type="text"
                                maxLength={150}
                                readOnly={isSubmitting}
                                {...register('subject')}
                            />
                        </div>

                        <div className="contact-form__field contact-form__field--wide">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                rows={5}
                                maxLength={3000}
                                aria-invalid={Boolean(errors.message)}
                                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                                required
                                readOnly={isSubmitting}
                                {...register('message', {
                                    validate: (message) => message.trim().length >= 5 || 'Enter at least 5 characters for your message.',
                                })}
                            />
                            {errors.message && <p id="contact-message-error" className="contact-form__error">{errors.message.message}</p>}
                        </div>

                        <div className="contact-form__actions">
                            <button className="button button--primary" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending…' : 'Send message'}
                            </button>
                            <p className="contact-form__status" data-status={status?.type} role="status" aria-atomic="true">
                                {status?.message}
                            </p>
                        </div>
                    </form>
                </section>

                <section className="contact-panel contact-panel--details" aria-labelledby="contact-details-title">
                    <h2 id="contact-details-title">Contact details</h2>
                    <dl className="contact-details">
                        <dt>Email</dt>
                        <dd><a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></dd>
                        <dt>Campus address</dt>
                        <dd>
                            <address>
                                {campusAddress.map((line) => <span key={line}>{line}</span>)}
                            </address>
                        </dd>
                    </dl>
                </section>
            </div>
        </div>
    );
}

export default Contacts;
