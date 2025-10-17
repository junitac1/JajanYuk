import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";

interface cate {
    id: number;
    nama_kategori: string;
}

interface Props {
    categories: cate[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Category -> Create", href: "/categories/create" },
];

export default function Index({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        nama_kategori: "",
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post("/categories", {
            forceFormData: true,
        });
    }


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="container mx-auto px-4 py-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Nama Menu */}
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">
                            Category Name
                        </label>
                        <input
                            type="text"
                            value={data.nama_kategori}
                            onChange={(e) => setData("nama_kategori", e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                            placeholder="Enter the category name"
                        />
                        {errors.nama_kategori && (
                            <p className="text-red-500 text-sm mt-1">{errors.nama_kategori}</p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Link
                            href="/categories"
                            className="text-sm font-semibold bg-gray-500 text-amber-50 rounded-lg px-4 py-2 mx-6 hover:bg-zinc-950 transition">
                            Back
                        </Link>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="text-sm font-semibold bg-green-500 bg-green-600 rounded-lg px-4 py-2 hover:bg-zinc-950 transition"
                        >
                            Save
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}

