'use client';

import Image from 'next/image';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { FormEvent } from 'react';
import styles from './contact.module.css';
import InstagramLink from './instagram-link';

const email = 'newedgevisuals@gmail.com';

export default function Contact({ topic }: { topic: string }) {
  const href = `mailto:${email}?subject=${encodeURIComponent(topic || 'Project inquiry')}`;

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      String(data.get('message')).trim(),
      '',
      String(data.get('name')).trim(),
      String(data.get('email')).trim(),
    ].join('\r\n');
    window.location.href = href + '&body=' + encodeURIComponent(body);
  }

  return (
    <main id="main-content" className={styles.contact}>
      <div className={styles.photo}>
        <Image src="/images/parkhill-dining.webp" fill preload
          sizes="(max-width: 760px) 100vw, max(48vw, 114svh, 1080px)"
          alt="Golden light across a dining table beneath glass pendants beside an open staircase" />
      </div>
      <section className={styles.panel}>
        <p className={styles.kicker}>Get in touch</p>
        <h1>Let’s <em>shoot.</em></h1>
        <p className={styles.intro}>
          {topic ? `Tell us what you have in mind for ${topic}.` :
            'Have a question or a project in mind? We’d love to hear from you.'}
        </p>
        <form onSubmit={compose} method="post">
          <label>Your name
            <input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*" />
          </label>
          <label>Email address
            <input type="email" name="email" autoComplete="email" required maxLength={160} />
          </label>
          <label className={styles.message}>Your message
            <textarea name="message" rows={3} required maxLength={800}
              placeholder="Tell us a little about your project…"
              onChange={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please enter a message.')} />
          </label>
          <div className={styles.actions}>
            <button type="submit" aria-describedby="email-hint">
              Continue to email <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <p id="email-hint">Review and send in your email app.</p>
          </div>
        </form>
        <a className={styles.address} href={href}>
          <Mail size={17} strokeWidth={1.5} aria-hidden="true" />{email}
        </a>
        <InstagramLink className={styles.address} label="@newedgevisuals"/>
      </section>
    </main>
  );
}
