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
        $table->foreignId('kategori_id')->change();
        $table->foreign('kategori_id')->references('id')->on('categories')->onDelete('cascade');
    });
}

public function down(): void
{
    Schema::table('createmenus', function (Blueprint $table) {
        $table->string('kategori_id', 255)->change();
        $table->dropForeign(['kategori_id']);
    });
}

};
