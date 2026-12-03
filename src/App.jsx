
import { Routes, Route } from 'react-router-dom'

const Home = () => <h1>Главная — Nurislam La Mama</h1>
const Pizza = () => <h1>Страница пиццы</h1>
const Cart = () => <h1>Корзина</h1>
const Checkout = () => <h1>Оформление заказа</h1>

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pizza/:id" element={<Pizza />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  )
}

export default App
