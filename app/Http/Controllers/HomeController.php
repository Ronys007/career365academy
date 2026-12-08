<?php

namespace App\Http\Controllers;

use App\Models\PilotInquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home');
    }

    public function storePilotInquiry(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'role' => ['required', 'string', 'max:120'],
            'institution' => ['required', 'string', 'max:180'],
            'email' => ['required', 'email', 'max:180'],
            'phone' => ['required', 'digits:10'],
            'batchSize' => ['required', 'string', 'max:80'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $inquiry = PilotInquiry::create([
            'name' => $validated['name'],
            'role' => $validated['role'],
            'institution' => $validated['institution'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'batch_size' => $validated['batchSize'],
            'notes' => $validated['notes'] ?? null,
        ]);

        return response()->json([
            'ok' => true,
            'inquiry_id' => $inquiry->id,
        ], 201);
    }
}
