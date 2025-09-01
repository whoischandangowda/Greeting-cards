import GreetingCard from './components/GreetingCard.jsx'
import GreetingCardClass from './components/GreetingCardClass.jsx'

const greetings = [
  { id: 1, name: 'Aarav',  message: 'Have a fantastic day!' },
  { id: 2, name: 'Isha',   message: 'Good luck on your exam!' },
  { id: 3, name: 'Rahul',  message: 'Congratulations on your new job!' },
];

export default function App() {
  return (
    <div className="app">
      <h1>Greeting Cards</h1>

      <section className="grid">
        {greetings.map(g => (
          <GreetingCard
            key={g.id}
            name={g.name}
            message={g.message}
            theme={g.id === 2 ? 'dark' : 'light'}
          >
            🎉
          </GreetingCard>
        ))}
      </section>

      <h2>Class Component Variant</h2>
      <div className="grid">
        <GreetingCardClass
          name="Chandan"
          message="Thanks for visiting!"
        />
      </div>
    </div>
  );
}
