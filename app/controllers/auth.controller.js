angular.module('maoriCulturalApp')
.controller('AuthController', ['$scope', '$location', 'AuthService', function($scope, $location, AuthService) {
    $scope.credentials = {};
    $scope.user = {};
    $scope.isLogin = true;
    
    $scope.toggleMode = function() {
        $scope.isLogin = !$scope.isLogin;
        $scope.error = '';
    };
    
    $scope.login = function() {
        AuthService.login($scope.credentials)
            .then(function(response) {
                $location.path('/dashboard');
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Login failed';
            });
    };
    
    $scope.register = function() {
        if ($scope.user.password !== $scope.user.confirmPassword) {
            $scope.error = 'Passwords do not match';
            return;
        }
        
        AuthService.register($scope.user)
            .then(function(response) {
                $location.path('/dashboard');
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Registration failed';
            });
    };
}])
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