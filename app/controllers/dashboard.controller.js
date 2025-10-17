angular.module('maoriCulturalApp')
.controller('DashboardController', ['$scope', 'AuthService', 'ArtifactService', 'SiteService', 'ContentService', 
function($scope, AuthService, ArtifactService, SiteService, ContentService) {
    $scope.user = AuthService.currentUser;
    $scope.dashboardData = {};
    $scope.loading = true;
    
    function loadDashboardData() {
        $scope.loading = true;
        
        // Load featured artifacts
        ArtifactService.getFeaturedArtifacts()
            .then(function(response) {
                $scope.dashboardData.featuredArtifacts = response.data;
            });
        
        // Load featured content
        ContentService.getFeaturedContent()
            .then(function(response) {
                $scope.dashboardData.featuredContent = response.data;
            });
        
        // Load user stats if premium
        if (AuthService.isPremium()) {
            ArtifactService.getStats()
                .then(function(response) {
                    $scope.dashboardData.stats = response.data;
                });
        }
        
        $scope.loading = false;
    }
    
    $scope.$on('userLoggedIn', function(event, user) {
        $scope.user = user;
        loadDashboardData();
    });
    
    loadDashboardData();
}]);