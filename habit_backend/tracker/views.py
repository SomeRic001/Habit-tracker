from datetime import date
from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Habit, HabitLog
from .serializers import HabitSerializer


class HabitListCreateView(generics.ListCreateAPIView):
    queryset = Habit.objects.filter(is_active=True)
    serializer_class = HabitSerializer


class HabitDeleteView(generics.DestroyAPIView):
    queryset = Habit.objects.all()
    serializer_class = HabitSerializer


@api_view(["POST"])
def toggle_habit(request, pk):
    try:
        habit = Habit.objects.get(pk=pk)
    except Habit.DoesNotExist:
        return Response({"error": "Habit not found"}, status=404)

    today = date.today()

    log, created = HabitLog.objects.get_or_create(
        habit=habit,
        date=today,
        defaults={"completed": True},
    )

    if not created:
        log.completed = not log.completed
        log.save()

    return Response({"status": "toggled"})
