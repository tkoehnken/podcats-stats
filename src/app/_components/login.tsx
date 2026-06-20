"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { convex } from "@/lib/convexContext";
import { ConvexAuthProvider, useAuthActions } from "@convex-dev/auth/react";


export default function Login() {


    return (
        <ConvexAuthProvider client={convex}>
            <Intern />
        </ConvexAuthProvider >
    );

}


function Intern() {
    const { signIn } = useAuthActions();
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                formData.append("flow", "signIn");
                void signIn("password", formData);
            }}
            className="flex flex-col gap-1.5"
        >
            <Input name="email" placeholder="Email" type="text" />
            <Input name="password" placeholder="Password" type="password" />
            <Button type="submit">Sign in</Button>
        </form>
    )
}