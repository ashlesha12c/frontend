angular.module('maoriCulturalApp')
.service('AuthService', ['$http', '$localStorage', '$rootScope', 'AppConfig', function($http, $localStorage, $rootScope, AppConfig) {
    var service = {
        currentUser: null,
        token: null,
        
        login: function(credentials) {
            return $http.post(AppConfig.API_BASE_URL + '/auth/login', credentials)
                .then(function(response) {
                    if (response.data.token) {
                        service.setToken(response.data.token);
                        service.currentUser = response.data.user;
                        $rootScope.$broadcast('userLoggedIn', service.currentUser);
                    }
                    return response.data;
                });
        },
        
        register: function(userData) {
            return $http.post(AppConfig.API_BASE_URL + '/auth/register', userData)
                .then(function(response) {
                    if (response.data.token) {
                        service.setToken(response.data.token);
                        service.currentUser = response.data.user;
                        $rootScope.$broadcast('userLoggedIn', service.currentUser);
                    }
                    return response.data;
                });
        },
        
        logout: function() {
            service.token = null;
            service.currentUser = null;
            delete $localStorage.token;
            delete $localStorage.currentUser;
            $rootScope.$broadcast('userLoggedOut');
        },
        
        setToken: function(token) {
            service.token = token;
            $localStorage.token = token;
        },
        
        getToken: function() {
            if (!service.token && $localStorage.token) {
                service.token = $localStorage.token;
            }
            return service.token;
        },
        
        isAuthenticated: function() {
            return !!service.getToken();
        },
        
        isAdmin: function() {
            return service.currentUser && service.currentUser.role === 'admin';
        },
        
        isKaiarahi: function() {
            return service.currentUser && (service.currentUser.role === 'admin' || service.currentUser.role === 'kaiarahi');
        },
        
        isPremium: function() {
            return service.currentUser && service.currentUser.tier !== 'free';
        },
        
        isResearcher: function() {
            return service.currentUser && service.currentUser.role === 'researcher';
        },
        
        isFreeUser: function() {
            return service.currentUser && service.currentUser.tier === 'free';
        },
        
        canContribute: function() {
            return service.isPremium() || service.isKaiarahi() || service.isAdmin();
        },
        
        canVerifyContent: function() {
            return service.isKaiarahi() || service.isAdmin();
        },
        
        canAccessSensitive: function() {
            return service.isPremium() || service.isKaiarahi() || service.isAdmin();
        },
        
        canAccessAdmin: function() {
            return service.isAdmin();
        },
        
        getUserRoleDisplay: function() {
            if (!service.currentUser) return '';
            
            var roleMap = {
                'admin': 'Administrator',
                'kaiarahi': 'Cultural Advisor (Kaiārahi)',
                'premium': 'Premium User',
                'free': 'Free User',
                'researcher': 'Researcher'
            };
            
            return roleMap[service.currentUser.role] || service.currentUser.role;
        },
        
        getProfile: function() {
            return $http.get(AppConfig.API_BASE_URL + '/auth/profile')
                .then(function(response) {
                    service.currentUser = response.data.user;
                    $localStorage.currentUser = service.currentUser;
                    return service.currentUser;
                })
                .catch(function(error) {
                    service.logout();
                    throw error;
                });
        },
        
        updateProfile: function(profileData) {
            return $http.put(AppConfig.API_BASE_URL + '/auth/profile', profileData)
                .then(function(response) {
                    service.currentUser = response.data.user;
                    $localStorage.currentUser = service.currentUser;
                    $rootScope.$broadcast('userUpdated', service.currentUser);
                    return response.data;
                });
        },
        
        setLanguage: function(language) {
            return $http.post(AppConfig.API_BASE_URL + '/language/set', {language: language})
                .then(function(response) {
                    if (service.currentUser) {
                        service.currentUser.preferred_language = language;
                    }
                    return response.data;
                });
        },
        
        getAvailableFeatures: function() {
            return service.currentUser ? service.currentUser.features : {};
        }
    };

    // Initialize from localStorage
    if ($localStorage.token) {
        service.token = $localStorage.token;
    }
    if ($localStorage.currentUser) {
        service.currentUser = $localStorage.currentUser;
    }

    return service;
}]);