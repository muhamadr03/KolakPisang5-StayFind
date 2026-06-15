<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\PropertyFacility;
use App\Models\Room;
use App\Models\User;
use App\Models\Facility;

class PropertySeeder extends Seeder
{
    public function run(): void
    {
        // Create a dummy owner if not exists
        $owner = User::firstOrCreate(
            ['email' => 'owner@stayfind.id'],
            [
                'full_name' => 'Budi Santoso',
                'password' => bcrypt('password'),
                'role' => 'owner',
                'phone' => '081234567890',
            ]
        );

        $facilities = Facility::all()->keyBy('name');

        $properties = [
            [
                'title' => 'Kost Melati Indah',
                'description' => 'Kost nyaman dan bersih di pusat kota Bandung. Dekat dengan kampus dan pusat perbelanjaan. Lingkungan aman dengan penjaga 24 jam. Cocok untuk mahasiswa dan pekerja muda yang ingin tinggal dengan nyaman tanpa harus mengorbankan aksesibilitas.',
                'address' => 'Jl. Dago No. 45, Coblong, Bandung, Jawa Barat',
                'latitude' => -6.8972,
                'longitude' => 107.6106,
                'price_per_month' => 1200000,
                'gender_type' => 'female',
                'room_total' => 10,
                'room_available' => 4,
                'city' => 'Bandung',
                'facilities' => ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Laundry', 'Keamanan 24 Jam', 'Kasur', 'Lemari', 'Meja Belajar'],
                'images' => [
                    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Puri Mahasiswa',
                'description' => 'Kost strategis dekat Universitas Padjadjaran Bandung. Fasilitas lengkap dengan WiFi kencang dan area parkir luas. Kamar bersih dan terawat dengan pencahayaan alami yang baik.',
                'address' => 'Jl. Dipatiukur No. 12, Lebakgede, Coblong, Bandung',
                'latitude' => -6.8911,
                'longitude' => 107.6073,
                'price_per_month' => 900000,
                'gender_type' => 'male',
                'room_total' => 12,
                'room_available' => 6,
                'city' => 'Bandung',
                'facilities' => ['WiFi', 'Parkir Motor', 'Dapur Bersama', 'Keamanan 24 Jam', 'Kasur', 'Lemari', 'Kipas Angin'],
                'images' => [
                    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
                    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
                    'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&q=80',
                    'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Griya Asri',
                'description' => 'Hunian modern dengan konsep minimalis di Yogyakarta. Dekat Malioboro dan Kraton Yogyakarta. Suasana tenang dan nyaman, cocok untuk profesional muda dan mahasiswa.',
                'address' => 'Jl. Prawirotaman No. 22, Mergangsan, Yogyakarta',
                'latitude' => -7.8243,
                'longitude' => 110.3695,
                'price_per_month' => 750000,
                'gender_type' => 'mixed',
                'room_total' => 8,
                'room_available' => 3,
                'city' => 'Yogyakarta',
                'facilities' => ['WiFi', 'AC', 'Parkir Motor', 'Dapur Bersama', 'Kasur', 'Lemari', 'Meja Belajar', 'CCTV'],
                'images' => [
                    'https://images.unsplash.com/photo-1551361415-69c87624334f?w=800&q=80',
                    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
                    'https://images.unsplash.com/photo-1533779183510-8f55a55a8647?w=800&q=80',
                    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Exclusive Menteng',
                'description' => 'Kost premium di kawasan elit Menteng Jakarta Pusat. Fasilitas bintang lima dengan keamanan 24 jam, CCTV, dan akses kartu. Cocok untuk eksekutif muda dan profesional.',
                'address' => 'Jl. HOS Cokroaminoto No. 78, Menteng, Jakarta Pusat',
                'latitude' => -6.1944,
                'longitude' => 106.8294,
                'price_per_month' => 4500000,
                'gender_type' => 'mixed',
                'room_total' => 6,
                'room_available' => 2,
                'city' => 'Jakarta',
                'facilities' => ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir Mobil', 'Parkir Motor', 'Laundry', 'Keamanan 24 Jam', 'CCTV', 'Kasur', 'TV', 'Kulkas'],
                'images' => [
                    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
                    'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&q=80',
                    'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800&q=80',
                    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Sejahtera Depok',
                'description' => 'Kost terjangkau dekat UI (Universitas Indonesia) Depok. Akses mudah ke stasiun KRL. Kamar bersih dengan lingkungan belajar yang kondusif.',
                'address' => 'Jl. Margonda Raya No. 156, Beji, Depok, Jawa Barat',
                'latitude' => -6.3648,
                'longitude' => 106.8328,
                'price_per_month' => 1100000,
                'gender_type' => 'female',
                'room_total' => 15,
                'room_available' => 7,
                'city' => 'Depok',
                'facilities' => ['WiFi', 'Kamar Mandi Dalam', 'Parkir Motor', 'Dapur Bersama', 'Laundry', 'Kasur', 'Lemari', 'Meja Belajar'],
                'images' => [
                    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
                    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
                    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
                    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Bintang Surabaya',
                'description' => 'Kost modern di jantung kota Surabaya. Dekat dengan pusat bisnis dan kampus ITS. Fasilitas lengkap dengan keamanan terjamin.',
                'address' => 'Jl. Raya Darmo No. 45, Wonokromo, Surabaya',
                'latitude' => -7.2866,
                'longitude' => 112.7346,
                'price_per_month' => 1500000,
                'gender_type' => 'male',
                'room_total' => 10,
                'room_available' => 5,
                'city' => 'Surabaya',
                'facilities' => ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir Motor', 'Keamanan 24 Jam', 'Kasur', 'Lemari', 'TV'],
                'images' => [
                    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80',
                    'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=800&q=80',
                    'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&q=80',
                    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Harmoni Semarang',
                'description' => 'Kost nyaman di Semarang tengah dekat Simpang Lima. Harga terjangkau dengan fasilitas memadai. Pemilik ramah dan responsif.',
                'address' => 'Jl. Pandanaran No. 90, Pleburan, Semarang Selatan',
                'latitude' => -6.9906,
                'longitude' => 110.4121,
                'price_per_month' => 700000,
                'gender_type' => 'mixed',
                'room_total' => 8,
                'room_available' => 4,
                'city' => 'Semarang',
                'facilities' => ['WiFi', 'Kipas Angin', 'Parkir Motor', 'Dapur Bersama', 'Kasur', 'Lemari'],
                'images' => [
                    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
                    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Green Living Bogor',
                'description' => 'Kost bernuansa alam di Bogor yang sejuk. Dikelilingi taman hijau dengan udara segar. Cocok untuk yang ingin suasana tenang jauh dari kebisingan kota.',
                'address' => 'Jl. Pajajaran No. 34, Tegallega, Bogor Tengah',
                'latitude' => -6.5971,
                'longitude' => 106.7958,
                'price_per_month' => 850000,
                'gender_type' => 'mixed',
                'room_total' => 6,
                'room_available' => 2,
                'city' => 'Bogor',
                'facilities' => ['WiFi', 'Kamar Mandi Dalam', 'Parkir Motor', 'Taman', 'Balkon', 'Kasur', 'Lemari', 'Meja Belajar'],
                'images' => [
                    'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80',
                    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
                    'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&q=80',
                    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Permata Dago',
                'description' => 'Kost premium di kawasan Dago Bandung yang terkenal. Pemandangan indah kota Bandung dari lantai atas. Fasilitas premium dengan desain modern.',
                'address' => 'Jl. Ir. H. Juanda No. 201, Dago, Coblong, Bandung',
                'latitude' => -6.8761,
                'longitude' => 107.6147,
                'price_per_month' => 2200000,
                'gender_type' => 'mixed',
                'room_total' => 8,
                'room_available' => 3,
                'city' => 'Bandung',
                'facilities' => ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir Motor', 'Laundry', 'Keamanan 24 Jam', 'CCTV', 'Kasur', 'Lemari', 'TV', 'Balkon'],
                'images' => [
                    'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800&q=80',
                    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
                    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
                    'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Mawar Putih Malang',
                'description' => 'Kost khusus putri di kota Malang yang sejuk. Dekat Universitas Brawijaya dan UIN Malang. Suasana aman, nyaman, dan kondusif untuk belajar.',
                'address' => 'Jl. Veteran No. 12, Lowokwaru, Malang, Jawa Timur',
                'latitude' => -7.9509,
                'longitude' => 112.6183,
                'price_per_month' => 800000,
                'gender_type' => 'female',
                'room_total' => 12,
                'room_available' => 5,
                'city' => 'Malang',
                'facilities' => ['WiFi', 'Kamar Mandi Dalam', 'Parkir Motor', 'Dapur Bersama', 'Laundry', 'Keamanan 24 Jam', 'Kasur', 'Lemari', 'Meja Belajar'],
                'images' => [
                    'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&q=80',
                    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80',
                    'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
                    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Sentosa Tangerang',
                'description' => 'Kost strategis di Tangerang dekat kawasan industri dan perkantoran. Akses mudah ke Bandara Soekarno-Hatta. Cocok untuk pekerja profesional.',
                'address' => 'Jl. Imam Bonjol No. 55, Karawaci, Tangerang',
                'latitude' => -6.1702,
                'longitude' => 106.6336,
                'price_per_month' => 1800000,
                'gender_type' => 'male',
                'room_total' => 10,
                'room_available' => 6,
                'city' => 'Tangerang',
                'facilities' => ['WiFi', 'AC', 'Kamar Mandi Dalam', 'Parkir Mobil', 'Parkir Motor', 'Laundry', 'Keamanan 24 Jam', 'Kasur', 'Lemari'],
                'images' => [
                    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
                    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80',
                    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
                ],
            ],
            [
                'title' => 'Kost Jogja Heritage',
                'description' => 'Kost dengan nuansa Jawa klasik di Yogyakarta. Arsitektur joglo yang indah dengan fasilitas modern. Dekat kawasan wisata dan pusat budaya.',
                'address' => 'Jl. Sosrowijayan No. 15, Gedong Tengen, Yogyakarta',
                'latitude' => -7.7978,
                'longitude' => 110.3641,
                'price_per_month' => 950000,
                'gender_type' => 'mixed',
                'room_total' => 7,
                'room_available' => 3,
                'city' => 'Yogyakarta',
                'facilities' => ['WiFi', 'Kamar Mandi Dalam', 'Parkir Motor', 'Taman', 'Kasur', 'Lemari', 'Kipas Angin', 'Meja Belajar'],
                'images' => [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
                    'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80',
                    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
                    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
                ],
            ],
        ];

        foreach ($properties as $data) {
            $property = Property::create([
                'owner_id' => $owner->id,
                'title' => $data['title'],
                'description' => $data['description'],
                'address' => $data['address'],
                'latitude' => $data['latitude'],
                'longitude' => $data['longitude'],
                'price_per_month' => $data['price_per_month'],
                'gender_type' => $data['gender_type'],
                'room_total' => $data['room_total'],
                'room_available' => $data['room_available'],
                'city' => $data['city'] ?? 'Bandung',
            ]);

            // Attach facilities
            $facilityIds = [];
            foreach ($data['facilities'] as $facilityName) {
                if (isset($facilities[$facilityName])) {
                    $facilityIds[] = $facilities[$facilityName]->id;
                }
            }
            $property->facilities()->sync($facilityIds);

            // Attach images
            foreach ($data['images'] as $index => $imageUrl) {
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_url' => $imageUrl,
                    'is_thumbnail' => $index === 0,
                ]);
            }

            // Create rooms
            $roomStatuses = ['available', 'available', 'available', 'booked', 'booked'];
            for ($i = 1; $i <= $data['room_total']; $i++) {
                $status = $i <= $data['room_available'] ? 'available' : 'booked';
                Room::create([
                    'property_id' => $property->id,
                    'room_code' => 'R' . str_pad($i, 2, '0', STR_PAD_LEFT),
                    'room_price' => $data['price_per_month'],
                    'room_status' => $status,
                ]);
            }
        }
    }
}
