angular.module('maoriCulturalApp')
.service('AdminService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        getDashboardStats: function() {
            return $http.get(AppConfig.API_BASE_URL + '/admin/dashboard/stats');
        },
        
        getRecentActivity: function() {
            return $http.get(AppConfig.API_BASE_URL + '/admin/dashboard/recent-activity');
        },
        
        getPendingArtifacts: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/admin/artifacts/pending-verification', {params: params});
        },
        
        getAllUsers: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/admin/users', {params: params});
        },
        
        getUserDetails: function(userId) {
            return $http.get(AppConfig.API_BASE_URL + '/admin/users/' + userId);
        },
        
        updateUserRole: function(userId, role) {
            return $http.put(AppConfig.API_BASE_URL + '/admin/users/' + userId + '/role', {role: role});
        },
        
        updateUserStatus: function(userId, isActive) {
            return $http.put(AppConfig.API_BASE_URL + '/admin/users/' + userId + '/status', {is_active: isActive});
        },
        
        verifyArtifact: function(artifactId, notes) {
            return $http.put(AppConfig.API_BASE_URL + '/admin/artifacts/' + artifactId + '/verify', {
                verification_notes: notes
            });
        }
    };
}]);