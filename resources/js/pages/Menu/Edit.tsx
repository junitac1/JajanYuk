import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "@inertiajs/react";

interface Menu {
    id: number;
    nama_menu: string;
    deskripsi_menu: string;
    harga_menu: number;
    kategori_id: number; // ganti jadi id, bukan string
    gambar_menu: string;
}

interface Category {
    id: number;
    nama_kategori: string;
}

interface Props {
    menu: Menu;
    categories: Category[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Menu -> Edit", href: "/menulist" },
];

export default function Edit({ menu, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "PUT",
        nama_menu: menu.nama_menu || "",
        deskripsi_menu: menu.deskripsi_menu || "",
        harga_menu: menu.harga_menu || "",
        kategori_id: menu.kategori_id || "", // pakai id
        gambar_menu: null as File | null,
    });

    const [preview, setPreview] = useState<string>(
        menu.gambar_menu ? `/storage/${menu.gambar_menu}` : ""
    );

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(`/menulist/${menu.id}`, {
            forceFormData: true,
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto px-4 py-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Nama */}
                    <div>
                        <label className="block mb-1 font-medium">Menu Name</label>
                        <input
                            type="text"
                            value={data.nama_menu}
                            onChange={(e) => setData("nama_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                        />
                        {errors.nama_menu && <p className="text-red-500">{errors.nama_menu}</p>}
                    </div>

                    {/* Deskripsi */}
                    <div>
                        <label className="block mb-1 font-medium">Description</label>
                        <textarea
                            value={data.deskripsi_menu}
                            onChange={(e) => setData("deskripsi_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                            rows={4}
                        />
                    </div>

                    {/* Harga */}
                    <div>
                        <label className="block mb-1 font-medium">Price</label>
                        <input
                            type="number"
                            step="0.01"
                            value={data.harga_menu}
                            onChange={(e) => setData("harga_menu", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                        />
                    </div>

                    {/* Kategori */}
                    <div>
                        <label className="block mb-1 font-medium">Category</label>
                        <select
                            value={data.kategori_id}
                            onChange={(e) => setData("kategori_id", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                        >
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
                        <label className="block mb-1 font-medium">Image of Menu</label>
                        {preview && (
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-32 h-32 object-cover mb-3 rounded-lg"
                            />
                        )}

                        <label className="flex items-center justify-center w-full border rounded-xl px-3 py-3 cursor-pointer hover:bg-gray-50">
                            <span className="text-gray-500">Click here to choose image</span>
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setData("gambar_menu", e.target.files[0]);
                                        setPreview(URL.createObjectURL(e.target.files[0]));
                                    }
                                }}
                            />
                        </label>
                    </div>

                    {/* Tombol */}
                    <div className="flex justify-end">
                        <Link
                            href="/menulist"
                            className="text-sm font-semibold bg-gray-500 text-amber-50 rounded-lg px-4 py-2 hover:bg-zinc-950 transition"
                        >
                            Back
                        </Link>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="text-sm font-semibold bg-blue-400 text-amber-50 rounded-lg px-4 py-2 mx-6 hover:bg-zinc-950 transition"
                        >
                            Update
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
