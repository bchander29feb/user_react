interface ObjProps {
  namevar: string;
  array: (number | string | boolean)[];
  obj: {
    name: string;
    age: number;
    isActive: boolean;
  };

  arrayObj: {
    name: string;
    age: number;
    active: boolean;
  };
}

const Home = () => {
  return (
    <>
      <h1>
        Helooo: {myname} and my age is {age}
      </h1>

      <p>
        Hello {obj.name} you are {obj.isActive ? "eligible " : "Not Eligible"}
        for this exama and plese confirm your age is {obj.age}
      </p>

      <button onClick={() => getName("Bhuvan")}> Clicke me </button>
    </>
  );
};

export default Home;
