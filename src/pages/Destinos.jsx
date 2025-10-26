export default function Destinos() {
  const cards = [
    { cidade: 'Palmas', preco: 'R$ 1.299', texto: '3 noites + café' },
    { cidade: 'Araguaina', preco: 'R$ 1.099', texto: '2 noites + passeio' },
    { cidade: 'Sítio Novo', preco: 'R$ 1.899', texto: '3 noites + visita a UNITINS' },
    { cidade: 'Gurupi', preco: 'R$ 4.990', texto: '5 noites + seguro' },
    { cidade: 'Xambioá', preco: 'R$ 2.950', texto: '3 noites + acampamento' },
    { cidade: 'Augustinópolis', preco: 'R$ 1.490', texto: '2 noites + volta ao parque' },
    ]

  return (
    <section className="grid">
      <h2 className="section__title">Destinos</h2>
      <div className="grid__items">
        {cards.map((c) => (
          <article key={c.cidade} className="card">
            <div className="card__media" aria-hidden="true"></div>
            <h3 className="card__title">{c.cidade}</h3>
            <p className="card__text">{c.texto}</p>
            <p className="card__price">{c.preco}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
