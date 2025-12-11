<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Classroom;
use Illuminate\support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;


class ClassroomController extends Controller
{
    //
    public function create_classroom(Request $request)
{
    $validator = Validator::make($request->all(), [
        'class_name'       => 'required|string|max:255',
        'subject_ids'      => 'array',
        'subject_ids.*'    => 'exists:subjects,id', // each id must exist
        'form_teacher_id'  => 'nullable|exists:teachers,id',
        'result_template_id' => 'nullable|exists:result_templates,id',
        'record_template_id' => 'nullable|exists:record_templates,id',
        'level_id'         => 'nullable|exists:levels,id',
    ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Separate subjects from other class data
            $data = $validator->validated();
            $subject_ids = $data['subject_ids'] ?? [];
            unset($data['subject_ids']);

        // Create the class
            $class = Classroom::create($data);

        // Attach subjects via pivot table
        if (!empty($subject_ids)) {
            $class->subjects()->attach($subject_ids);
        }

        return response()->json([
            'message' => 'Class created successfully',
            'class'   => $class->load('subjects') // include subjects in response
            ], 201);
        }

    }   
