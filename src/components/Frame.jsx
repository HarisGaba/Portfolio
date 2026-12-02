export default function Frame({ url, children }) {
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true">
        <i /><i /><i />
        <span>{url}</span>
      </div>
      {children}
    </div>
  )
}
