1. What is tsconfig.json?
👉 tsconfig.json ek configuration file hoti hai 
jo batati hai:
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
TypeScript (TS) ka main goal hai JavaScript ko 
zyada safe,
predictable aur scalable banana 👍

it's main goal is make code predictable and scalable
less error on production ang good productvity

3.
