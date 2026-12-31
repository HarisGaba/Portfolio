export default function SystemMap({ map }) {
  return (
    <div className="sysmap">
      {map.map(part => (
        <div key={part.title}>
          <b>{part.title}</b>
          <ul>{part.items.map(i => <li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}
