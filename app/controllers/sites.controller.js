angular.module('maoriCulturalApp')
.controller('SitesController', ['$scope', '$routeParams', '$location', 'SiteService', 'AuthService', 'AppConfig',
function($scope, $routeParams, $location, SiteService, AuthService, AppConfig) {
    $scope.sites = [];
    $scope.site = {};
    $scope.siteTypes = AppConfig.SITE_TYPES;
    $scope.regions = AppConfig.REGIONS;
    $scope.sensitivityLevels = AppConfig.SENSITIVITY_LEVELS;
    $scope.currentPage = 1;
    $scope.totalPages = 1;
    $scope.loading = false;
    
    // Filter parameters
    $scope.filters = {
        type: '',
        region: '',
        search: '',
        page: 1,
        per_page: 20
    };
    
    function init() {
        if ($routeParams.id) {
            loadSite($routeParams.id);
        } else {
            loadSites();
        }
        
        loadSiteTypes();
        loadRegions();
    }
    
    function loadSites() {
        $scope.loading = true;
        SiteService.getSites($scope.filters)
            .then(function(response) {
                $scope.sites = response.data.sites;
                $scope.totalPages = response.data.pages;
                $scope.currentPage = response.data.current_page;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load cultural sites';
                $scope.loading = false;
            });
    }
    
    function loadSite(id) {
        $scope.loading = true;
        SiteService.getSite(id)
            .then(function(response) {
                $scope.site = response.data.site;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load cultural site';
                $scope.loading = false;
            });
    }
    
    function loadSiteTypes() {
        SiteService.getSiteTypes(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.siteTypes = response.data.site_types;
            });
    }
    
    function loadRegions() {
        SiteService.getRegions(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.regions = response.data.regions;
            });
    }
    
    $scope.searchSites = function() {
        $scope.filters.page = 1;
        loadSites();
    };
    
    $scope.changePage = function(page) {
        $scope.filters.page = page;
        loadSites();
    };
    
    $scope.createSite = function() {
        $scope.loading = true;
        SiteService.createSite($scope.site)
            .then(function(response) {
                $location.path('/sites/' + response.data.site.id);
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Failed to create cultural site';
                $scope.loading = false;
            });
    };
    
    $scope.canEditSite = function(site) {
        return AuthService.isKaiarahi();
    };
    
    init();
}]);