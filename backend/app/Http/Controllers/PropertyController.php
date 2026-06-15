<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    public function index(Request $request)
    {
        $query = Property::query()->with(['images' => function ($q) {
            $q->where('is_thumbnail', true)->orWhere('id', '>', 0);
        }, 'facilities']);

        if ($request->has('search') && $request->search != '') {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('city', 'like', '%' . $request->search . '%')
                  ->orWhere('address', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->has('city') && $request->city != '') {
            $query->where('city', $request->city);
        }

        if ($request->has('gender_type') && $request->gender_type != '') {
            $query->where('gender_type', $request->gender_type);
        }

        if ($request->has('min_price') && $request->min_price != '') {
            $query->where('price_per_month', '>=', $request->min_price);
        }

        if ($request->has('max_price') && $request->max_price != '') {
            $query->where('price_per_month', '<=', $request->max_price);
        }

        $properties = $query->paginate(12);

        // Map to ensure only one thumbnail is easily accessible
        $properties->getCollection()->transform(function ($property) {
            $thumbnail = $property->images->where('is_thumbnail', true)->first();
            if (!$thumbnail) {
                 $thumbnail = $property->images->first();
            }
            $property->thumbnail = $thumbnail ? $thumbnail->image_url : null;
            return $property;
        });

        return response()->json($properties);
    }

    public function show($id)
    {
        $property = Property::with(['images', 'facilities', 'rooms' => function ($q) {
            $q->where('room_status', 'available');
        }, 'owner'])->findOrFail($id);

        return response()->json($property);
    }

    public function featured()
    {
        $properties = Property::with(['images' => function ($q) {
            $q->where('is_thumbnail', true)->orWhere('id', '>', 0);
        }, 'facilities'])
            ->where('room_available', '>', 0)
            ->inRandomOrder()
            ->limit(6)
            ->get()
            ->map(function ($property) {
                 $thumbnail = $property->images->where('is_thumbnail', true)->first();
                 if (!$thumbnail) {
                      $thumbnail = $property->images->first();
                 }
                 $property->thumbnail = $thumbnail ? $thumbnail->image_url : null;
                 return $property;
            });

        return response()->json(['data' => $properties]);
    }
}
