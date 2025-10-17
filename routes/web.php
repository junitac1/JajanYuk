<?php
use App\Models\Createmenu;
use App\Http\Controllers\UserControllers;
use App\Http\Controllers\CreatemenuController;
use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;
use App\Http\Middleware\AdminMiddleware;
use Inertia\Inertia;

Route::get('/', function () {
    // return Inertia::render('welcome2'); 
    // Route::get('user', [CreatemenuController::class, 'indexuser'])->name('Menu.user'); 
        $menus = Createmenu::with('kategori')->get();
    
        return Inertia::render('welcome2', [
            'createmenus' => $menus,
        ]);


})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::middleware(['role:admin'])->group(function () {

        Route::get('/dashboard', function () {
            return Inertia::render('dashboard');
        })->name('dashboard');

        //crud menu
            Route::get('menulist', [CreatemenuController::class, 'indexmenu'])->name('Menu.Index');
            Route::get('menulist/create', [CreatemenuController::class, 'create'])->name('Menu.Create');
            Route::post('menulist', [CreatemenuController::class, 'store'])->name('Menu.Store');
            // get = ini ngambil dari href 
            Route::get('menulist/{id}/edit', [CreatemenuController::class, 'edit'])->name('Menu.Edit');
            Route::put('menulist/{id}', [CreatemenuController::class, 'update'])->name('Menu.Update');
            Route::delete('menulist/{id}', [CreatemenuController::class, 'destroy'])->name('Menu.Destroy');


            //crud kategori
            Route::get('categories', [CategoriesController::class, 'index'])->name('Kategori.Index');
            Route::get('categories/create', [CategoriesController::class, 'create'])->name('Kategori.Create');
            Route::post('categories', [CategoriesController::class, 'store'])->name('Kategori.Store');
            Route::get('categories/{id}/edit', [CategoriesController::class, 'edit'])->name('Kategori.Edit');
            Route::put('categories/{id}', [CategoriesController::class, 'update'])->name('Kategori.Update');
            Route::delete('categories/{id}', [CategoriesController::class, 'destroy'])->name('Kategori.Destroy');

            //crud role
            Route::get('role', [UserControllers::class, 'index'])->name('Role.Index');
            Route::delete('role/{id}', [UserControllers::class, 'destroy'])->name('Role.destroy');
            Route::put('/role/{id}', [UserControllers::class, 'update'])->name('role.update');

            // Route::get('user', [CreatemenuController::class, 'indexuser'])->name('user');
            // Route::get('menu', [CreatemenuController::class, 'indexuser'])->name('Menu.menu'); 
            // Route::get('about', [CreatemenuController::class, 'indexuser'])->name('Menu.about'); 
            // Route::get('contact', [CreatemenuController::class, 'indexuser'])->name('Menu.contact'); 
            // Route::get('cart', [CreatemenuController::class, 'indexuser'])->name('Menu.cart'); 
            // Route::get('profilepage', [CreatemenuController::class, 'indexpro'])->name('Menu.profilepage'); 
        });

        
        Route::middleware(['role:user, admin'])->group(function () {
            Route::get('user', [CreatemenuController::class, 'indexuser'])->name('user');
            Route::get('menu', [CreatemenuController::class, 'indexuser'])->name('Menu.menu'); 
            Route::get('about', [CreatemenuController::class, 'indexuser'])->name('Menu.about'); 
            Route::get('contact', [CreatemenuController::class, 'indexuser'])->name('Menu.contact'); 
            Route::get('cart', [CreatemenuController::class, 'indexuser'])->name('Menu.cart'); 
            Route::get('profilepage', [CreatemenuController::class, 'indexpro'])->name('Menu.profilepage'); 
        });

});


   Route::get('user', [CreatemenuController::class, 'indexuser'])->name('Menu.user'); 
   Route::get('menu', [CreatemenuController::class, 'indexuser'])->name('Menu.menu'); 
   Route::get('about', [CreatemenuController::class, 'indexuser'])->name('Menu.about'); 
   Route::get('contact', [CreatemenuController::class, 'indexuser'])->name('Menu.contact'); 
   Route::get('cart', [CreatemenuController::class, 'indexuser'])->name('Menu.cart'); 
   Route::get('profilepage', [CreatemenuController::class, 'indexpro'])->name('Menu.profilepage'); 

   





// Route::get('user', function () {
//     $menus = Createmenu::with('kategori')->get();

//     return Inertia::render('user/App', [
//         'createmenus' => $menus,
//     ]);
// })->name('user');



require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
