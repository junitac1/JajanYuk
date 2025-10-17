<?php

namespace App\Http\Controllers;

use App\Models\Createmenu;
use App\Models\Category;
use App\Http\Requests\StorecreatemenuRequest;
use App\Http\Requests\UpdatecreatemenuRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CreatemenuController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function indexpro() {
        return Inertia::render('user/pages/Profile');
    }

    public function indexuser()
    {

        // $menus = createmenu::all();
        // return Inertia::render('user/App', [
        // 'createmenus' => $menus,

        $menus = createmenu::with('kategori')->get();
        return inertia::render('user/App', [
            'createmenus' => $menus,
        ]);


    }

    public function indexmenu()
    {

        $menus = Createmenu::with('kategori')->get();
        return inertia::render('Menu/Index', [
            'createmenus' => $menus,
        ]);

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::all();
        return Inertia::render('Menu/Create', [
            'categories' => $categories
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_menu' => 'required|string|max:255',
            'deskripsi_menu' => 'nullable|string',
            'harga_menu' => 'required|numeric',
            'kategori_id' => 'required|exists:categories,id',
            'gambar_menu' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($request->hasFile('gambar_menu')) {
            $validated['gambar_menu'] = $request->file('gambar_menu')->store('menus', 'public');
        }

        $menustore = createmenu::create($validated);

        if ($menustore) {
            return redirect()->route('Menu.Index')->with('toast', [
                'type' => 'success',
                'message' => 'New menu added successfully!',
            ]);
        } else {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Failed to add menu. Please try again.',
            ]);
        }   
    }

    /**
     * Display the specified resource.
     */
    public function show(createmenu $createmenu)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $menu = Createmenu::findOrFail($id);
        $categories = Category::all();
        return Inertia::render('Menu/Edit', [
            'menu' => $menu,
            'categories' => $categories
        ]);
    }

    public function update(Request $request, $id)
    {
        $menu = Createmenu::findOrFail($id);
        $nama_menu = $menu->nama_menu; 

        $validated = $request->validate([
            'nama_menu' => 'required|string|max:255',
            'deskripsi_menu' => 'nullable|string',
            'harga_menu' => 'required|numeric',
            'kategori_id' => 'required|exists:categories,id',
            'gambar_menu' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        if ($request->hasFile('gambar_menu')) {
            $validated['gambar_menu'] = $request->file('gambar_menu')->store('menus', 'public');
        } else {
            unset($validated['gambar_menu']);
        }

        $menu->update($validated);

        if ($menu) {
            return redirect()->route('Menu.Index')->with('toast', [
                'type' => 'success',
                'message' => " {$nama_menu} updated successfully!",
            ]);
        } else {
            return back()->with('toast', [
                'type' => 'error',
                'message' => 'Failed to add menu. Please try again.',
            ]);
        }   
    }

    public function destroy($id)
    {
        $menu = Createmenu::findOrFail($id);
        $nama_menu = $menu->nama_menu; 

        if ($menu->gambar_menu && \Storage::disk('public')->exists($menu->gambar_menu)) {
            \Storage::disk('public')->delete($menu->gambar_menu);
        }

        $menu->delete();

        return redirect()->route('Menu.Index')->with('toast', [
            'type' => 'success',
            'message' => "{$nama_menu} deleted successfully!",
        ]);
    }

}
