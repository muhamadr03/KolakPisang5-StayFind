<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Facility;

class FacilitySeeder extends Seeder
{
    public function run(): void
    {
        $facilities = [
            ['name' => 'WiFi', 'icon' => 'wifi'],
            ['name' => 'AC', 'icon' => 'wind'],
            ['name' => 'Kamar Mandi Dalam', 'icon' => 'bath'],
            ['name' => 'Parkir Motor', 'icon' => 'bike'],
            ['name' => 'Parkir Mobil', 'icon' => 'car'],
            ['name' => 'Dapur Bersama', 'icon' => 'utensils'],
            ['name' => 'Laundry', 'icon' => 'shirt'],
            ['name' => 'Keamanan 24 Jam', 'icon' => 'shield'],
            ['name' => 'CCTV', 'icon' => 'camera'],
            ['name' => 'Kasur', 'icon' => 'bed'],
            ['name' => 'Lemari', 'icon' => 'archive'],
            ['name' => 'Meja Belajar', 'icon' => 'book-open'],
            ['name' => 'Kipas Angin', 'icon' => 'fan'],
            ['name' => 'Air Panas', 'icon' => 'droplets'],
            ['name' => 'TV', 'icon' => 'tv'],
            ['name' => 'Kulkas', 'icon' => 'thermometer'],
            ['name' => 'Balkon', 'icon' => 'sun'],
            ['name' => 'Taman', 'icon' => 'trees'],
        ];

        foreach ($facilities as $facility) {
            Facility::firstOrCreate(
                ['name' => $facility['name']],
                ['icon' => $facility['icon']]
            );
        }
    }
}
