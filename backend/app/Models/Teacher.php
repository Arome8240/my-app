<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Teacher extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'teacher'; // matches migration

    protected $fillable = [
        'name',
        'email',
        'password',
        'subject',
        'class',
        'address',
        'phone',
        'gender',
        'profile_url',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'password' => 'hashed',
    ];

    // Teacher has many subjects
    public function subjects()
    {
        return $this->hasMany(Subject::class, 'teacher_id');
    }

    // Teacher can be a form teacher for many classes
    public function classes()
    {
        return $this->hasMany(Classroom::class, 'form_teacher_id');
    }
}
