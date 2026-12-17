/* Words-first page opening. Photos of Alexandra stay on Home and About. */
export default function Masthead({ kicker, title, children }) {
  return (
    <header className="ed-masthead">
      {kicker ? <p className="ed-kicker">{kicker}</p> : null}
      <h1>{title}</h1>
      {children ? <div className="ed-standfirst">{children}</div> : null}
    </header>
  );
}
