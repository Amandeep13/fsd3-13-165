function Book(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h2>Price: ${props.price}</h2>
      <h2>Rating: {props.rating}</h2>
      <img src={props.image} alt={props.name} width="150" />
    </div>
  );
}

export default Book;