const MyButton = () => {
  let count = 0;

  const handleClick = () => {
    count++;
    // alert("button clicked");
    console.log("Count:", count);
  };

  return (
    <>
      <h2>Button Clicked {count} times</h2>
      <button
        onClick={handleClick}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Click
      </button>
    </>
  );
};

export default MyButton;