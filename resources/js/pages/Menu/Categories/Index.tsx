import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Link, useForm } from "@inertiajs/react";
import { Trash, SquarePen } from "lucide-react";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const MySwal = withReactContent(Swal);

interface Cate {
    id: number;
    nama_kategori: string;
}

interface Props {
    Category: Cate[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Category", href: "/categories" },
];

export default function CategoryList({ Category }: Props) {
    const { delete: destroy } = useForm();
    
    const handleDelete = (id: number, nama_kategori: string) => {
        MySwal.fire({
            title: `Are you sure you want to delete "${nama_kategori}"?`,
            text: "This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#c21212ff",
            cancelButtonColor: "#a0a0a0ff",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(`/categories/${id}`);
            }
        });

    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-primary">Categories List</h1>
                    <Link
                        href="/categories/create"
                        className="bg-amber-400 text-zinc-900 rounded-lg px-4 py-2 hover:bg-zinc-900 hover:text-amber-400 transition"
                    >
                        + Create New Category
                    </Link>
                </div>

                <table className="w-full border rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2 text-left">No</th>
                            <th className="border px-4 py-2 text-left">Category Name</th>
                            <th className="border px-4 py-2 text-left">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Category.length > 0 ? (
                            Category.map((cate, index) => (
                                <tr key={cate.id} className="hover:bg-gray-50">
                                    <td className="border px-4 py-2">{index + 1}</td>
                                    <td className="border px-4 py-2">{cate.nama_kategori}</td>
                                    <td className="border px-4 py-2 space-x-2">
                                        <Link
                                            href={`/categories/${cate.id}/edit`}
                                            className="p-2 bg-blue-500 text-white rounded-md hover:bg-zinc-900 transition"
                                        >
                                            <SquarePen className="inline-block w-4 h-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(cate.id, cate.nama_kategori)}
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
                                    colSpan={3}
                                    className="text-center p-4 text-muted-foreground"
                                >
                                    There is no category data yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
