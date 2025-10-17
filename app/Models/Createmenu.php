<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Createmenu extends Model
{
    /** @use HasFactory<\Database\Factories\CreatemenuFactory> */
    use HasFactory;

    protected $table = 'createmenus';

    protected $fillable = [
        'nama_menu',
        'deskripsi_menu',
        'harga_menu',
        'kategori_id',
        'gambar_menu',
    ];

    public function kategori()
    {
        return $this->belongsTo(Category::class, 'kategori_id');
    }
}
