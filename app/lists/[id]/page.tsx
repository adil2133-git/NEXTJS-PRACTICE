

export default async function UserDetails({
    params,
}: {
    params: Promise<{ id: number }>
}) {
    const id = (await params).id

    const res = await fetch(`https://jsonplaceholder.typicode.com/users?id=${id}`)

    const users: any = await res.json()

    return (
        <div>
            <h1>User Details</h1>
            {users.map((user: any) => (
                <>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p>Contact: {user.phone}</p>
                </>
            ))}

        </div>
    )
}