import React from 'react'
import { Link } from 'react-router-dom';
export type User = {
    id: number,
    name: string,
    email: string
    address: string,
}
export const users: User[] = [
    { id: 1, name: "Nguyễn Văn A", email: "nva@gmail.com", address: "Hà Nội" },
    { id: 2, name: "Nguyễn Văn B", email: "nvb@gmail.com", address: "Hà Nam" },
    { id: 3, name: "Nguyễn Văn C", email: "nvc@gmail.com", address: "Ninh Bình" },
];

export default function ListUser() {
    return (
        <div className='max-w-5xl mx-auto mt-10'>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {users.map((user) => (
                    <div key={user.id} className="border p-4 rounded">
                        <p>
                            <span className="font-semibold">ID:</span> {user.id}

                        </p>
                        <p className="mt-2">
                            <span className="font-semibold">UserName:</span> {user.name}
                        </p>
                        <p className="mt-2">
                            <span className="font-semibold">Email:</span> {user.email}
                        </p>
                        <p className="mt-2">
                            <span className="font-semibold">Address:</span> {user.address}
                        </p>
                        <Link
                            to={`/users/${user.id}`}
                            className="mt-3 inline-block w-full border border-gray-400 rounded-sm py-1 text-center hover:bg-gray-50"
                        >
                            Xem chi tiết
                        </Link>
                    </div>

                ))}

            </div>

        </div>
    )
}
