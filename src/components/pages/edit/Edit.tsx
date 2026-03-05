const Edit = () => {
  return (
    <div className="container">
      <form>
        <input type="text" placeholder="name" />
        <input type="text" placeholder="image" />
        <input type="text" placeholder="prices" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Edit;
