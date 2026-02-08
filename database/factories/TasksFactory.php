<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Tasks>
 */
class TasksFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = $this->faker->randomElement(['pending', 'in_progress', 'done']);

        return [
            'user_id' => User::factory(),
            'title' => $this->faker->sentence(3),
            'description' => $this->faker->optional()->paragraph(),
            'status' => $status,
            'priority' => $this->faker->numberBetween(0, 5),
            'due_date' => $this->faker->optional(0.6)->dateTimeBetween('now', '+30 days'),
            'completed_at' => $status === 'done' ? $this->faker->dateTimeBetween('-10 days', 'now') : null,
        ];
    }
}
