import hero from '../assets/hero.jpg'
export default function Home() {
  return (
    <section className="hero">
      <img className="hero__img" src={hero} alt="Pessoa ao lado do globo" />
      <h1 className="hero__title">
        O seu próximo <span className="highlight">destino</span> pode estar aqui...
      </h1>
      <p className="hero__lead">
        Aqui você encontra uma seleção de <strong>pacotes completos</strong> para as suas férias!
      </p>
      <p className="hero__text">
        No <strong>ConnectFlight</strong> você encontra pacotes de viagens nacionais e internacionais que
        incluem: <strong>passagens aéreas, hotéis, café da manhã</strong>, e até seguro viagem com
        <strong> preços arrasadores!</strong>
      </p>
      <p className="hero__muted">
        Se você ainda não tem um destino definido, confira nossa seção de ofertas.
      </p>
    </section>
  )
}
