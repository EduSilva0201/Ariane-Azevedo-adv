
function Question({ item }) {
  return <details><summary>{item.question}</summary><p>{item.answer}</p></details>;
}

export default function Faq({ groups }) {
  const [attendance, ...topics] = groups;
  return (
    <div className="practice-list">
      {attendance.items.length > 0 && (
        <>
          <h3>{attendance.title}</h3>
          {attendance.items.map((item, index) => <Question key={index} item={item} />)}
        </>
      )}
      {topics.some(group => group.items.length > 0) && <h3>Dúvidas jurídicas por assunto</h3>}
      {topics.filter(group => group.items.length > 0).map((group, index) => (
        <details className="faq-group" key={index}>
          <summary>{group.title}</summary>
          {group.items.map((item, itemIndex) => <Question key={itemIndex} item={item} />)}
        </details>
      ))}
    </div>
  );
}
