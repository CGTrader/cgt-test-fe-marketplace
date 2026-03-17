import ProductCard from '../../components/ProductCard/ProductCard';
import products from '../../data/products';

function HomePage() {
  return (
    <section>
      <h1>Welcome to our shop!</h1>
      <p>You are probably interested in these products.</p>
      <div>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
