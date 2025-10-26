export default function Contato() {
  return (
    <section className="contact">
      <h2 className="section__title">Contato</h2>
      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <div className="form__row">
          <label>Nome<input required placeholder="Seu nome completo" /></label>
          <label>Email<input type="email" required placeholder="seu_email@email.com" /></label>
        </div>
        <label className="form__full">Mensagem<textarea rows="5" placeholder="Como podemos ajudar?"></textarea></label>
        <button className="btn" type="submit">Enviar</button>
      </form>
    </section>
  )
}
