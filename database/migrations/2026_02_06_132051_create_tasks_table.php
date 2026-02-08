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
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            // foreign key to users table
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            $table->string('title');
            $table->text('description')->nullable();

            // status (pending, in_progress, done)
            $table->string('status', 20)->default('pending')->index();

            // priority 0..5
            $table->tinyInteger('priority')->default(0);

            $table->dateTime('due_date')->nullable()->index();
            $table->dateTime('completed_at')->nullable();

            $table->softDeletes();
            $table->timestamps();

            // additional indexes
            $table->index(['user_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
