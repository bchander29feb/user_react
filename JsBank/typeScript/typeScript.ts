
 🧠 What is tsconfig.json?
👉 tsconfig.json ek configuration file hoti hai jo batati hai:
👉 Ye TypeScript compiler (tsc) ke liye settings file hai

	TypeScript ka code kaise compile hoga
	Kaunse files include/exclude karni hain
	Kaunsa JavaScript version output hoga

{
  "compilerOptions": {
    "target": "ES6",
    "module": "commonjs",
    "strict": true,
    "outDir": "./dist"
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}

⚙️ Important Options:
1. target
👉 Output JS ka version ==> "target": "ES6"

2. module
👉 Module system (commonjs, esnext, etc.)
 "module": "commonjs",
 
3. strict
👉 Strict type checking ON/OFF
 "strict": true,
4. outDir

👉 Compiled JS files kahan save honge
"outDir": "./dist"

👉 tsconfig.json = TypeScript ka control panel
👉 Ye decide karta hai code kaise JS mein convert hoga

2.what is the benefit of TypeScript ?
TypeScript (TS) ka main goal hai JavaScript ko zyada safe, predictable aur scalable banana 👍

it's main goal is make code predictable and scalable
less error on production ang good productvity
================================================================
🧠 Why we use typescript ??

Js is superset of JavaScript we use TypeScript because it helps us catch errors during development
instead of at runtime. 

It provides type safety, better code completion, easier refactoring, and makes the code more 
maintainable, especially in large applications

================================================================
🧠 How many types of interfaces can we create in TypeScript? 
  
  let name = "bhuvan"
  let age  = 30,
  let isEligbile : true;

1. interface PropsType {
	name : string;
	age : number;
	isEligbile : boolean;
	
}
2.type PropsType = {
	name : string;
	age : number;
	isEligbile : boolean;
}
================================================================	
🧠 how can we define object , array , arrayOfObject type in TypeScript ??
 
 // object type
    const obj = {
		name : "bhuvan",
		age : 32,
		isEligbile : true
		
	}
	
    // array type
	
	const IPL = ["CSK","CSR","RK",32, false]
	

	interface PropsTye  {
		obj : {
			name : string;
			age : number;
			isEligbile: boolean
			
		},
		
		IPL : string | number | boolean)[] 
		
	}
	
	// arrayOf object
	
	const arrayObj = [
	{
		color : "red", 
		age : 32,
		weight: "50kg"
	
	
	]
	
    interface PropsTye {
		 arrayObj : {
			 color : string;
			 age  : number;
			 weight : string
			 
		 }[]
	}
	

	
	
	

================================================================	
🧠 how can we create optional values in type ??

	const obj = {
		name  : "rssb",
		age : 32,
		city : "Delhi"
	}
	
	interface PropsTypeObj {
		obj : {
			name : string;
			age : number;
			city ? : string
		}
		
	}

================================================================
🧠 how can we pass a Component to another Component as prop ??

<Contact children={<Form />} />

interface Props {
 children: React.ReactNode;
}

function Card({ children }: Props) {
  return <div>{children}</div>;
}


================================================================

 🧠 Type component props and children?
 
 React + TypeScript mein jab children ko prop ke through pass karte ho, to sabse common type hota hai:
 React.ReactNode
 
================================================================
🧠 Generics in React?
Generics hume reusable aur type-safe components, hooks aur functions banane mein help karte hain.
Matlab same component different data types ke saath use kar sakte ho bina type safety lose kiye.
 ================================================================
 🧠Type event handlers?
 
 Type Event Handlers in React + TypeScript
 How do you type event handlers in React?
 
 ===> for hancldleChnae
 const handleChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const { name, value } = e.target;

};

===> 
const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    console.log(formData);
  };
  
  
 ==> (e:React.ChangeEvent<HTMLInputElement>)
 ==> (e:React.FormEvent<HTMLFormElement]>)
 
 
 ================================================================
 🧠 Type vs Interface for Props ??
	
	interface ButtonProps {
		title: string;
		disabled?: boolean;
	}
	
	function Button({ title, disabled }: ButtonProps) {
		return <button disabled={disabled}>{title}</button>;
	}
	
	type ButtonProps = {
		title: string;
		disabled?: boolean;
	};
	
	function Button({ title, disabled }: ButtonProps) {
		return <button disabled={disabled}>{title}</button>;
	}

 
  ================================================================
  🧠 Omit or pick kya hota hai TypeScript mein?
     Omit ek utility type hai jo kisi existing type ya interface se kuch properties remove karne ke liye use hota hai.
	 
	===> Omit
	interface User {
		id: number;
		name: string;
		email: string;
	}
	 
	Ab agar id nahi chahiye:
	
	type UserWithoutId = Omit<User, "id">;
	
	Ab agar name nahi chahiye:
	
	type userWithoutName = Omit<User, "name" />
	
	==> Multiple Properties Remove
	
	type UserData = Omit<User, "id" | "email">;
	
	
	===> pick Sirf selected properties leta hai.
	
	
	interface User {
		id: number;
		name: string;
		email: string;
	}
	
	type selectedPick = Pick<User, "name" | "email" >
	
	
	 
  ================================================================