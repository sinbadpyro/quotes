export function QuotesList() {
  const quotes = [
    "The journey of a thousand miles begins with a single step.",
    "Believe you can and you're halfway there.",
    "What you think, you become.",
    "Dream big. Start small. Act now.",
    "Simplicity is the ultimate sophistication.",
    "Everything you can imagine is real.",
    "Failure is the first step to success.",
    "Hard times create strong people.",
    "Stay patient and trust the process.",
    "Do it scared."
  ];

  return (
    <div>
      <h1>Quotes List</h1>
      <ul>
        {quotes.map((quote, id) => (
          <li key={id}>
            {id + 1}. {quote}
          </li>
        ))}
      </ul>
    </div>
  );
}
