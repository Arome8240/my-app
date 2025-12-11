<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('classes', function (Blueprint $table) {
            $table->id();

            $table->string('class_name')->unique();

            $table->unsignedBigInteger('form_teacher_id')->nullable();
            $table->foreign('form_teacher_id')
                ->references('id')
                ->on('teachers')
                ->nullOnDelete();

            $table->unsignedBigInteger('result_template_id')->nullable();
            $table->foreign('result_template_id')
                ->references('id')
                ->on('result_templates')
                ->nullOnDelete();

            $table->unsignedBigInteger('record_template_id')->nullable();
            $table->foreign('record_template_id')
                ->references('id')
                ->on('record_templates')
                ->nullOnDelete();

            $table->unsignedBigInteger('level_id')->nullable();
            $table->foreign('level_id')
                ->references('id')
                ->on('levels')
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('classes');
    }
};
