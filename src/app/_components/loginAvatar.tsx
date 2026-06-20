"use client"
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useAuthActions } from "@convex-dev/auth/react";
import { Authenticated, Unauthenticated } from "convex/react";


export default function LoginAvatar() {
    const { signIn,signOut } = useAuthActions();
    return (
        <>
            <Unauthenticated>
                <Avatar onClick={() => signIn("google")}>
                    <AvatarImage
                        src="https://github.com/shadcn.png"
                        alt="@shadcn"
                        className="grayscale"
                    />
                </Avatar>
            </Unauthenticated>
             <Authenticated>
                 <Avatar onClick={() => signOut()}>
                    <AvatarImage
                        src="https://github.com/shadcn.png"
                        alt="@shadcn"
                    />
                </Avatar>
             </Authenticated>
        </>
    )

}