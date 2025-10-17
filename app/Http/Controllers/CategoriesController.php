<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Http\Requests\StorecategoriesRequest;
use App\Http\Requests\UpdatecategoriesRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoriesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $cate = Category::all();
        return Inertia::render('Menu/Categories/Index', [
        'Category' => $cate,
    ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Menu/Categories/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255',
        ]);
        
        $kategori = Category::create($validated);

        if ($kategori) {
            return redirect()->route('Kategori.Index')->with('toast', [
                'type' => 'success',
                'message' => "New category added successfully!",
            ]);
        } else {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Failed to add category. Please try again.',
            ]);
        } 
    }

    /**
     * Display the specified resource.
     */
    public function show(categories $categories)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $cate = Category::findOrFail($id);
        return inertia('Menu/Categories/Edit', ['category' => $cate]); //samain "categori" sama yang di edit bagian props
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $cate = Category::findOrFail($id);
        $catename = $cate->nama_kategori;

        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255',
        ]);

        $cate->update($validated);

        if ($cate) {
            return redirect()->route('Kategori.Index')->with('toast', [
                'type' => 'success',
                'message' => " {$catename} updated successfully!",
            ]);
        } else {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Failed to add menu. Please try again.',
            ]);
        } 
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $cate = Category::findOrFail($id);
        $catename = $cate->nama_kategori;

        $cate->delete();

        return redirect()->route('Kategori.Index')->with('toast', [
            'type' => 'success',
            'message' => "Category {$catename} deleted successfully!",
        ]);
    }
}
