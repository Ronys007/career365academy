<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PilotInquiry extends Model
{
    protected $fillable = [
        'name',
        'role',
        'institution',
        'email',
        'phone',
        'batch_size',
        'notes',
    ];
}
