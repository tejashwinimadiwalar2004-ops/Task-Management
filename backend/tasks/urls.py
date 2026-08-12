from django.urls import path
from . import views


urlpatterns = [

    # ============================================================
    # HOME
    # ============================================================

    path(
        '',
        views.home,
        name='home'
    ),


    # ============================================================
    # ADMIN AUTHENTICATION
    # ============================================================

    path(
        'login/',
        views.login_view,
        name='login'
    ),

    path(
        'register/',
        views.register_view,
        name='register'
    ),

    path(
        'logout/',
        views.logout_view,
        name='logout'
    ),


    # ============================================================
    # ADMIN DASHBOARD
    # ============================================================

    path(
        'dashboard/',
        views.dashboard,
        name='dashboard'
    ),


    # ============================================================
    # TASK MANAGEMENT
    # ============================================================

    path(
        'add-task/',
        views.add_task,
        name='add_task'
    ),

    path(
        'edit-task/<int:task_id>/',
        views.edit_task,
        name='edit_task'
    ),

    path(
        'delete-task/<int:task_id>/',
        views.delete_task,
        name='delete_task'
    ),

]