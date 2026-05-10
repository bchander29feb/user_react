import { useState, useTransition } from "react";

const UseTransition = () => {
  const data = Array.from({ length: 100000 }, (_, index) => index + 1);

  const [text, setText] = useState("");
  const [filterList, setFilterList] = useState(data);
  const [isPending, startTransition] = useTransition();

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setText(value);

    // await new Promise((res) => setTimeout(res, 2000));

    startTransition(() => {
      const UpdatedList = data.filter((item) =>
        item.toString().includes(value),
      );
      setFilterList(UpdatedList);
    });
  };

  return (
    <>
      <input type="text" name="text" value={text} onChange={handleChange} />

      {isPending && <p> Data filtering .... </p>}

      <ul>
        {filterList.map((item, index) => {
          return <li key={index}> {item} </li>;
        })}
      </ul>
    </>
  );
};

export default UseTransition;
