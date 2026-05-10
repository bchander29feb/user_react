// useActionState ==>

1.  useActionState kya karta hai?

const [state, formAction, isPending] = useActionState(handleSubmit, null);

    👉 state = server action ka result
    Matlab jo bhi handleSubmit return karega,
    woh yahan aayega.
    return { success: true, message: "Login done" }

    👉 formAction = function jo form ko submit karata hai
    form data handleSubmit ko jayega

    👉 isPending kya hai?
    	isPending = true/false loading state
    	true → form submit ho raha hai
    	false → idle / done

    	<button disabled={isPending}>
    	{isPending ? "Loading..." : "Submit"}
    	</button>

state → server response (success / error / message)
formAction → form submit trigger function
isPending → loading state (true/false)

React useActionState
Yeh poore form action ka state manage karta hai
Jaise:
pending
success data
error
Ye usually server action ke result ko store aur
update karta hai
👉 Example thinking:
“Form submit hua → server ne response diya →
UI state update karo”

const [state, formAction, isPending] =
useActionState(actionFn, initialState);
👉 ye hook form submit / async action ka
“state + result + pending status” handle
karta hai automatically.
👉 hook returns 3 values only
state
formAction
isPending
👉 “useActionState ek hook hai jo form submit ya async
action ke result aur loading state ko automatically
manage karta hai.”
👉 useActionState React ka ek hook hai jo form actions
(submit logic) ko handle karne ke saath-saath unka state
(loading, success, error) manage karta hai.

// useFormStatus ==>

React useFormStatus
Yeh form ke andar (child components) ko batata hai ki:
form currently submitting hai ya nahi (pending)
Important point:
👉 Yeh local form context se status read karta hai,
state manage nahi karta
👉 useFormStatus React ka ek hook hai jo batata hai
ki form abhi submit ho raha hai ya nahi (pending state)
— especially jab form actions use ho rahe hote hain.
