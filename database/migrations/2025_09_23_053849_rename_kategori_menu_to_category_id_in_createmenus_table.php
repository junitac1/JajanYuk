<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('createmenus', function (Blueprint $table) {
            $table->renameColumn('kategori_menu', 'kategori_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('createmenus', function (Blueprint $table) {
            $table->renameColumn('kategori_id', 'kategori_menu');
        });
    }
};
