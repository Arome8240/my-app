<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Subject;
use Illuminate\Support\Facades\Validator; // correct casing

class SubjectController extends Controller
{
    // List all subjects
    public function index()
    {
        $subjects = Subject::with('teacher')->get();
        return response()->json([
            'message' => 'Subjects retrieved successfully',
            'subjects' => $subjects
        ], 200);
    }

    // Create a new subject
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'       => 'required|string|max:255|unique:subjects,name',
            'code'       => 'nullable|string|max:50|unique:subjects,code',
            'teacher_id' => 'nullable|exists:teachers,id',
            'level'      => 'nullable|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $subject = Subject::create($validator->validated());

        return response()->json([
            'message' => 'Subject created successfully',
            'subject' => $subject
        ], 201);
    }

    // Show a single subject
    public function show($id)
    {
        $subject = Subject::with('teacher')->find($id);

        if (!$subject) {
            return response()->json(['message' => 'Subject not found'], 404);
        }

        return response()->json([
            'message' => 'Subject retrieved successfully',
            'subject' => $subject
        ], 200);
    }

    // Update a subject
    public function update(Request $request, $id)
    {
        $subject = Subject::find($id);
        if (!$subject) {
            return response()->json(['message' => 'Subject not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'name'       => 'sometimes|required|string|max:255|unique:subjects,name,' . $subject->id,
            'code'       => 'nullable|string|max:50|unique:subjects,code,' . $subject->id,
            'teacher_id' => 'nullable|exists:teachers,id',
            'level'      => 'nullable|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $subject->update($validator->validated());

        return response()->json([
            'message' => 'Subject updated successfully',
            'subject' => $subject
        ], 200);
    }

    // Delete a subject
    public function destroy($id)
    {
        $subject = Subject::find($id);
        if (!$subject) {
            return response()->json(['message' => 'Subject not found'], 404);
        }

        $subject->delete();

        return response()->json(['message' => 'Subject deleted successfully'], 200);
    }
}
