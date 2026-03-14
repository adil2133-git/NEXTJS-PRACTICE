import Link from "next/link"

async function ListUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    return res.json()
}

export default async function Lists() {
    const userList: any = await ListUsers()

    return (
        <ul>
            {userList.map((user: any) => (
                <li key={user.id}><Link href={`/lists/${user.id}`}>{user.name}</Link></li>
            ))}
        </ul>
    )
}