import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";
import { useState } from "react";


interface Menu {
    id: number;
    nama_menu: string;
    deskripsi_menu: string;
    harga_menu: number;
    kategori_id: number;
    gambar_menu: string;
}

interface Category {
    id: number;
    nama_kategori: string;
}

interface Props {
    Createmenus: Menu[];
    categories: Category[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Menu -> Create",
        href: "/menulist/create",
    },
];

export default function Create({ Createmenus, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        nama_menu: "",
        deskripsi_menu: "",
        harga_menu: "",
        kategori_id: "",
        gambar_menu: "",
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post("/menulist", {
            forceFormData: true,
        });
    }
    const [preview, setPreview] = useState<string | null>(null);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto px-4 py-6">
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Nama Menu */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Menu Name
                        </label>
                        <input
                            type="text"
                            value={data.nama_menu}
                            onChange={(e) => setData("nama_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                            placeholder="Enter a menu name"
                        />
                        {errors.nama_menu && (
                            <p className="text-red-500 text-sm mt-1">{errors.nama_menu}</p>
                        )}
                    </div>

                    {/* Deskripsi */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            value={data.deskripsi_menu}
                            onChange={(e) => setData("deskripsi_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                            rows={4}
                            placeholder="Write a menu description"
                        />
                        {errors.deskripsi_menu && (
                            <p className="text-red-500 text-sm mt-1">{errors.deskripsi_menu}</p>
                        )}
                    </div>

                    {/* Harga */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Price
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={data.harga_menu}
                            onChange={(e) => setData("harga_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                            placeholder="Example: 25"
                        />
                        {errors.harga_menu && (
                            <p className="text-red-500 text-sm mt-1">{errors.harga_menu}</p>
                        )}
                    </div>

                    {/* Kategori */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Category
                        </label>
                        <select
                            value={data.kategori_id}
                            onChange={(e) => setData("kategori_id", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                        >e
                            <option value="">-- Choose Category --</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.nama_kategori}
                                </option>
                            ))}
                        </select>
                        {errors.kategori_id && (
                            <p className="text-red-500 text-sm mt-1">{errors.kategori_id}</p>
                        )}
                    </div>

                    {/* Gambar */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Image of Menu
                        </label>
                        {preview && (
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-30 h-30 mb-3 object-cover rounded-lg border"
                            />
                        )}

                        {errors.gambar_menu && (
                            <p className="text-red-500 text-sm mt-1">{errors.gambar_menu}</p>
                        )}
                        <label className="flex flex-col items-center justify-center w-full border rounded-xl px-3 py-3 cursor-pointer hover:bg-gray-50">
                            <span className="text-gray-500">Click here to choose image</span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setData("gambar_menu", e.target.files[0]);
                                        setPreview(URL.createObjectURL(e.target.files[0])); // langsung bikin preview
                                    }
                                }}
                                className="hidden"
                            />
                        </label>
                    </div>

                    {/* Tombol Submit */}
                    <div className="flex justify-end">
                        <Link
                            href="/menulist" 
                            className="text-sm font-semibold bg-gray-500 text-amber-50 rounded-lg px-4 py-2 mx-6 hover:bg-zinc-950 transition"
                        >
                            Back
                        </Link>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="text-sm font-semibold bg-green-600 text-amber-50 rounded-lg px-4 py-2 hover:bg-zinc-950 transition"
                        >
                            Save
                        </Button>
                    </div>

                </form>
            </div>
        </AppLayout>
    );
}
