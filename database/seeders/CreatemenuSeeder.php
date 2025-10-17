<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use App\Models\Createmenu;

class CreatemenuSeeder extends Seeder
{
    public function run(): void
    {
        Createmenu::create([
            'nama_menu'      => 'test',
            'deskripsi_menu' => 'test',
            'harga_menu'     => 20000,
            'kategori_id'  => '1',
            'gambar_menu'    => '',
        ]);
    }
}
