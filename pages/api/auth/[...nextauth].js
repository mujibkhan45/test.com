import NextAuth from "next-auth";
import credentialsproviders from "next-auth/providers/credentials";

export default NextAuth({
    providers:[
        credentialsproviders({
            name: "Credentials",
            Credentials:{
                Email:{label:"Email",type:"email"},
                password:{label:"Password",type:"password"},
            },
            async authorize(credentials){
                if(credentials.email === "kkk@Gmail.com"  && credentials.password === "password"){
                    return { id:1, name:"Text User", email:"kkk@Gmail.com"};
                }
                return null;
            },
        })
    ],
    pages:{
        signIn:"/login",
    },
    session:{
        strategy:"jwt",
    },
    secret:"qasdfgh@#$%^asdfgh#$%^&asdfgh",
});