export default function Ofertas() {
  const lista = [
    { t: 'Expresso Guanabara', d: 'passagem + hotel + café', p: 'R$ 250,00' },
    { t: 'Transbrasiliana', d: 'passagem + 7 noites', p: 'R$ 1.200,00' },
    { t: 'Jamjoy', d: 'passagem + hospedagem', p: 'R$ 1.510,00' },
  ]
  return (
    <section>
      <h2 className="section__title">Ofertas</h2>
      <ul className="offers">
        {lista.map((o) => (
          <li key={o.t} className="offers__item">
            <span className="offers__title">{o.t}</span>
            <span className="offers__desc">{o.d}</span>
            <span className="offers__price">{o.p}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
