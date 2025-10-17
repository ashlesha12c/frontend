angular.module('maoriCulturalApp')
.controller('ContentController', ['$scope', '$routeParams', '$location', 'ContentService', 'AuthService', 'AppConfig',
function($scope, $routeParams, $location, ContentService, AuthService, AppConfig) {
    $scope.contentItems = [];
    $scope.content = {};
    $scope.contentTypes = AppConfig.CONTENT_TYPES;
    $scope.sensitivityLevels = AppConfig.SENSITIVITY_LEVELS;
    $scope.currentPage = 1;
    $scope.totalPages = 1;
    $scope.loading = false;
    
    // Filter parameters
    $scope.filters = {
        type: '',
        category: '',
        search: '',
        page: 1,
        per_page: 20
    };
    
    function init() {
        if ($routeParams.id) {
            loadContent($routeParams.id);
        } else {
            loadContentItems();
        }
        
        loadContentTypes();
        loadContentCategories();
    }
    
    function loadContentItems() {
        $scope.loading = true;
        ContentService.getContent($scope.filters)
            .then(function(response) {
                $scope.contentItems = response.data.content;
                $scope.totalPages = response.data.pages;
                $scope.currentPage = response.data.current_page;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load content';
                $scope.loading = false;
            });
    }
    
    function loadContent(id) {
        $scope.loading = true;
        ContentService.getContentItem(id)
            .then(function(response) {
                $scope.content = response.data.content;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load content';
                $scope.loading = false;
            });
    }
    
    function loadContentTypes() {
        ContentService.getContentTypes(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.contentTypes = response.data.content_types;
            });
    }
    
    function loadContentCategories() {
        ContentService.getContentCategories(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.contentCategories = response.data.categories;
            });
    }
    
    $scope.searchContent = function() {
        $scope.filters.page = 1;
        loadContentItems();
    };
    
    $scope.changePage = function(page) {
        $scope.filters.page = page;
        loadContentItems();
    };
    
    $scope.createContent = function() {
        $scope.loading = true;
        ContentService.createContent($scope.content)
            .then(function(response) {
                $location.path('/content/' + response.data.content.id);
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Failed to create content';
                $scope.loading = false;
            });
    };
    
    $scope.canEditContent = function(content) {
        return AuthService.isAdmin() || 
               AuthService.isKaiarahi() || 
               (content && content.author_id === AuthService.currentUser.id);
    };
    
    $scope.canAccessContent = function(content) {
        if (!content.requires_premium) return true;
        return AuthService.isPremium();
    };
    
    init();
}]);