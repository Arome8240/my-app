<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Guardian extends Model
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = [
        'name',
        'email',
        'password',
        'phone',
        'address',
        'gender',
        'occupation',
    ];

        protected $hidden = [
            'password',
            'remember_token',
        ];

        protected $casts = [
            'password' => 'hashed',
        ];
}

