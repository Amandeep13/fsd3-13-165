const Hello = () => {
  return (
    <h2 className="text-2xl font-bold text-blue-600">
      Welcome to React
    </h2>
  );
};

const Book = () => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-5 m-4">
      <h1 className="text-2xl font-bold text-purple-600">Lets React</h1>
      <h2 className="text-lg text-gray-700">Price: 699</h2>
      <h3 className="text-lg text-green-600">Rating: 4.5</h3>
    </div>
  );
};

function You(prop) {
  return (
    <div className="bg-blue-100 p-5 rounded-xl shadow-md m-3">
      <h1 className="text-xl font-bold text-blue-800">{prop.name}</h1>
      <h2 className="text-gray-700">{prop.email}</h2>
    </div>
  );
}

function Friend(prop) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 m-3 border border-gray-200 hover:shadow-xl transition">
      <h1 className="text-xl font-bold text-gray-800">{prop.name}</h1>
      <h2 className="text-gray-600">{prop.email}</h2>
      <h3 className="text-green-600 font-semibold">Age: {prop.age}</h3>
    </div>
  );
}

export default function App() {
  const myself = {
    name: "Adarsh Singh",
    email: "adarshsinghgaur2007@gmail.com"
  };

  const f1 = {
    name: "John Doe",
    email: "johndoe@gmail.com",
    age: 25
  };

  const f2 = {
    name: "Jane Smith",
    email: "janesmith@gmail.com",
    age: 30
  };

  const f3 = {
    name: "Alice Johnson",
    email: "alicejohnson@gmail.com",
    age: 35
  };

  const Friends = [
    ["Adarsh Singh", "adarsh@gmail.com", 19],
    ["Aman Yadav", "aman@gmail.com", 20],
    ["Rahul Sharma", "rahul@gmail.com", 21],
    ["Priya Verma", "priya@gmail.com", 19],
    ["Rohit Kumar", "rohit@gmail.com", 22],
    ["Anjali Singh", "anjali@gmail.com", 20],
    ["Vikas Gupta", "vikas@gmail.com", 21],
    ["Neha Mishra", "neha@gmail.com", 19],
    ["Karan Patel", "karan@gmail.com", 23],
    ["Sakshi Verma", "sakshi@gmail.com", 20]
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        My Self
      </h1>

      <You {...myself} />

      <h2 className="text-2xl font-bold text-center text-purple-700 mt-8 mb-4">
        My Friends Are:
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Friend {...f1} />
        <Friend {...f2} />
        <Friend {...f3} />

        {Friends.map((item, index) => (
          <Friend
            key={index}
            name={item[0]}
            email={item[1]}
            age={item[2]}
          />
        ))}
      </div>

    </div>
  );
}