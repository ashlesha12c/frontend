angular.module('maoriCulturalApp', [
    'ngRoute',
    'ngSanitize'
])
.config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
    
    // Add auth interceptor
    $httpProvider.interceptors.push('AuthInterceptor');
    
    $routeProvider
        .when('/login', {
            templateUrl: 'app/views/login.html',
            controller: 'AuthController'
        })
        .when('/register', {
            templateUrl: 'app/views/register.html',
            controller: 'AuthController'
        })
        .when('/dashboard', {
            templateUrl: 'app/views/dashboard.html',
            controller: 'DashboardController',
            requireAuth: true
        })
        .when('/artifacts', {
            templateUrl: 'app/views/artifacts/list.html',
            controller: 'ArtifactsController',
            requireAuth: true
        })
        .when('/artifacts/create', {
            templateUrl: 'app/views/artifacts/create.html',
            controller: 'ArtifactsController',
            requireAuth: true,
            requirePremium: true
        })
        .when('/artifacts/:id', {
            templateUrl: 'app/views/artifacts/detail.html',
            controller: 'ArtifactsController',
            requireAuth: true
        })
        .when('/sites', {
            templateUrl: 'app/views/sites/list.html',
            controller: 'SitesController',
            requireAuth: true
        })
        .when('/sites/:id', {
            templateUrl: 'app/views/sites/detail.html',
            controller: 'SitesController',
            requireAuth: true
        })
        .when('/content', {
            templateUrl: 'app/views/content/list.html',
            controller: 'ContentController',
            requireAuth: true
        })
        .when('/content/:id', {
            templateUrl: 'app/views/content/detail.html',
            controller: 'ContentController',
            requireAuth: true
        })
        .when('/chatbot', {
            templateUrl: 'app/views/chatbot/chat.html',
            controller: 'ChatbotController',
            requireAuth: true
        })
        .when('/profile', {
            templateUrl: 'app/views/profile/profile.html',
            controller: 'ProfileController',
            requireAuth: true
        })
        .when('/profile/subscription', {
            templateUrl: 'app/views/profile/subscription.html',
            controller: 'ProfileController',
            requireAuth: true
        })
        .when('/profile/contributions', {
            templateUrl: 'app/views/profile/contributions.html',
            controller: 'ProfileController',
            requireAuth: true
        })
        .when('/admin', {
            templateUrl: 'app/views/admin/dashboard.html',
            controller: 'AdminController',
            requireAuth: true,
            requireAdmin: true
        })
        .when('/admin/users', {
            templateUrl: 'app/views/admin/users.html',
            controller: 'AdminController',
            requireAuth: true,
            requireAdmin: true
        })
        .when('/admin/artifacts/pending', {
            templateUrl: 'app/views/admin/pending-artifacts.html',
            controller: 'AdminController',
            requireAuth: true,
            requireAdmin: true
        })
        .when('/kaiarahi', {
            templateUrl: 'app/views/kaiarahi/dashboard.html',
            controller: 'KaiarahiController',
            requireAuth: true,
            requireKaiarahi: true
        })
        .otherwise({
            redirectTo: '/dashboard'
        });
}])
.run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
        if (next.requireAuth && !AuthService.isAuthenticated()) {
            $location.path('/login');
        }
        
        if (next.requireAdmin && !AuthService.canAccessAdmin()) {
            alert('Admin access required');
            $location.path('/dashboard');
        }
        
        if (next.requireKaiarahi && !AuthService.isKaiarahi()) {
            alert('Kaiārahi access required');
            $location.path('/dashboard');
        }
        
        if (next.requirePremium && !AuthService.isPremium()) {
            alert('Premium subscription required');
            $location.path('/dashboard');
        }
    });
    
    // Initialize user data
    if (AuthService.isAuthenticated()) {
        AuthService.getProfile();
    }
}])
.factory('AuthInterceptor', ['$q', '$location', 'AuthService', function($q, $location, AuthService) {
    return {
        request: function(config) {
            var token = AuthService.getToken();
            if (token) {
                config.headers.Authorization = 'Bearer ' + token;
            }
            return config;
        },
        responseError: function(response) {
            if (response.status === 401) {
                AuthService.logout();
                $location.path('/login');
            }
            return $q.reject(response);
        }
    };
}]);