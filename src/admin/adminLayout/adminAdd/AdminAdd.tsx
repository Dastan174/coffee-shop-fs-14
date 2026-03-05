import scss from "./admin.module.scss";
const AdminAdd = () => {
  return (
    <div className={scss.container}>
      <form>
        <h1>ADMIN</h1>
        <input type="text" placeholder="name" />
        <input type="text" placeholder="image" />
        <input type="text" placeholder="price" />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default AdminAdd;
