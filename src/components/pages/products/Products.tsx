import scss from "./products.module.scss";

export default function Products() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>Products</h1>
        </div>
      </div>
    </div>
  );
}
