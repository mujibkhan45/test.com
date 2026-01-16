export async function getServerSideProps() {
    const users =await fetch("https://jsonplaceholder.typicode.com/users");
    const data =await users.json();
    return{
        props:{data},
    };
    
}

export default function UsersList({data}){
    return(
        <div>
            <h1>Users Page</h1>
            <ol>
                {data.map((user)=>(
                <li key={user.id}>{user.name}</li>))}
            </ol>
        </div>
    )
}