import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Card from "../Card/Card";
import Lista from "../Lista/Lista";

function App() {
  const tecnologias = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git"
  ];

  return (
    <>
      <Header />

      <main>
        <section className="cards">
          <Card
            titulo="React"
            descricao="Biblioteca para criação de interfaces."
          />

          <Card
            titulo="JavaScript"
            descricao="Linguagem de programação para web."
          />

          <Card
            titulo="CSS"
            descricao="Linguagem para estilização de páginas."
          />
        </section>

        <section className="tecnologias">
          <h2>Tecnologias para aprender</h2>
          <Lista itens={tecnologias} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;