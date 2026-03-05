import scss from "./home.module.scss";
const Home = () => {
  return (
    <section className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <h1>MENU</h1>
          <div className={scss.list}>
            {/* {products?.map((item) => (
              <Card
                addToOrder={() => addToOrder(item)}
                product={item}
                key={item._id}
              />
            ))} */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
