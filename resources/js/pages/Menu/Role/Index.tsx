import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { useForm } from "@inertiajs/react";
import { Trash } from 'lucide-react';
import { router } from "@inertiajs/react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const MySwal = withReactContent(Swal);

interface Role {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface Props {
    users: Role[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Role & Permission", href: "/role" },
];

export default function UserList({ users }: Props) {
    // fungsi ganti role
    const handleRoleChange = (id: number, newRole: string) => {
        router.put(`/role/${id}`, { role: newRole });
    };

    const { delete: destroy } = useForm();

    const handleDelete = (id: number, name_menu: string) => {
        MySwal.fire({
            title: `Are you sure you want to delete "${name_menu}"?`,
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#c21212ff",
            cancelButtonColor: "#a0a0a0ff",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(`/role/${id}`); // <-- ga perlu onSuccess toast lagi
            }
        });

    };


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-6">
                <h1 className="text-3xl font-bold text-primary mb-6">Role & Permission</h1>
                <table className="w-full border rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2 text-left">No</th>
                            <th className="border px-4 py-2 text-left">Nama</th>
                            <th className="border px-4 py-2 text-left">Email</th>
                            <th className="border px-4 py-2 text-left">Role</th>
                            <th className="border px-4 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="border px-4 py-2">{index + 1}</td>
                                <td className="border px-4 py-2">{user.name}</td>
                                <td className="border px-4 py-2">{user.email}</td>
                                <td className="border px-4 py-2">


                                    <Select
                                        defaultValue={user.role}
                                        onValueChange={(value) => handleRoleChange(user.id, value)}
                                    >
                                        <SelectTrigger
                                            className={`w-[180px] rounded-xl border px-3 py-2 shadow-sm ${user.role === "admin" ? "bg-amber-400 text-black" : "bg-zinc-400 text-black"}`}>
                                            <SelectValue placeholder="Pilih role" />
                                        </SelectTrigger>

                                        <SelectContent className="rounded-xl shadow-lg">
                                            <SelectItem
                                                value="admin"
                                                className="rounded-lg bg-amber-400 text-black hover:bg-amber-200"
                                            >
                                                Admin
                                            </SelectItem>
                                            <SelectItem
                                                value="user"
                                                className="rounded-lg bg-zinc-400 text-black hover:bg-zinc-300"
                                            >
                                                User
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>


                                </td>
                                <td className="px-4 py-2 border">
                                    <button
                                        onClick={() => handleDelete(user.id, user.name)}
                                        className="p-2 mx-1 bg-red-500 text-white rounded-md hover:bg-zinc-900 transition"
                                    >
                                        <Trash className="inline-block w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
