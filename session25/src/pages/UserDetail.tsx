import React from "react";
import { Link, useParams } from "react-router-dom";
import { users } from "./ListUser";

export default function UserDetail() {
    const { id } = useParams<{ id: string }>();

    const user = users.find((u) => String(u.id) === id);

    if (!user) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-2">Không tìm thấy người</h2>
                    <Link to="/users" className="text-blue-600 hover:underline">
                        Quay lại danh sách
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-[360px] border border-gray-300 rounded-md p-6">
                <h3 className="text-xl font-semibold text-center mb-4">Thông tin chi tiết</h3>
                <p><span className="font-semibold">Id:</span> {user.id}</p>
                <p className="mt-2"><span className="font-semibold">UserName:</span> {user.name}</p>
                <p className="mt-2"><span className="font-semibold">Email:</span> {user.email}</p>
                <p className="mt-2"><span className="font-semibold">Address:</span> {user.address}</p>

                <Link
                    to="/users"
                    className="mt-4 inline-block w-full border border-gray-400 rounded-sm py-1 text-center hover:bg-gray-50"
                >
                    Quay lại danh sách
                </Link>
            </div>
        </div>
    );
}
