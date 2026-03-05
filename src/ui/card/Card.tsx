import scss from "./card.module.scss";

interface IProduct {
  image: string;
  price: number;
  name: string;
  _id: number;
  count?: number;
}
interface IProps {
  product: IProduct;
  addToOrder: (item: IProduct) => void;
}

const Card = ({ product, addToOrder }: IProps) => {
  return (
    <div className={scss.card}>
      <img src={product.image} alt="" />
      <div className={scss.title}>
        <div className={scss.price}>
          <h3>{product.name}</h3>
          <h3>${product.price}</h3>
        </div>
        <button onClick={() => addToOrder(product)}>Order</button>
      </div>
    </div>
  );
};

export default Card;
