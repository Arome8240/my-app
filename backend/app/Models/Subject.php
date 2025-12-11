<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Subject extends Model
{
    use HasFactory;

    protected $table = 'subjects'; // matches migration

    protected $fillable = [
        'name',
        'code',
        'teacher_id',
        'level',
    ];

    // Subject belongs to one teacher
    public function teacher()
    {
        return $this->belongsTo(Teacher::class, 'teacher_id');
    }

    // Subject belongs to many classes
    public function classes()
    {
        return $this->belongsToMany(Classroom::class, 'class_subject', 'subject_id', 'class_id');
    }
}
