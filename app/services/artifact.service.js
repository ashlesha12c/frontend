angular.module('maoriCulturalApp')
.service('ArtifactService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        getArtifacts: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts', {params: params});
        },
        
        getArtifact: function(id) {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/' + id);
        },
        
        createArtifact: function(artifactData) {
            return $http.post(AppConfig.API_BASE_URL + '/artifacts', artifactData);
        },
        
        updateArtifact: function(id, artifactData) {
            return $http.put(AppConfig.API_BASE_URL + '/artifacts/' + id, artifactData);
        },
        
        uploadMedia: function(artifactId, file) {
            var formData = new FormData();
            formData.append('file', file);
            formData.append('artifact_id', artifactId);
            
            return $http.post(AppConfig.API_BASE_URL + '/artifacts/' + artifactId + '/upload', formData, {
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
        },
        
        deleteMedia: function(artifactId, fileId) {
            return $http.delete(AppConfig.API_BASE_URL + '/artifacts/' + artifactId + '/media/' + fileId);
        },
        
        getCategories: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/categories', {params: {language: language}});
        },
        
        getIwiOrigins: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/iwi-origins', {params: {language: language}});
        },
        
        getUserContributions: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/user/contributions', {params: params});
        },
        
        getFeaturedArtifacts: function() {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/featured');
        },
        
        verifyArtifact: function(artifactId, verificationNotes) {
            return $http.put(AppConfig.API_BASE_URL + '/artifacts/' + artifactId + '/verify', {
                verification_notes: verificationNotes
            });
        },
        
        getStats: function() {
            return $http.get(AppConfig.API_BASE_URL + '/artifacts/stats');
        },
        
        deleteArtifact: function(artifactId) {
            return $http.delete(AppConfig.API_BASE_URL + '/artifacts/' + artifactId);
        }
    };
}]);