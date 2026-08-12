from django.db import models
from django.contrib.auth.models import User


class Task(models.Model):

    # ============================================================
    # PRIORITY OPTIONS
    # ============================================================

    PRIORITY_CHOICES = [
        ('Low', 'Low'),
        ('Medium', 'Medium'),
        ('High', 'High'),
    ]

    # ============================================================
    # STATUS OPTIONS
    # ============================================================

    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('In Progress', 'In Progress'),
        ('Completed', 'Completed'),
    ]

    # ============================================================
    # USER
    # Each task belongs to the logged-in admin/user
    # ============================================================

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    # ============================================================
    # TASK TITLE
    # ============================================================

    title = models.CharField(
        max_length=200
    )

    # ============================================================
    # DESCRIPTION
    # ============================================================

    description = models.TextField(
        blank=True
    )

    # ============================================================
    # PRIORITY
    # ============================================================

    priority = models.CharField(
        max_length=20,
        choices=PRIORITY_CHOICES,
        default='Medium'
    )

    # ============================================================
    # STATUS
    # ============================================================

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )

    # ============================================================
    # DUE DATE
    # ============================================================

    due_date = models.DateField(
        null=True,
        blank=True
    )

    # ============================================================
    # CREATED DATE
    # ============================================================

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    # ============================================================
    # DISPLAY TASK NAME
    # ============================================================

    def __str__(self):
        return self.title