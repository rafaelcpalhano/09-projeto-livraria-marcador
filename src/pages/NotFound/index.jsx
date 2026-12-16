import { Link } from "react-router"

export default function NotFound() {
  return (
    <section className={styles.container}>
      <h1>Página não encontrada</h1>

      <Link to="/livros">Voltar para a página de livros</Link>
    </section>
  )
}