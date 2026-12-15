import { books } from "../data.js";
import Book from "./books.jsx";
const BookList = () => {
  return (
    <>
      <ul>
        {books.map((item) => (
          <li key={item.id}>
            <Book {...item} />
          </li>
        ))}
      </ul>
    </>
  );
};

export default BookList;