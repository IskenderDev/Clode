import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header>
      <Link to="/">
        <h2>Nurislam La Mama</h2>
      </Link>

      <nav>
        <Link to="/">Главная</Link>
        <Link to="/cart">Корзина</Link>
      </nav>
    </header>
  )
}

export default Header
