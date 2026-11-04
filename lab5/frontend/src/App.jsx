function Book() {
  return(
  <> <h1 className="text-red-600 text-3xl"> lets react</h1>
  <h2> price:799</h2>
  <h3>rating:4.7</h3>
  </>
  );
}

const Hello=()=>{
  return <h2> welcome to react</h2>
}

export default function App(){
  return (
  <>
  <h1 className="text-6xl text-center bg-gray-600 text-blue my-2 p-2"> Amandeep
  
  </h1>
  <Hello/>
  <Book/>
  </>
  );
}