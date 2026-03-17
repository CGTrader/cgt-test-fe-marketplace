import { useParams } from 'react-router-dom';
import { getProductById } from '../../data/products';

function ProductPage() {
  const { productId } = useParams();
  const product = getProductById(productId);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <section>
      <h1>{product.name}</h1>
      <p>
        Price: {product.price} {product.currency}
      </p>
      <button type="button">Add to cart</button>
      <div>
        <img src={product.image} alt={product.name} width={640} />
      </div>
    </section>
  );
}

export default ProductPage;
