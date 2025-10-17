import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "@inertiajs/react";

interface Cate {
    id: number;
    nama_kategori: string;
}

interface Props {
    category: Cate;
}

export default function Edit({ category }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        _method: "PUT",
        nama_kategori: category.nama_kategori || "",
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(`/categories/${category.id}`, {
            forceFormData: true,
        });
    }

    return (
        <AppLayout breadcrumbs={[{ title: "Category -> Edit", href: "/categories" }]}>
            <div className="container mx-auto px-4 py-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block mb-1 font-medium">Category Name</label>
                        <input
                            type="text"
                            value={data.nama_kategori}
                            onChange={(e) => setData("nama_kategori", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                        />
                        {errors.nama_kategori && (
                            <p className="text-red-500">{errors.nama_kategori}</p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Link
                            href="/categories"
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
