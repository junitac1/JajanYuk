import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Link, useForm } from "@inertiajs/react";
import { SquarePen, Trash } from "lucide-react";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const MySwal = withReactContent(Swal);

interface Kategori {
    id: number;
    nama_kategori: string;
}

interface Menu {
    id: number;
    nama_menu: string;
    deskripsi_menu: string;
    harga_menu: number;
    kategori_id: number; // foreign key
    kategori?: Kategori;
    gambar_menu: string;
}

interface Props {
    createmenus: Menu[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Menu", href: "/menulist" },
];

export default function MenuList({ createmenus }: Props) {
    const { delete: destroy } = useForm();
    
        const handleDelete = (id: number, nama_menu: string) => {
            MySwal.fire({
                title: `Are you sure you want to delete "${nama_menu}"?`,
                text: "This action cannot be undone!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#c21212ff",
                cancelButtonColor: "#a0a0a0ff",
                confirmButtonText: "Yes, delete it!",
                cancelButtonText: "Cancel",
            }).then((result) => {
                if (result.isConfirmed) {
                destroy(`/menulist/${id}`);
            }
            });
    
        };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-primary">Menu List</h1>
                    <Link
                        href="/menulist/create"
                        className="bg-amber-400 text-zinc-900 rounded-lg px-4 py-2 hover:bg-zinc-900 hover:text-amber-400 transition"
                    >
                        + Create New Menu
                    </Link>
                </div>

                <table className="w-full border rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2 text-left">No</th>
                            <th className="border px-4 py-2 text-left">Menu Name</th>
                            <th className="border px-4 py-2 text-left">Category</th>
                            <th className="border px-4 py-2 text-left">Description</th>
                            <th className="border px-4 py-2 text-left">Price</th>
                            <th className="border px-4 py-2 text-left">Image</th>
                            <th className="border px-4 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {createmenus.length > 0 ? (
                            createmenus.map((menu, index) => (
                                <tr key={menu.id} className="hover:bg-gray-50">
                                    <td className="border px-4 py-2">{index + 1}</td>
                                    <td className="border px-4 py-2">{menu.nama_menu}</td>
                                    <td className="border px-4 py-2">
                                        <span className="bg-amber-400 rounded-xl px-3 py-1 text-sm">
                                            {menu.kategori?.nama_kategori ?? "-"}
                                        </span>
                                    </td>
                                    <td className="border px-4 py-2">{menu.deskripsi_menu}</td>
                                    <td className="border px-4 py-2">
                                        Rp {menu.harga_menu.toLocaleString()}
                                    </td>
                                    <td className="border px-4 py-2">
                                        {menu.gambar_menu ? (
                                            <img
                                                src={`/storage/${menu.gambar_menu}`}
                                                alt={menu.nama_menu}
                                                className="w-20 h-20 object-cover rounded-md"
                                            />
                                        ) : (
                                            <span className="text-gray-400">No Image</span>
                                        )}
                                    </td>
                                    <td className="border px-4 py-2 space-x-2">
                                        <Link
                                            href={`/menulist/${menu.id}/edit`}
                                            className="p-2 bg-blue-500 text-white rounded-md hover:bg-zinc-900 transition"
                                        >
                                            <SquarePen className="inline-block w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(menu.id, menu.nama_menu)}
                                            className="p-2 bg-red-500 text-white rounded-md hover:bg-zinc-900 transition"
                                        >
                                            <Trash className="inline-block w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="text-center p-4 text-muted-foreground"
                                >
                                    There is no menu data yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
