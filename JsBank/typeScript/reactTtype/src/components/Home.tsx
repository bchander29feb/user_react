interface propsType {
  myname: string;
  age: number;
  obj: {
    name: string;
    age?: number;
    isActive: boolean;
  };
  getName: (myname: string) => void;

  arr: (string | number | boolean)[];

  arryObj: {
    department: string;
    sal: number;
    name: string;
    senior: boolean;
  }[];
}

const Home = ({ myname, age, obj, getName, arryObj }: propsType) => {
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
