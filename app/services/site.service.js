angular.module('maoriCulturalApp')
.service('SiteService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        getSites: function(params) {
            return $http.get(AppConfig.API_BASE_URL + '/cultural-sites', {params: params});
        },
        
        getSite: function(id) {
            return $http.get(AppConfig.API_BASE_URL + '/cultural-sites/' + id);
        },
        
        createSite: function(siteData) {
            return $http.post(AppConfig.API_BASE_URL + '/cultural-sites', siteData);
        },
        
        updateSite: function(id, siteData) {
            return $http.put(AppConfig.API_BASE_URL + '/cultural-sites/' + id, siteData);
        },
        
        getSiteTypes: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/cultural-sites/types', {params: {language: language}});
        },
        
        getRegions: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/cultural-sites/regions', {params: {language: language}});
        }
    };
}]);