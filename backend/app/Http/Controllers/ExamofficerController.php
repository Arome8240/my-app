<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Examofficer;
use Illuminate\support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;


class ExamofficerController extends Controller
{
    //
    function register_examofficer(Request $request){
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:examofficer',
            'password' => 'required|string|min:8',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'gender' => 'nullable|string|in:male,female,other',
            'profile_url' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $data = $validator->validated();
        $data['password'] = Hash::make($data['password']);

        $examofficer =Examofficer::create($data);
        return response()->json(['message' => 'Examofficer registered successful', 'examofficer' => $examofficer], 201);
    }

    function login(Request $request){
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $user = Examofficer::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->josn(['message' => 'Invalid credentials'], 401);
        }
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['message' => 'Login successful', 'access_token' => $token, 'token_type' => 'Bearer', 'user' =>$user], 200);
    }
}
 