from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.contrib import messages

from .models import Task


# ============================================================
# HOME PAGE
# ============================================================

def home(request):
    return render(request, 'tasks/index.html')


# ============================================================
# LOGIN
# ============================================================

def login_view(request):

    if request.user.is_authenticated:
        return redirect('dashboard')

    if request.method == 'POST':

        username = request.POST.get('username', '').strip()
        password = request.POST.get('password', '')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:

            login(request, user)

            next_url = request.POST.get('next')

            if next_url:
                return redirect(next_url)

            return redirect('dashboard')

        else:

            messages.error(
                request,
                'Invalid username or password.'
            )

    return render(
        request,
        'registration/login.html'
    )


# ============================================================
# REGISTER
# ============================================================

def register_view(request):

    if request.user.is_authenticated:
        return redirect('dashboard')

    if request.method == 'POST':

        username = request.POST.get('username', '').strip()
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')
        confirm_password = request.POST.get('confirm_password', '')

        # Check empty fields
        if not username or not email or not password:

            messages.error(
                request,
                'Please fill in all required fields.'
            )

            return render(
                request,
                'registration/register.html'
            )

        # Check username
        if User.objects.filter(username=username).exists():

            messages.error(
                request,
                'Username already exists.'
            )

            return render(
                request,
                'registration/register.html'
            )

        # Check email
        if User.objects.filter(email=email).exists():

            messages.error(
                request,
                'Email is already registered.'
            )

            return render(
                request,
                'registration/register.html'
            )

        # Check password
        if password != confirm_password:

            messages.error(
                request,
                'Passwords do not match.'
            )

            return render(
                request,
                'registration/register.html'
            )

        # Password length
        if len(password) < 6:

            messages.error(
                request,
                'Password must contain at least 6 characters.'
            )

            return render(
                request,
                'registration/register.html'
            )

        # Create user
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        user.save()

        messages.success(
            request,
            'Account created successfully. Please login.'
        )

        return redirect('login')

    return render(
        request,
        'registration/register.html'
    )


# ============================================================
# LOGOUT
# ============================================================

@login_required
def logout_view(request):

    logout(request)

    messages.success(
        request,
        'You have been logged out successfully.'
    )

    return redirect('login')


# ============================================================
# DASHBOARD
# ============================================================

@login_required
def dashboard(request):

    # Get only the logged-in admin's tasks
    tasks = Task.objects.filter(
        user=request.user
    ).order_by(
        'due_date',
        '-created_at'
    )

    # --------------------------------------------------------
    # TOTAL TASKS
    # --------------------------------------------------------

    total_tasks = tasks.count()

    # --------------------------------------------------------
    # STATUS COUNTS
    #
    # iexact makes the comparison case-insensitive.
    #
    # Therefore:
    # "In Progress"
    # "in progress"
    # "IN PROGRESS"
    #
    # will all be counted correctly.
    # --------------------------------------------------------

    pending_tasks = tasks.filter(
        status__iexact='Pending'
    ).count()

    in_progress_tasks = tasks.filter(
        status__iexact='In Progress'
    ).count()

    completed_tasks = tasks.filter(
        status__iexact='Completed'
    ).count()

    # --------------------------------------------------------
    # OVERDUE TASKS
    # --------------------------------------------------------

    from django.utils import timezone

    today = timezone.localdate()

    overdue_tasks = tasks.filter(
        due_date__lt=today
    ).exclude(
        status__iexact='Completed'
    ).count()

    # --------------------------------------------------------
    # COMPLETION RATE
    # --------------------------------------------------------

    if total_tasks > 0:
        completion_rate = round(
            (completed_tasks / total_tasks) * 100
        )
    else:
        completion_rate = 0

    # --------------------------------------------------------
    # CONTEXT
    # --------------------------------------------------------

    context = {

        'tasks': tasks,

        'total_tasks': total_tasks,

        'pending_tasks': pending_tasks,

        'in_progress_tasks': in_progress_tasks,

        'completed_tasks': completed_tasks,

        'overdue_tasks': overdue_tasks,

        'completion_rate': completion_rate,

    }

    return render(
        request,
        'tasks/dashboard.html',
        context
    )


# ============================================================
# ADD TASK
# ============================================================

@login_required
def add_task(request):

    if request.method == 'POST':

        title = request.POST.get('title', '').strip()
        description = request.POST.get('description', '').strip()
        priority = request.POST.get('priority')
        due_date = request.POST.get('due_date')
        status = request.POST.get('status')

        Task.objects.create(

            user=request.user,

            title=title,

            description=description,

            priority=priority,

            due_date=due_date,

            status=status

        )

        messages.success(
            request,
            'Task added successfully!'
        )

        return redirect('dashboard')

    return render(
        request,
        'tasks/add_task.html'
    )


# ============================================================
# EDIT TASK
# ============================================================

@login_required
def edit_task(request, task_id):

    task = get_object_or_404(
        Task,
        id=task_id,
        user=request.user
    )

    if request.method == 'POST':

        task.title = request.POST.get(
            'title',
            ''
        ).strip()

        task.description = request.POST.get(
            'description',
            ''
        ).strip()

        task.priority = request.POST.get(
            'priority'
        )

        task.due_date = request.POST.get(
            'due_date'
        )

        task.status = request.POST.get(
            'status'
        )

        task.save()

        messages.success(
            request,
            'Task updated successfully!'
        )

        return redirect('dashboard')

    return render(
        request,
        'tasks/edit_task.html',
        {
            'task': task
        }
    )


# ============================================================
# DELETE TASK
# ============================================================

@login_required
def delete_task(request, task_id):

    task = get_object_or_404(
        Task,
        id=task_id,
        user=request.user
    )

    task.delete()

    messages.success(
        request,
        'Task deleted successfully!'
    )

    return redirect('dashboard')