angular.module('maoriCulturalApp')
.controller('NavController', ['$scope', '$location', 'AuthService', function($scope, $location, AuthService) {
    $scope.AuthService = AuthService;
    
    $scope.logout = function() {
        AuthService.logout();
        $location.path('/login');
    };
    
    $scope.isActive = function(path) {
        return $location.path().indexOf(path) === 0;
    };
}]);