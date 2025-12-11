<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Classroom extends Model
{
    use HasFactory;

    protected $table = 'classes'; // matches migration

    protected $fillable = [
        'class_name',
        'form_teacher_id',
        'result_template_id',
        'record_template_id',
        'level_id',
    ];

    // Class belongs to a form teacher
    public function formTeacher()
    {
        return $this->belongsTo(Teacher::class, 'form_teacher_id');
    }

    // Class belongs to a level
    public function level()
    {
        return $this->belongsTo(Level::class, 'level_id');
    }

    // Class has many subjects
    public function subjects()
    {
        return $this->belongsToMany(Subject::class, 'class_subject', 'class_id', 'subject_id');
    }
}
