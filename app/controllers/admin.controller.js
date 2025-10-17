angular.module('maoriCulturalApp')
.controller('AdminController', ['$scope', 'AuthService', 'AdminService', 'ArtifactService', 
function($scope, AuthService, AdminService, ArtifactService) {
    $scope.stats = {};
    $scope.recentActivity = {};
    $scope.pendingArtifacts = [];
    $scope.users = [];
    $scope.loading = true;
    $scope.currentView = 'dashboard';

    function init() {
        // Determine current view based on route
        var path = window.location.hash;
        if (path.includes('/admin/users')) {
            $scope.currentView = 'users';
        } else if (path.includes('/admin/artifacts/pending')) {
            $scope.currentView = 'pending';
        } else {
            $scope.currentView = 'dashboard';
        }
        
        loadData();
    }

    function loadData() {
        $scope.loading = true;
        
        if ($scope.currentView === 'dashboard') {
            loadDashboardData();
        } else if ($scope.currentView === 'users') {
            loadUsers();
        } else if ($scope.currentView === 'pending') {
            loadPendingArtifacts();
        }
    }

    function loadDashboardData() {
        // Load admin stats
        AdminService.getDashboardStats()
            .then(function(response) {
                $scope.stats = response.data;
            });
        
        // Load recent activity
        AdminService.getRecentActivity()
            .then(function(response) {
                $scope.recentActivity = response.data;
            });
        
        // Load pending artifacts for verification
        AdminService.getPendingArtifacts({per_page: 5})
            .then(function(response) {
                $scope.pendingArtifacts = response.data.artifacts;
            })
            .finally(function() {
                $scope.loading = false;
            });
    }

    function loadUsers() {
        AdminService.getAllUsers()
            .then(function(response) {
                $scope.users = response.data.users;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load users';
                $scope.loading = false;
            });
    }

    function loadPendingArtifacts() {
        AdminService.getPendingArtifacts()
            .then(function(response) {
                $scope.pendingArtifacts = response.data.artifacts;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load pending artifacts';
                $scope.loading = false;
            });
    }

    $scope.verifyArtifact = function(artifact) {
        if (confirm('Are you sure you want to verify this artifact?')) {
            ArtifactService.verifyArtifact(artifact.id, 'Verified by admin')
                .then(function(response) {
                    artifact.is_verified = true;
                    $scope.pendingArtifacts = $scope.pendingArtifacts.filter(function(a) {
                        return a.id !== artifact.id;
                    });
                    alert('Artifact verified successfully');
                })
                .catch(function(error) {
                    alert('Failed to verify artifact: ' + error.data.error);
                });
        }
    };

    $scope.updateUserRole = function(user, newRole) {
        AdminService.updateUserRole(user.id, newRole)
            .then(function(response) {
                user.role = newRole;
                alert('User role updated successfully');
            })
            .catch(function(error) {
                alert('Failed to update user role: ' + error.data.error);
            });
    };

    $scope.toggleUserStatus = function(user) {
        var newStatus = !user.is_active;
        var action = newStatus ? 'activate' : 'deactivate';
        
        if (confirm(`Are you sure you want to ${action} this user?`)) {
            AdminService.updateUserStatus(user.id, newStatus)
                .then(function(response) {
                    user.is_active = newStatus;
                    alert('User status updated successfully');
                })
                .catch(function(error) {
                    alert('Failed to update user status: ' + error.data.error);
                });
        }
    };

    $scope.changeView = function(view) {
        $scope.currentView = view;
        $scope.loading = true;
        loadData();
    };

    // Load data when controller initializes
    init();
}]);