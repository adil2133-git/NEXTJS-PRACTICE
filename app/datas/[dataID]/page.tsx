export default async function UserDatas({
    params,
} : {
    params : Promise<{dataID: number}>
}) {
    const id = 
    (await params).dataID
    
    const res = await fetch(`https://jsonplaceholder.typicode.com/users?id=${id}`)

    const users: any = await res.json()

    return(
        <div>
            <h1>User Details</h1>

            {users.map((user: any) => (
                <>
                <p>Name: {user.name}</p>
                <p>Email:{user.email}</p>
                <p>Phone:{user.phone}</p>
                </>
            ))}
        </div>
    )
}