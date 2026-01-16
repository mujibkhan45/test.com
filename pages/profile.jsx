import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function profile(){
    const { data : Session, status} = useSession();
    const router = useRouter();

    useEffect (()=>{
        if (status ==="unauthenticated"){
            router.push("/login");

        }
        
    } ,[status, router]);
    if(status === "loading") {
        return <p>Loading...</p>;
    }
    return(
        <div>
            <h1>User Profile</h1>
            <p>Welcome, <b>{Session.user.email}</b>!
            </p>
            <p>This is a protected</p>
            <button onClick={()=> signOut({callbackUrl:"/login"})}>Logout</button>
        </div>
    );
}