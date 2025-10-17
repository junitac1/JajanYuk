<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserControllers extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $role = User::all();
        return Inertia::render('Menu/Role/Index', [
        'users' => $role,
    ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, $id)
    {
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        
        $request->validate([
            'role' => 'required|string'
        ]);

        $user = User::findOrFail($id);
        $name = $user->name;
        $user->role = $request->role;
        $user->save();

        // return back()->with('toast', [
        //         'type' => 'success',
        //         'message' => "{$name} role updated successfully!",
        //     ]);

        if($user){
            return back()->with('toast', [
                'type' => 'success',
                'message' => "{$user->name} updated successfully!",
            ]);
        } else {
            return back()->with('toast', [
                'type' => 'error',
                'message' => "Failed to updated user.",
            ]);
        }

    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $role = User::findOrFail($id);
        $name = $role->name;

        $role->delete();

        return redirect()->route('Role.Index')->with('toast', [
            'type' => 'success',
            'message' => "Data {$name} deleted successfully!",
        ]);
    }
}
