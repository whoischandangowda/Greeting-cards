import React from 'react';
import styles from './GreetingCard.module.css';

class GreetingCardClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { text: props.message };
  }

  handleChange = () => {
    this.setState({ text: 'Updated from Class Component!' });
  };

  render() {
    const { name } = this.props;

    return (
      <article className={styles.card}>
        <>
          <h3 className={styles.name}>Hi, {name} 👋</h3>
          <p className={styles.message}>{this.state.text}</p>
        </>
        <div className={styles.actions}>
          <button className={styles.cta} onClick={this.handleChange}>
            Change Message
          </button>
        </div>
      </article>
    );
  }
}

export default GreetingCardClass;
