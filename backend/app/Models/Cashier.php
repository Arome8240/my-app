<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Cashier extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'cashier'; 

    protected $fillable = [
        'name',
        'email',
        'password',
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
}

