var app = angular.module('studentReminderApp', []);

    // Define Controller
    app.controller('TaskController', function($scope, $interval) {
        // Initial Mock Database State
        $scope.tasks = [
            { id: 1, title: "Physics Lab Report", type: "Assignment", date: new Date("2026-07-22"), completed: false },
            { id: 2, title: "Chemistry Midterm", type: "Exam", date: new Date("2026-07-25"), completed: false }
        ];

        // Object instance for form tracking
        $scope.newTask = {};

        // Add task logic
        $scope.addTask = function() {
            var taskToAdd = {
                id: Date.now(),
                title: $scope.newTask.title,
                type: $scope.newTask.type,
                date: $scope.newTask.date,
                completed: false
            };
            
            $scope.tasks.push(taskToAdd);
            
            // Reset input form structural fields
            $scope.newTask.title = '';
            $scope.newTask.date = null;
        };

        // Complete task logic
        $scope.completeTask = function(task) {
            task.completed = true;
        };

        // Utility to count pending statuses dynamically
        $scope.getPendingCount = function() {
            var count = 0;
            angular.forEach($scope.tasks, function(task) {
                if (!task.completed) count++;
            });
            return count;
        };

        // Request browser permission for notifications
        if (Notification.permission !== "granted") {
            Notification.requestPermission();
        }

        // AngularJS $interval Service acts like a background thread reminder
        $interval(function() {
            var pending = $scope.getPendingCount();
            if (pending > 0 && Notification.permission === "granted") {
                new Notification("Pending Work Reminder", {
                    body: "You still have " + pending + " incomplete academic tasks pending!",
                    icon: "https://unsplash.com"
                });
            }
        }, 120000); // Triggers every 2 minutes
    });