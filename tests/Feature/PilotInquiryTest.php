<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PilotInquiryTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_renders_inertia_home_component(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Home');
    }

    public function test_pilot_inquiry_can_be_submitted_and_stored(): void
    {
        $payload = [
            'name' => 'Dr. Sharma',
            'role' => 'Placement Officer',
            'institution' => 'Bundelkhand University, Jhansi',
            'email' => 'placement@bujhansi.ac.in',
            'phone' => '9876543210',
            'batchSize' => '30–50 Students (Pilot)',
        ];

        $response = $this->postJson('/pilot-inquiries', $payload);

        $response->assertStatus(201)
            ->assertJson(['ok' => true]);

        $this->assertDatabaseHas('pilot_inquiries', [
            'name' => 'Dr. Sharma',
            'email' => 'placement@bujhansi.ac.in',
            'phone' => '9876543210',
            'batch_size' => '30–50 Students (Pilot)',
        ]);
    }

    public function test_pilot_inquiry_requires_strict_10_digit_integer_phone(): void
    {
        foreach (['12345', '12345678901', '98765abcde', '+919876543210'] as $invalidPhone) {
            $response = $this->postJson('/pilot-inquiries', [
                'name' => 'Dr. Sharma',
                'role' => 'Placement Officer',
                'institution' => 'Bundelkhand University, Jhansi',
                'email' => 'placement@bujhansi.ac.in',
                'phone' => $invalidPhone,
                'batchSize' => '30–50 Students (Pilot)',
            ]);

            $response->assertStatus(422)
                ->assertJsonValidationErrors(['phone']);
        }
    }
}
