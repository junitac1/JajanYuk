<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'name' => 'sinanggartulo',
            'email' => 'tulo@gmail.com',
            'password' => Hash::make('tulo12345'), 
            'role' => 'user',
        ]);

        User::create([
            'name' => 'amparpisang',
            'email' => 'pisang@gmail.com',
            'password' => Hash::make('pisang12345'),
            'role' => 'user',
        ]);

        User::create([
            'name' => 'biru',
            'email' => 'biru@gmail.com',
            'password' => Hash::make('biru12345'),
            'role' => 'user',
        ]);

        User::create([
            'name' => 'pelangi',
            'email' => 'pelangi@gmail.com',
            'password' => Hash::make('pelangi12345'),
            'role' => 'user',
        ]);

        $this->call([
        CreatemenuSeeder::class,
    ]);

    }
}
