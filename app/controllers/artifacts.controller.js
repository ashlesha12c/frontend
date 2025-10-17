angular.module('maoriCulturalApp')
.controller('ArtifactsController', ['$scope', '$routeParams', '$location', 'ArtifactService', 'AuthService', 'AppConfig', 'UploadService',
function($scope, $routeParams, $location, ArtifactService, AuthService, AppConfig, UploadService) {
    $scope.artifacts = [];
    $scope.artifact = {};
    $scope.categories = AppConfig.ARTIFACT_CATEGORIES;
    $scope.sensitivityLevels = AppConfig.SENSITIVITY_LEVELS;
    $scope.iwiOrigins = AppConfig.IWI_ORIGINS;
    $scope.currentPage = 1;
    $scope.totalPages = 1;
    $scope.loading = false;
    $scope.uploading = false;
    
    // Filter parameters
    $scope.filters = {
        category: '',
        search: '',
        iwi_origin: '',
        page: 1,
        per_page: 20
    };
    
    // Initialize
    function init() {
        if ($routeParams.id) {
            loadArtifact($routeParams.id);
        } else if ($location.path() === '/artifacts/create') {
            initializeNewArtifact();
        } else {
            loadArtifacts();
        }
        
        loadCategories();
        loadIwiOrigins();
    }
    
    function loadArtifacts() {
        $scope.loading = true;
        ArtifactService.getArtifacts($scope.filters)
            .then(function(response) {
                $scope.artifacts = response.data.artifacts;
                $scope.totalPages = response.data.pages;
                $scope.currentPage = response.data.current_page;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load artifacts';
                $scope.loading = false;
            });
    }
    
    function loadArtifact(id) {
        $scope.loading = true;
        ArtifactService.getArtifact(id)
            .then(function(response) {
                $scope.artifact = response.data.artifact;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load artifact';
                $scope.loading = false;
            });
    }
    
    function initializeNewArtifact() {
        $scope.artifact = {
            title: '',
            title_maori: '',
            description: '',
            description_maori: '',
            category: 'carving',
            sensitivity_level: 'public',
            iwi_origin: '',
            location_found: '',
            date_created: '',
            materials: '',
            techniques_used: '',
            cultural_protocols: '',
            access_restrictions: ''
        };
    }
    
    function loadCategories() {
        ArtifactService.getCategories(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.categories = response.data.categories;
            });
    }
    
    function loadIwiOrigins() {
        ArtifactService.getIwiOrigins(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.iwiOrigins = response.data.iwi_origins;
            });
    }
    
    // Public methods
    $scope.searchArtifacts = function() {
        $scope.filters.page = 1;
        loadArtifacts();
    };
    
    $scope.changePage = function(page) {
        $scope.filters.page = page;
        loadArtifacts();
    };
    
    $scope.createArtifact = function() {
        $scope.loading = true;
        ArtifactService.createArtifact($scope.artifact)
            .then(function(response) {
                $location.path('/artifacts/' + response.data.artifact.id);
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Failed to create artifact';
                $scope.loading = false;
            });
    };
    
    $scope.updateArtifact = function() {
        $scope.loading = true;
        ArtifactService.updateArtifact($scope.artifact.id, $scope.artifact)
            .then(function(response) {
                $scope.artifact = response.data.artifact;
                $scope.loading = false;
                alert('Artifact updated successfully');
            })
            .catch(function(error) {
                $scope.error = error.data.error || 'Failed to update artifact';
                $scope.loading = false;
            });
    };
    
    $scope.uploadMedia = function(file) {
        if (!file) return;
        
        $scope.uploading = true;
        ArtifactService.uploadMedia($scope.artifact.id, file)
            .then(function(response) {
                $scope.artifact.media_files = response.data.artifact.media_files;
                $scope.uploading = false;
                alert('File uploaded successfully');
            })
            .catch(function(error) {
                $scope.error = 'Failed to upload file: ' + (error.data.error || 'Unknown error');
                $scope.uploading = false;
            });
    };
    
    $scope.deleteMedia = function(fileId) {
        if (confirm('Are you sure you want to delete this file?')) {
            ArtifactService.deleteMedia($scope.artifact.id, fileId)
                .then(function(response) {
                    $scope.artifact.media_files = response.data.artifact.media_files;
                    alert('File deleted successfully');
                })
                .catch(function(error) {
                    $scope.error = 'Failed to delete file';
                });
        }
    };
    
    $scope.verifyArtifact = function() {
        var notes = prompt('Enter verification notes:');
        if (notes) {
            ArtifactService.verifyArtifact($scope.artifact.id, notes)
                .then(function(response) {
                    $scope.artifact.is_verified = true;
                    $scope.artifact.verified_by_id = AuthService.currentUser.id;
                    alert('Artifact verified successfully');
                })
                .catch(function(error) {
                    alert('Failed to verify artifact: ' + error.data.error);
                });
        }
    };
    
    $scope.deleteArtifact = function() {
        if (confirm('Are you sure you want to delete this artifact? This action cannot be undone.')) {
            ArtifactService.deleteArtifact($scope.artifact.id)
                .then(function(response) {
                    $location.path('/artifacts');
                })
                .catch(function(error) {
                    alert('Failed to delete artifact: ' + error.data.error);
                });
        }
    };
    
    $scope.canEditArtifact = function(artifact) {
        return AuthService.isAdmin() || 
               AuthService.isKaiarahi() || 
               (artifact && artifact.contributor_id === AuthService.currentUser.id);
    };
    
    $scope.canDeleteArtifact = function(artifact) {
        return AuthService.isAdmin() || 
               (artifact && artifact.contributor_id === AuthService.currentUser.id);
    };
    
    $scope.canVerifyArtifact = function(artifact) {
        return AuthService.isKaiarahi() && artifact && !artifact.is_verified;
    };
    
    $scope.canUploadMedia = function(artifact) {
        return $scope.canEditArtifact(artifact) && AuthService.isPremium();
    };
    
    init();
}]);