from rest_framework import serializers
from datetime import date, timedelta
from .models import Habit, HabitLog


class HabitSerializer(serializers.ModelSerializer):
    streak = serializers.SerializerMethodField()
    completed_today = serializers.SerializerMethodField()

    class Meta:
        model = Habit
        fields = [
            "id",
            "name",
            "description",
            "created_at",
            "is_active",
            "streak",
            "completed_today",
        ]

    def get_streak(self, obj):
        logs = set(
            obj.logs.filter(completed=True)
            .values_list("date", flat=True)
        )

        today = date.today()
        streak = 0
        current_day = today

        while current_day in logs:
            streak += 1
            current_day -= timedelta(days=1)

        return streak

    def get_completed_today(self, obj):
        return obj.logs.filter(date=date.today(), completed=True).exists()
