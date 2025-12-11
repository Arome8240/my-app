<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Teacher;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;


class TeacherController extends Controller
{
    // create teacher account
    function register_teacher(Request $request){
        $validator = Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:teacher',
        'password' => 'required|string|min:8',
        'subject'  => 'required|string|max:500', 
        'address'  => 'nullable|string|max:500',
        'phone'  => 'nullable|string|max:20',
        'gender' => 'nullable|string|in:male,female,other',
        'class' => 'required|string|max:100',
        'profile_url' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $data = $validator->validated();
        $data['password'] = Hash::make($data['password']);

        $teacher =Teacher::create($data);
        return response()->json(['message' => 'Teacher registered successfully', 'teacher' => $teacher], 201);
    }

        // teacher login
    function login(Request $request){
        $validator = Validator::make($request->all(), [
            'login' => 'required|string',//email or number
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $login = $request->login;

        //determine if login is email or number
        if (filter_var($login, FILTER_VALIDATE_EMAIL)) {
            $user = Teacher::where('email', $login)->first();
        } else {
            $user = Teacher::where('phone', $login)->first();
        }

        // check if user exists and password is correct
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        // Generate token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['message' => 'Login successful', 'access_token' => $token, 'token_type' => 'Bearer', 'user' =>$user], 200);
    }

}
