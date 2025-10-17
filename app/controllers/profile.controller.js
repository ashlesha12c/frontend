angular.module('maoriCulturalApp')
.controller('ProfileController', ['$scope', '$location', 'AuthService', 'UploadService', 'PaymentService', 'ArtifactService',
function($scope, $location, AuthService, UploadService, PaymentService, ArtifactService) {
    $scope.user = angular.copy(AuthService.currentUser);
    $scope.editMode = false;
    $scope.uploading = false;
    $scope.subscription = null;
    $scope.plans = [];
    $scope.contributions = [];
    $scope.loading = false;
    
    function init() {
        if ($location.path() === '/profile/subscription') {
            loadSubscriptionData();
        } else if ($location.path() === '/profile/contributions') {
            loadContributions();
        }
    }
    
    $scope.toggleEditMode = function() {
        $scope.editMode = !$scope.editMode;
        if (!$scope.editMode) {
            $scope.user = angular.copy(AuthService.currentUser);
        }
    };
    
    $scope.updateProfile = function() {
        $scope.loading = true;
        AuthService.updateProfile($scope.user)
            .then(function(response) {
                $scope.editMode = false;
                $scope.loading = false;
                alert('Profile updated successfully');
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Failed to update profile';
                $scope.loading = false;
            });
    };
    
    $scope.uploadProfilePicture = function(file) {
        if (!file) return;
        
        $scope.uploading = true;
        UploadService.uploadProfilePicture(file)
            .then(function(response) {
                AuthService.currentUser.profile_picture = response.data.profile_picture_url;
                $scope.user.profile_picture = response.data.profile_picture_url;
                $scope.uploading = false;
                alert('Profile picture updated successfully');
            })
            .catch(function(error) {
                $scope.error = 'Failed to upload profile picture: ' + (error.data.error || 'Unknown error');
                $scope.uploading = false;
            });
    };
    
    $scope.setLanguage = function(language) {
        AuthService.setLanguage(language)
            .then(function(response) {
                alert('Language preference updated');
            })
            .catch(function(error) {
                alert('Failed to update language preference');
            });
    };
    
    function loadSubscriptionData() {
        PaymentService.getCurrentSubscription()
            .then(function(response) {
                $scope.subscription = response.data;
            });
        
        PaymentService.getSubscriptionPlans(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.plans = response.data.plans;
            });
    }
    
    function loadContributions() {
        $scope.loading = true;
        ArtifactService.getUserContributions()
            .then(function(response) {
                $scope.contributions = response.data.artifacts;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load contributions';
                $scope.loading = false;
            });
    }
    
    $scope.upgradePlan = function(plan) {
        if (confirm(`Are you sure you want to upgrade to ${plan.name} for $${plan.price_monthly}/month?`)) {
            // In a real app, this would integrate with Stripe
            alert('Subscription upgrade would be processed here with Stripe integration');
        }
    };
    
    $scope.cancelSubscription = function() {
        if (confirm('Are you sure you want to cancel your subscription? You will lose access to premium features.')) {
            PaymentService.cancelSubscription()
                .then(function(response) {
                    alert('Subscription cancelled successfully');
                    loadSubscriptionData();
                })
                .catch(function(error) {
                    alert('Failed to cancel subscription: ' + error.data.error);
                });
        }
    };
    
    init();
}]);