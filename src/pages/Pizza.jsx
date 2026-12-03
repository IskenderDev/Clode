import { useParams } from 'react-router-dom'

const Pizza = () => {
  const { id } = useParams()

  return <h1>Страница пиццы №{id}</h1>
}

export default Pizza