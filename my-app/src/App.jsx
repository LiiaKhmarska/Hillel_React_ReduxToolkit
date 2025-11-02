
import './App.css';
import ProductCard from './components/ProductCard';

function App() {

  return (
    <>
     <main>
      <h1>Каталог Товарів</h1>
      
      {/* ➡️ Використайте компонент тричі тут: */}
      <ProductCard />
      <ProductCard />
      <ProductCard />
      
      {/* ------------------------------------- */}
      
      <footer>© 2024 Hillel IT School</footer>
    </main>
    </>
  )
}

export default App
