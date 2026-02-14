from django.urls import path
from .views import (
    HabitListCreateView,
    HabitDeleteView,
    toggle_habit,
)

urlpatterns = [
    path("habits/", HabitListCreateView.as_view()),
    path("habits/<int:pk>/delete/", HabitDeleteView.as_view()),
    path("habits/<int:pk>/toggle/", toggle_habit),
]
