angular.module('maoriCulturalApp')
.service('UploadService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        uploadArtifactFile: function(file, artifactId) {
            var formData = new FormData();
            formData.append('file', file);
            formData.append('artifact_id', artifactId);
            
            return $http.post(AppConfig.API_BASE_URL + '/upload/artifact', formData, {
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
        },
        
        uploadSiteFile: function(file, siteId) {
            var formData = new FormData();
            formData.append('file', file);
            formData.append('site_id', siteId);
            
            return $http.post(AppConfig.API_BASE_URL + '/upload/site', formData, {
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
        },
        
        uploadContentFile: function(file, contentId) {
            var formData = new FormData();
            formData.append('file', file);
            formData.append('content_id', contentId);
            
            return $http.post(AppConfig.API_BASE_URL + '/upload/content', formData, {
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
        },
        
        uploadProfilePicture: function(file) {
            var formData = new FormData();
            formData.append('file', file);
            
            return $http.post(AppConfig.API_BASE_URL + '/upload/profile', formData, {
                transformRequest: angular.identity,
                headers: {'Content-Type': undefined}
            });
        }
    };
}]);