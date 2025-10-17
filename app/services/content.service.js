angular.module('maoriCulturalApp')
.service('ContentService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        getContent: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/content', {params: params});
        },
        
        getContentItem: function(id) {
            return $http.get(AppConfig.API_BASE_URL + '/content/' + id);
        },
        
        createContent: function(contentData) {
            return $http.post(AppConfig.API_BASE_URL + '/content', contentData);
        },
        
        updateContent: function(id, contentData) {
            return $http.put(AppConfig.API_BASE_URL + '/content/' + id, contentData);
        },
        
        getContentTypes: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/content/types', {params: {language: language}});
        },
        
        getContentCategories: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/content/categories', {params: {language: language}});
        },
        
        getFeaturedContent: function() {
            return $http.get(AppConfig.API_BASE_URL + '/content/featured');
        }
    };
}]);