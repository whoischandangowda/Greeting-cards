import { useState } from 'react';
import styles from './GreetingCard.module.css';

export default function GreetingCard({ name, message, theme = 'light', children }) {
  const [text, setText] = useState(message);
  const isDark = theme === 'dark';

  function handleChange() {
    setText('Surprise! Have an awesome day!');
  }

  return (
    <article className={`${styles.card} ${isDark ? styles.dark : ''}`}>
      <header className={styles.header}>
        {children && <span className={styles.emoji}>{children}</span>}
        <h3 className={styles.name}>Hello, {name}!</h3>
      </header>

      <p className={styles.message}>{text}</p>

      <div className={styles.actions}>
        <button className={styles.cta} onClick={handleChange}>
          Change Message
        </button>
      </div>
    </article>
  );
}
